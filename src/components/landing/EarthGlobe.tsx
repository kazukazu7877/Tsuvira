"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface EarthGlobeProps {
  className?: string;
}

/**
 * Self-hosted 3D lit Earth globe built with Three.js using NASA Earth Observatory's
 * public-domain equirectangular map (`/images/earth-blue-marble.jpg`).
 * Features calm oceanic blue-slate atmospheric lighting, zero starry/neon clichés,
 * IntersectionObserver pausing, reduced-motion safety, full resource cleanup, and a
 * crisp CSS textured sphere fallback if WebGL is unavailable.
 */
export function EarthGlobe({ className }: EarthGlobeProps) {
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
    const isSmallScreen =
      typeof window !== "undefined" && window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer | null = null;
    let frameId = 0;
    let isVisible = true;
    let textureLoaded = false;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const size = container.clientWidth || 440;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2));
    renderer.setSize(size, size, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0.25, 4.35);
    camera.lookAt(0, 0, 0);

    // Warm sunlight from upper left + soft marine-slate sky bounce
    const ambient = new THREE.AmbientLight("#C7D6E1", 0.95);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight("#FFF9EC", 2.05);
    sunLight.position.set(-4.5, 3.2, 4.5);
    scene.add(sunLight);

    const rimFill = new THREE.DirectionalLight("#718897", 0.8);
    rimFill.position.set(4.0, -2.0, -3.5);
    scene.add(rimFill);

    const earthGroup = new THREE.Group();
    earthGroup.rotation.z = THREE.MathUtils.degToRad(18);
    scene.add(earthGroup);

    const sphereGeo = new THREE.SphereGeometry(1.18, isSmallScreen ? 42 : 64, isSmallScreen ? 42 : 64);
    const earthMat = new THREE.MeshStandardMaterial({
      color: "#F2F5F7",
      roughness: 0.78,
      metalness: 0.04,
    });

    const earthMesh = new THREE.Mesh(sphereGeo, earthMat);
    // Start oriented calmly toward Europe / Africa / Indian Ocean / Atlantic coastlines
    earthMesh.rotation.y = THREE.MathUtils.degToRad(-95);
    earthGroup.add(earthMesh);

    // Subtle atmospheric haze limb shader in soft glacier blue (zero heavy ring)
    const atmoGeo = new THREE.SphereGeometry(1.225, 48, 48);
    const atmoMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.BackSide,
      uniforms: {
        uColor: { value: new THREE.Color("#9EB5C4") },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec3 vNormal;
        void main() {
          float rim = pow(0.64 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.8);
          gl_FragColor = vec4(uColor, clamp(rim * 0.24, 0.0, 0.16));
        }
      `,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    scene.add(atmoMesh);

    const renderOnce = () => {
      if (renderer) renderer.render(scene, camera);
    };

    const textureLoader = new THREE.TextureLoader();
    const earthTexture = textureLoader.load(
      "/images/earth-blue-marble.jpg",
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = isSmallScreen ? 2 : 6;
        earthMat.map = tex;
        earthMat.needsUpdate = true;
        textureLoaded = true;
        renderOnce();
        setWebglReady(true);
      },
      undefined,
      () => {
        // Fallback leaves the styled sphere hidden and shows static surface safely
      }
    );

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      if (!renderer || !container) return;
      const nextSize = container.clientWidth || 440;
      renderer.setSize(nextSize, nextSize, false);
      renderOnce();
    });
    resizeObserver.observe(container);

    let lastTime = performance.now();
    if (!prefersReducedMotion) {
      const tick = (now: number) => {
        frameId = window.requestAnimationFrame(tick);
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;
        if (!isVisible || !textureLoaded) return;
        earthMesh.rotation.y += dt * 0.085;
        renderOnce();
      };
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
      resizeObserver.disconnect();
      sphereGeo.dispose();
      earthMat.dispose();
      atmoGeo.dispose();
      atmoMat.dispose();
      earthTexture.dispose();
      renderer?.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={
        className ??
        "relative aspect-square w-[250px] sm:w-[320px] lg:w-[440px] xl:w-[500px]"
      }
    >
      {/* Fallback textured sphere rendered cleanly until WebGL initializes */}
      <div
        className={`absolute inset-4 rounded-full bg-pale-blue shadow-[inset_-18px_-14px_34px_rgba(27,48,64,0.28),inset_10px_10px_24px_rgba(255,255,255,0.45)] transition-opacity duration-500 ${
          webglReady ? "opacity-0" : "opacity-100"
        }`}
        style={{
          backgroundImage: "url('/images/earth-blue-marble.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "52% 38%",
        }}
      />

      <canvas
        ref={canvasRef}
        className={`h-full w-full transition-opacity duration-500 ${
          webglReady ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
