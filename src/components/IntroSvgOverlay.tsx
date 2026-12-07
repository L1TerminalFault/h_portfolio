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
              d="M 760 20 H 794 L 836 140 H 803 L 794 113 H 760 L 751 140 H 718 Z M 777 54 L 767 87 H 787 Z"
            />
            
            {/* B */}
            <path
              className="block-letter"
              d="M 868 20 H 952 C 972 20 982 32 982 50 C 982 64 974 73 962 77 C 977 81 986 92 986 108 C 986 128 972 140 950 140 H 868 Z M 900 44 V 68 H 942 C 949 68 953 63 953 56 C 953 49 949 44 942 44 Z M 900 90 V 116 H 944 C 952 116 956 111 956 103 C 956 95 952 90 944 90 Z"
            />
            
            {/* D */}
            <path
              className="block-letter"
              d="M 1018 20 H 1082 C 1116 20 1136 44 1136 80 C 1136 116 1116 140 1082 140 H 1018 Z M 1050 46 V 114 H 1078 C 1096 114 1104 100 1104 80 C 1104 60 1096 46 1078 46 Z"
            />
            
            {/* U */}
            <path
              className="block-letter"
              d="M 1168 20 H 1200 V 96 C 1200 110 1208 116 1222 116 C 1236 116 1244 110 1244 96 V 20 H 1276 V 96 C 1276 126 1255 142 1222 142 C 1189 142 1168 126 1168 96 Z"
            />
            
            {/* L */}
            <path
              className="block-letter"
              d="M 1308 20 H 1340 V 114 H 1404 V 140 H 1308 Z"
            />

            {/* H */}
            <path
              className="Block-letter"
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

