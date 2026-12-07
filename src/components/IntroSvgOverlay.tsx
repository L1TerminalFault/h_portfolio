"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

interface IntroSvgOverlayProps {
  onComplete: () => void;
}

const DEPARTMENT_TEXT = "MINING ENGINEERING";
const DURATION = 3;

export function IntroSvgOverlay({ onComplete }: IntroSvgOverlayProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const completedRef = useRef(false);

  useLayoutEffect(() => {
    const svg = svgRef.current;
    const overlay = overlayRef.current;
    if (!svg || !overlay) return;

    const ctx = gsap.context(() => {
      const letters = Array.from(
        svg.querySelectorAll<SVGGeometryElement>(".block-letter")
      );
      const chars = Array.from(
        overlay.querySelectorAll<HTMLSpanElement>(".typewriter-char")
      );

      // Initialize block outlines as undrawn & transparent fill
      for (const letter of letters) {
        const len = letter.getTotalLength();
        gsap.set(letter, {
          strokeDasharray: len,
          strokeDashoffset: len,
          fillOpacity: 0,
        });
      }

      gsap.set(svg, { opacity: 1 });
      gsap.set(chars, { opacity: 0 });
      gsap.set("g", { strokeOpacity: 1 });

      const tl = gsap.timeline({
        onComplete: () => {
          if (completedRef.current) return;
          completedRef.current = true;
          onComplete();
        },
      });

      // 1. Draw thick block outlines (0.0s -> 1.9s)
      tl.to(
        letters,
        {
          strokeDashoffset: 0,
          duration: 1.4 * DURATION,
          stagger: 0.12,
          ease: "power2.inOut",
        },
        0 * DURATION
      )
        // 2. Typewriter department text simultaneously (0.2s -> 2.0s)
        .to(
          chars,
          {
            opacity: 1,
            duration: 0.04 * DURATION,
            stagger: 0.09,
            ease: "none",
          },
          0.2 * DURATION
        )
        // 3. Fill letters solid white once outline finishes (1.9s -> 2.55s)
        .to(
          letters,
          {
            fillOpacity: 1,
            duration: 0.75 * DURATION,
            stagger: 0.03,
            ease: "power2.out",
          },
          1.9 * DURATION
        )
        // 4. Brief hold to hit 3.0s total before completing
        .to({}, { duration: 0.45 * DURATION });
    }, overlayRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black px-6 select-none"
      aria-label="HAFIZ Mining Engineering"
    >
      <div className="flex flex-col items-center w-full max-w-2xl">
        {/* Thick Outlined Block Letters: H A F I Z */}
        <svg
          ref={svgRef}
          viewBox="0 0 740 160"
          className="w-full h-auto"
        >
          <g
            stroke="#ffffff"
            strokeWidth="2.5"
            fill="#ffffff"
            fillRule="evenodd"
	    fillOpacity="0"
	    strokeOpacity="0"
            strokeLinejoin="miter"
          >
            {/* H */}
            <path
              className="block-letter"
              d="M 40 20 H 72 V 66 H 116 V 20 H 148 V 140 H 116 V 92 H 72 V 140 H 40 Z"
            />

            {/* A (with inner counter cutout via evenodd) */}
            <path
              className="block-letter"
              d="M 222 20 H 256 L 298 140 H 265 L 256 113 H 222 L 213 140 H 180 Z M 239 54 L 229 87 H 249 Z"
            />

            {/* F */}
            <path
              className="block-letter"
              d="M 330 20 H 426 V 46 H 362 V 68 H 416 V 94 H 362 V 140 H 330 Z"
            />

            {/* I */}
            <path
              className="block-letter"
              d="M 458 20 H 542 V 46 H 516 V 114 H 542 V 140 H 458 V 114 H 484 V 46 H 458 Z"
            />

            {/* Z */}
            <path
              className="block-letter"
              d="M 574 20 H 686 V 45 L 616 114 H 686 V 140 H 574 V 115 L 644 46 H 574 Z"
            />
          </g>
        </svg>

        {/* Typewriter Department Subtitle */}
        <p
          className="mt-5 font-mono text-xs sm:text-sm tracking-[0.38em] text-neutral-300 uppercase"
          aria-label={DEPARTMENT_TEXT}
        >
          {DEPARTMENT_TEXT.split("").map((char, idx) => (
            <span key={idx} className="typewriter-char opacity-0">
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

