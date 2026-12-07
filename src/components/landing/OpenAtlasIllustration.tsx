"use client";

import { motion, useReducedMotion } from "motion/react";
import { tsuviraMotion } from "@/lib/motion";

/**
 * "An Open Atlas" — Tsuvira's bespoke cartographic vector composition.
 *
 * Draws layered topographic contours, subtle graticule arcs, and survey
 * lines inspired by archival travel atlases. Uses strictly abstract geometry
 * with zero invented coordinates, city labels, glowing effects, or continuous loops.
 */
export function OpenAtlasIllustration() {
  const prefersReduced = useReducedMotion();

  const pathReveal = (delay: number) => ({
    initial: prefersReduced ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: {
      pathLength: {
        duration: prefersReduced ? 0 : tsuviraMotion.durations.atlasLine,
        delay: prefersReduced ? 0 : delay,
        ease: tsuviraMotion.easings.entrance,
      },
      opacity: {
        duration: prefersReduced ? 0 : 0.35,
        delay: prefersReduced ? 0 : delay,
      },
    },
  });

  const fadeIn = (delay: number) => ({
    initial: prefersReduced ? { opacity: 1 } : { opacity: 0 },
    animate: { opacity: 1 },
    transition: {
      duration: prefersReduced ? 0 : 0.45,
      delay: prefersReduced ? 0 : delay,
      ease: tsuviraMotion.easings.entrance,
    },
  });

  return (
    <figure
      aria-hidden="true"
      className="relative w-full select-none"
    >
      <svg
        viewBox="0 0 600 500"
        fill="none"
        className="h-auto w-full"
        role="presentation"
      >
        {/* Subtle printed-plate border frame */}
        <rect
          x="18"
          y="18"
          width="564"
          height="464"
          rx="2"
          stroke="var(--border)"
          strokeWidth="1"
        />
        <rect
          x="26"
          y="26"
          width="548"
          height="448"
          stroke="var(--border)"
          strokeOpacity="0.55"
          strokeWidth="0.75"
        />

        {/* Delicate graticule latitude & longitude grid */}
        <g stroke="var(--border)" strokeWidth="0.75" strokeOpacity="0.85">
          <line x1="136" y1="26" x2="136" y2="474" />
          <line x1="256" y1="26" x2="256" y2="474" />
          <line x1="376" y1="26" x2="376" y2="474" />
          <line x1="496" y1="26" x2="496" y2="474" />

          <path d="M26 124 Q300 108 574 124" />
          <path d="M26 248 Q300 230 574 248" />
          <path d="M26 372 Q300 356 574 372" />
        </g>

        {/* Corner scale & registration ticks */}
        <g stroke="var(--border-strong)" strokeWidth="1">
          <line x1="18" y1="90" x2="26" y2="90" />
          <line x1="18" y1="180" x2="26" y2="180" />
          <line x1="18" y1="270" x2="26" y2="270" />
          <line x1="18" y1="360" x2="26" y2="360" />

          <line x1="574" y1="90" x2="582" y2="90" />
          <line x1="574" y1="180" x2="582" y2="180" />
          <line x1="574" y1="270" x2="582" y2="270" />
          <line x1="574" y1="360" x2="582" y2="360" />

          <line x1="136" y1="18" x2="136" y2="26" />
          <line x1="256" y1="18" x2="256" y2="26" />
          <line x1="376" y1="18" x2="376" y2="26" />
          <line x1="496" y1="18" x2="496" y2="26" />
        </g>

        {/* Soft limestone landmass tint */}
        <motion.path
          {...fadeIn(0.08)}
          d="M96 346 C118 286 154 242 214 218 C274 194 316 144 378 134 C440 124 494 166 516 228 C538 290 486 364 410 388 C334 412 248 408 176 402 C122 398 84 378 96 346 Z"
          fill="var(--background-secondary)"
          fillOpacity="0.72"
        />

        {/* Layered topographic contour rings */}
        <motion.path
          {...pathReveal(0.05)}
          d="M84 352 C108 278 148 228 214 202 C280 176 322 124 392 114 C462 104 516 156 534 228 C552 300 494 382 414 406 C334 430 236 426 164 418 C108 412 72 388 84 352 Z"
          stroke="var(--border-strong)"
          strokeWidth="1.05"
        />

        <motion.path
          {...pathReveal(0.14)}
          d="M128 342 C148 284 186 248 242 228 C298 208 338 164 398 156 C458 148 494 188 504 242 C514 296 468 352 398 370 C328 388 258 382 198 378 C146 374 116 364 128 342 Z"
          stroke="var(--primary)"
          strokeOpacity="0.34"
          strokeWidth="1.15"
        />

        <motion.path
          {...pathReveal(0.22)}
          d="M188 326 C204 282 238 260 284 244 C330 228 364 190 412 186 C452 182 476 212 478 252 C480 292 440 330 384 342 C328 354 274 350 232 346 C198 342 180 340 188 326 Z"
          stroke="var(--primary)"
          strokeOpacity="0.52"
          strokeWidth="1.2"
        />

        <motion.path
          {...pathReveal(0.3)}
          d="M286 266 C318 248 356 222 394 220 C426 218 442 238 438 264 C434 290 398 312 356 314 C314 316 268 286 286 266 Z"
          stroke="var(--primary)"
          strokeOpacity="0.72"
          strokeWidth="1.35"
          fill="var(--selection-bg)"
          fillOpacity="0.45"
        />

        {/* Secondary island / ridge contours */}
        <motion.path
          {...pathReveal(0.24)}
          d="M92 146 C118 112 164 102 198 124 C228 144 222 184 188 202 C154 220 108 210 90 184 C76 164 80 158 92 146 Z"
          stroke="var(--border-strong)"
          strokeWidth="1"
        />
        <motion.path
          {...pathReveal(0.32)}
          d="M118 152 C136 134 166 130 182 144 C196 156 188 180 164 186 C140 192 110 174 118 152 Z"
          stroke="var(--primary)"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Survey route curves */}
        <motion.path
          {...pathReveal(0.36)}
          d="M158 164 C218 176 262 248 356 264 C412 274 446 244 484 198"
          stroke="var(--primary)"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <motion.path
          {...pathReveal(0.42)}
          d="M158 164 C188 242 224 316 296 368 C338 398 386 402 442 376"
          stroke="var(--aged-highlight)"
          strokeWidth="1.35"
          strokeDasharray="4 5"
          strokeLinecap="round"
        />

        {/* Subtle survey crosshair & waypoints */}
        <motion.g {...fadeIn(0.48)}>
          <g transform="translate(158 164)">
            <circle r="7" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.5" />
            <circle r="2.5" fill="var(--primary)" />
          </g>

          <g transform="translate(356 264)">
            <circle r="11" stroke="var(--primary)" strokeOpacity="0.28" strokeWidth="1" />
            <circle r="5.5" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.6" />
            <circle r="2" fill="var(--aged-highlight)" />
          </g>

          <g transform="translate(484 198)">
            <circle r="5.5" fill="var(--card)" stroke="var(--aged-highlight)" strokeWidth="1.5" />
            <circle r="2" fill="var(--aged-highlight)" />
          </g>

          <g transform="translate(442 376)">
            <circle r="4.5" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.4" />
          </g>
        </motion.g>

        {/* Minimal compass rose mark in lower left */}
        <motion.g {...fadeIn(0.45)} transform="translate(74 426)">
          <circle r="16" stroke="var(--border-strong)" strokeWidth="0.9" />
          <line x1="0" y1="-21" x2="0" y2="21" stroke="var(--border-strong)" strokeWidth="0.9" />
          <line x1="-21" y1="0" x2="21" y2="0" stroke="var(--border-strong)" strokeWidth="0.9" />
          <path d="M0 -13 L3.5 0 L0 -3 L-3.5 0 Z" fill="var(--primary)" />
          <path d="M0 13 L3.5 0 L0 3 L-3.5 0 Z" fill="var(--border-strong)" />
        </motion.g>
      </svg>
    </figure>
  );
}
