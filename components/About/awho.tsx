"use client";
import React, { useEffect, useRef, useState } from "react";
import Container from "../container";

export default function WhoWeAre() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const [progress, setProgress] = useState(0); // 0 -> 1 scroll progress in this section

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) return;

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (!sectionRef.current) return;

        const rect = sectionRef.current.getBoundingClientRect();
        const vh = window.innerHeight;

        // progress starts when section top hits top of viewport, ends after ~40% of vh
        const start = 0;
        const end = vh * 0.4;

        const t = (start - rect.top) / (end || 1);
        const clamped = Math.min(1, Math.max(0, t));
        setProgress(clamped);
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Arrow behavior: moves up + fades out as progress increases
  const arrowTranslate = 28 * progress; // px
  const arrowOpacity = 1 - progress; // 1 -> 0

  return (
    <section
      ref={sectionRef}
      className="relative py-24 bg-[#020617] text-white overflow-hidden min-h-[60vh] flex flex-col justify-center"
    >
      <Container>
        <div className="flex flex-col md:flex-row gap-12 items-start mb-16">
          <div className="w-full md:w-1/2">
            {/* Eyebrow */}
            <p className="text-[#7ca9e0] font-semibold uppercase tracking-[0.22em] text-xs mb-4">
              Who We Are
            </p>

            {/* Heading (homepage-consistent) */}
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-[1.15]">
              Software that drives{" "}
              <span className="block">
                <span className="text-[#7ca9e0]">business outcomes.</span>
              </span>
            </h2>
          </div>

          <div className="w-full md:w-1/2">
            {/* Body copy */}
            <p className="text-sm md:text-base text-slate-300/80 leading-relaxed font-normal max-w-xl">
              Novoz Infinity was founded with a clear mission: to bridge the gap
              between technology and business by creating products that are
              simple to use, powerful in capability, and scalable by design.
            </p>
          </div>
        </div>

        {/* SCROLL INDICATOR: vertical line + chevron, moves up + fades on scroll */}
        <div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            transform: `translate(-50%, -${arrowTranslate}px)`,
            opacity: arrowOpacity,
          }}
          aria-hidden
        >
          <div className="flex flex-col items-center gap-2 animate-scrollHint">
            {/* Vertical line */}
            <span className="block h-10 w-[2px] rounded-full bg-[#7ca9e0]/80" />

            {/* Chevron down (SVG) */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-90"
            >
              <path
                d="M6 9l6 6 6-6"
                stroke="rgba(124,169,224,0.95)"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Keyframes for subtle bounce */}
        <style jsx>{`
          @keyframes scrollHint {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(6px);
            }
          }
          .animate-scrollHint {
            animation: scrollHint 1.4s ease-in-out infinite;
          }
        `}</style>
      </Container>
    </section>
  );
}
