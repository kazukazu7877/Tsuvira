"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { DestinationImageAsset } from "@/data/destinations/images";
import type { HorizonPaletteTheme } from "@/lib/destinations/horizon-theme";

gsap.registerPlugin(ScrollTrigger);

interface HorizonHeroSceneProps {
  destinationName: string;
  regionLabel: string;
  editorialSummary: string;
  theme: HorizonPaletteTheme;
  imageAsset: DestinationImageAsset | null;
}

/**
 * Generates smooth horizon ridge heights per destination geographical archetype.
 * Each silhouette runs seamlessly across the horizon so receding strata form a
 * continuous layered horizon without floating strip gaps.
 */
function computeHorizonCrestHeight(
  archetype: HorizonPaletteTheme["archetype"],
  x: number,
  layerIndex: number
): number {
  const seed = layerIndex * 1.65;
  const baseElevation = -0.8 + layerIndex * 1.45;

  if (archetype === "historic-city") {
    const steppedBlock = Math.floor((x + seed * 4) / 2.6);
    const roofHash = Math.abs(Math.sin(steppedBlock * 12.9898 + layerIndex * 78.233)) % 1;
    const plateau = roofHash * (0.9 + layerIndex * 0.45);
    const gentleHill = Math.sin(x * 0.14 + seed) * 0.85;
    return baseElevation + plateau + gentleHill;
  }

  if (archetype === "coastal" || archetype === "island") {
    const headlandProfile =
      archetype === "island"
        ? Math.exp(-Math.pow((x - (layerIndex % 2 === 0 ? 10 : -9)) / 13, 2)) * (3.6 + layerIndex * 0.8) +
          Math.exp(-Math.pow((x + (layerIndex === 1 ? 14 : -14)) / 9, 2)) * 2.1
        : Math.max(0, 1 - (x + 12) / 36) * (3.8 + layerIndex * 0.9);
    const swell = Math.sin(x * 0.24 + seed) * 0.65 + Math.cos(x * 0.52 - seed) * 0.28;
    return Math.max(-2.2, baseElevation - 0.6 + headlandProfile + swell);
  }

  if (archetype === "forest-valley") {
    const valleyRoll =
      Math.sin(x * 0.15 + seed) * 1.7 +
      Math.cos(x * 0.36 + seed * 0.8) * 0.8 +
      Math.sin(x * 0.78) * 0.25;
    return baseElevation + valleyRoll + 1.2;
  }

  // Mountain ranges: sharp alpine crests & serene high saddles
  const peakA = Math.abs(Math.sin(x * 0.18 + seed)) * (3.2 + layerIndex * 0.55);
  const peakB = Math.sin(x * 0.46 - seed * 1.2) * 1.05;
  const peakC = Math.cos(x * 0.95 + seed) * 0.38;
  return baseElevation + peakA + peakB + peakC;
}

/**
 * Generates a soft radial corona sprite texture so solar dawn illumination
 * radiates atmospherically behind receding silhouettes.
 */
function createSunHaloTexture(hexColor: string): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const col = new THREE.Color(hexColor);
  const r = Math.round(col.r * 255);
  const g = Math.round(col.g * 255);
  const b = Math.round(col.b * 255);

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.04,
    size / 2,
    size / 2,
    size * 0.5
  );
  grad.addColorStop(0, `rgba(255, 250, 238, 0.98)`);
  grad.addColorStop(0.18, `rgba(${r}, ${g}, ${b}, 0.72)`);
  grad.addColorStop(0.52, `rgba(${r}, ${g}, ${b}, 0.18)`);
  grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Full-height scroll-driven Horizon WebGL hero backdrop for `/destinations/[slug]`.
 * Uses vertical continuous silhouette strata anchored cleanly below the viewport,
 * atmospheric exponential fog, restrained solar bloom on desktop, IntersectionObserver
 * pausing, reduced-motion single-frame safety, and complete resource cleanup.
 */
export function HorizonHeroScene({
  destinationName,
  regionLabel,
  editorialSummary,
  theme,
  imageAsset,
}: HorizonHeroSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isNarrowViewport =
      typeof window !== "undefined" && window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer | null = null;
    let composer: EffectComposer | null = null;
    let bloomPass: UnrealBloomPass | null = null;
    let animationFrameId = 0;
    let isVisible = true;
    let scrollTriggerInstance: ScrollTrigger | null = null;

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !isNarrowViewport,
        powerPreference: "high-performance",
        alpha: false,
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 540;
    const maxDpr = isNarrowViewport ? 1.25 : 1.75;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(theme.skyHex);
    scene.fog = new THREE.FogExp2(theme.fogHex, 0.023);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.5, 220);
    camera.position.set(0, 3.2, 24);
    camera.lookAt(0, 1.8, -22);

    // Solar glow corona positioned high behind receding mountain/sea horizons
    const haloTex = createSunHaloTexture(theme.sunLightHex);
    if (haloTex) {
      texturesToDispose.push(haloTex);
      const haloGeo = new THREE.PlaneGeometry(34, 34);
      geometriesToDispose.push(haloGeo);
      const haloMat = new THREE.MeshBasicMaterial({
        map: haloTex,
        transparent: true,
        depthWrite: false,
        fog: false,
        blending: THREE.AdditiveBlending,
      });
      materialsToDispose.push(haloMat);
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.position.set(5, 11.5, -56);
      scene.add(haloMesh);
    }

    const ambientLight = new THREE.AmbientLight(theme.skyHex, 1.15);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(theme.sunLightHex, 1.4);
    dirLight.position.set(6, 18, -32);
    scene.add(dirLight);

    // Four full-skirted vertical strata planes sloping seamlessly down below frame bottom
    const layerSpecs = [
      { z: -42, color: theme.farLayerHex, idx: 3 },
      { z: -26, color: theme.midLayerHex, idx: 2 },
      { z: -12, color: theme.midLayerHex, idx: 1 },
      { z: 1, color: theme.nearLayerHex, idx: 0 },
    ];

    const segsX = isNarrowViewport ? 64 : 112;
    for (const spec of layerSpecs) {
      const ridgeGeo = new THREE.PlaneGeometry(176, 30, segsX, 1);
      const posAttr = ridgeGeo.attributes.position;
      const topRowCount = segsX + 1;

      for (let i = 0; i < posAttr.count; i += 1) {
        const vx = posAttr.getX(i);
        if (i < topRowCount) {
          posAttr.setY(i, computeHorizonCrestHeight(theme.archetype, vx, spec.idx));
        } else {
          // Anchor bottom edge deep below viewport bottom so no gaps ever appear
          posAttr.setY(i, -19);
        }
      }

      ridgeGeo.computeVertexNormals();
      geometriesToDispose.push(ridgeGeo);

      const ridgeMat = new THREE.MeshStandardMaterial({
        color: spec.color,
        roughness: 0.94,
        metalness: 0.04,
        side: THREE.DoubleSide,
      });
      materialsToDispose.push(ridgeMat);

      const ridgeMesh = new THREE.Mesh(ridgeGeo, ridgeMat);
      ridgeMesh.position.set(0, 0, spec.z);
      scene.add(ridgeMesh);
    }

    // Coastal & island reflective foreground sea shimmer
    if (theme.archetype === "coastal" || theme.archetype === "island") {
      const seaGeo = new THREE.PlaneGeometry(176, 80, 1, 1);
      geometriesToDispose.push(seaGeo);
      const seaMat = new THREE.MeshStandardMaterial({
        color: theme.waterHex,
        roughness: 0.34,
        metalness: 0.24,
      });
      materialsToDispose.push(seaMat);
      const seaMesh = new THREE.Mesh(seaGeo, seaMat);
      seaMesh.rotation.x = -Math.PI / 2;
      seaMesh.position.set(0, -1.6, -8);
      scene.add(seaMesh);
    }

    // Subtle desktop Bloom post-processing skipped on small viewports / reduced motion
    if (!isNarrowViewport && !prefersReducedMotion) {
      composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        Math.min(0.28, theme.bloomStrength),
        0.6,
        0.78
      );
      composer.addPass(bloomPass);
      composer.addPass(new OutputPass());
    }

    const cameraState = {
      scrollProgress: 0,
    };

    const renderFrame = () => {
      if (!renderer) return;
      if (composer) {
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    const pointerTarget = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      if (isNarrowViewport || prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      pointerTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2.0;
      pointerTarget.y = ((e.clientY - rect.top) / rect.height - 0.5) * 0.55;
    };
    container.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });

    if (!prefersReducedMotion) {
      scrollTriggerInstance = ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate(self) {
          cameraState.scrollProgress = self.progress;
        },
      });
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      if (!renderer || !container) return;
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      if (composer) composer.setSize(w, h);
      if (bloomPass) bloomPass.resolution.set(w, h);
      if (prefersReducedMotion) renderFrame();
    });
    resizeObserver.observe(container);

    renderFrame();
    const readyFrameId = window.requestAnimationFrame(() => {
      setWebglReady(true);
    });

    if (!prefersReducedMotion) {
      const animate = () => {
        animationFrameId = window.requestAnimationFrame(animate);
        if (!isVisible) return;

        const scrollZ = cameraState.scrollProgress * 6.0;
        const scrollY = cameraState.scrollProgress * 1.1;
        const desiredX = pointerTarget.x;
        const desiredY = 3.2 - scrollY - pointerTarget.y * 0.35;
        const desiredZ = 24 - scrollZ;

        camera.position.x += (desiredX - camera.position.x) * 0.06;
        camera.position.y += (desiredY - camera.position.y) * 0.06;
        camera.position.z += (desiredZ - camera.position.z) * 0.06;
        camera.lookAt(0, 1.8 - cameraState.scrollProgress * 0.45, -22);

        renderFrame();
      };
      animationFrameId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(readyFrameId);
      window.cancelAnimationFrame(animationFrameId);
      container.removeEventListener("pointermove", handlePointerMove);
      observer.disconnect();
      resizeObserver.disconnect();
      if (scrollTriggerInstance) scrollTriggerInstance.kill();
      for (const g of geometriesToDispose) g.dispose();
      for (const m of materialsToDispose) m.dispose();
      for (const t of texturesToDispose) t.dispose();
      if (composer) composer.dispose();
      if (renderer) renderer.dispose();
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      className="relative min-h-[24rem] w-full overflow-hidden rounded-xl border border-border/80 bg-[#1B3040] sm:min-h-[29rem] lg:min-h-[33rem]"
    >
      {/* Verified local photograph acts purely as immediate zero-WebGL / SSR fallback */}
      {imageAsset && (
        <Image
          src={imageAsset.localPath}
          alt={imageAsset.alt}
          fill
          loading="eager"
          sizes="(min-width: 1280px) 1088px, 94vw"
          className={`object-cover object-center transition-opacity duration-500 ${
            webglReady ? "opacity-0" : "opacity-80"
          }`}
        />
      )}

      {/* Horizon procedural Three.js atmospheric landscape */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Restrained directional scrim ensuring crisp editorial contrast on text overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#13222E]/84 via-[#1B3040]/26 to-transparent"
      />

      <div className="relative z-10 flex min-h-[24rem] flex-col justify-end p-6 sm:min-h-[29rem] sm:p-10 lg:min-h-[33rem] lg:p-12">
        <div className="max-w-2xl space-y-2.5 sm:space-y-3">
          <p className="text-[12px] font-medium tracking-[0.1em] text-[#DDD0B6]">
            {regionLabel} · {theme.archetypeLabel}
          </p>
          <h1
            id="destination-detail-heading"
            className="font-display text-[clamp(2.15rem,4.4vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.02em] text-[#FAFAF7]"
          >
            {destinationName}
          </h1>
          <p className="max-w-[46ch] text-[14.5px] leading-[1.62] text-[#FAFAF7]/92 sm:text-[15.5px]">
            {editorialSummary}
          </p>
        </div>
      </div>
    </div>
  );
}
