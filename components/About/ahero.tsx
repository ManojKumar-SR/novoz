"use client";
import React from "react";
import Container from "../container";

export default function AboutHero() {
  return (
    <section className="relative w-full min-h-[72vh] overflow-hidden  text-[#07153E]">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/imges/about/ab.jpg')] bg-cover bg-center animate-zoom-out" />

        {/* ✅ Stronger overlay for readability (still shows image) */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/55 to-white/20" />
        <div className="absolute inset-0 bg-[#07153E]/10" />
      </div>

      {/* Content */}
      <Container className="relative z-10 min-h-[72vh] py-16">
        {/* ✅ Top-left label */}
        <p className="absolute top-10 left-6 md:left-0 text-[#7ca9e0] font-semibold uppercase tracking-[0.22em] text-xs md:text-sm">
          About Us
        </p>

        {/* Center-left main text */}
        <div className="min-h-[72vh] flex items-center">
          <div className="max-w-3xl">
            {/* Heading */}
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.08] text-[#07153E] drop-shadow-sm">
              About Novoz <span className="text-[#7ca9e0]">Infinity</span>
            </h1>

            {/* ✅ More space */}
            <div className="h-6 md:h-8" />

            {/* Subheading (2 lines) */}
            <p className="text-lg md:text-xl text-[#07153E]/85 font-normal leading-relaxed max-w-2xl drop-shadow-sm">
              We build scalable software and digital platforms that streamline operations,
              strengthen customer experiences, and enable sustainable growth.
            </p>
          </div>
        </div>
      </Container>

      <style jsx global>{`
        @keyframes zoom-out {
          0% {
            transform: scale(1.08);
          }
          100% {
            transform: scale(1);
          }
        }
        .animate-zoom-out {
          animation: zoom-out 1.6s ease-out forwards;
          will-change: transform;
        }
      `}</style>
    </section>
  );
}
