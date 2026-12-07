"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

interface IntroSvgOverlayProps {
  onComplete: () => void;
}

const DEPARTMENT_TEXT = "MINING ENGINEERING";
const DURATION = 2;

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
          viewBox="0 0 1444 160"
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
            {/* A */}
            <path
              className="block-letter"
              d="M 82 20 H 116 L 158 140 H 125 L 116 113 H 82 L 73 140 H 40 Z M 99 54 L 89 87 H 109 Z"
            />
            
            {/* B */}
            <path
              className="block-letter"
              d="M 190 20 H 274 C 294 20 304 32 304 50 C 304 64 296 73 284 77 C 299 81 308 92 308 108 C 308 128 294 140 272 140 H 190 Z M 222 44 V 68 H 264 C 271 68 275 63 275 56 C 275 49 271 44 264 44 Z M 222 90 V 116 H 266 C 274 116 278 111 278 103 C 278 95 274 90 266 90 Z"
            />
            
            {/* D */}
            <path
              className="block-letter"
              d="M 340 20 H 404 C 438 20 458 44 458 80 C 458 116 438 140 404 140 H 340 Z M 372 46 V 114 H 400 C 418 114 426 100 426 80 C 426 60 418 46 400 46 Z"
            />
            
            {/* U */}
            <path
              className="block-letter"
              d="M 490 20 H 522 V 96 C 522 110 530 116 544 116 C 558 116 566 110 566 96 V 20 H 598 V 96 C 598 126 577 142 544 142 C 511 142 490 126 490 96 Z"
            />
            
            {/* L */}
            <path
              className="block-letter"
              d="M 630 20 H 662 V 114 H 726 V 140 H 630 Z"
            />
            
            {/* H */}
            <path
              className="block-letter"
              d="M 758 20 H 790 V 66 H 834 V 20 H 866 V 140 H 834 V 92 H 790 V 140 H 758 Z"
            />
            
            {/* A */}
            <path
              className="block-letter"
              d="M 940 20 H 974 L 1016 140 H 983 L 974 113 H 940 L 931 140 H 898 Z M 957 54 L 947 87 H 967 Z"
            />
            
            {/* F */}
            <path
              className="block-letter"
              d="M 1048 20 H 1144 V 46 H 1080 V 68 H 1134 V 94 H 1080 V 140 H 1048 Z"
            />
            
            {/* I */}
            <path
              className="block-letter"
              d="M 1176 20 H 1260 V 46 H 1234 V 114 H 1260 V 140 H 1176 V 114 H 1202 V 46 H 1176 Z"
            />
            
            {/* Z */}
            <path
              className="block-letter"
              d="M 1292 20 H 1404 V 45 L 1334 114 H 1404 V 140 H 1292 V 115 L 1362 46 H 1292 Z"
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

