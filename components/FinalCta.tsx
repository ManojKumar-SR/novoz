"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Container from "./container";

export default function FinalCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-24 bg-white text-[#07153E] overflow-hidden"
    >
      <Container>
        <div 
          className={`text-center transition-all duration-1000 ease-out transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
          }`}
        >
          {/* Meaningful Connecting Sentence */}
          <h2 className="text-sm md:text-base font-black uppercase tracking-[0.4em] mb-6 text-[#7ca9e0]">
            Ready to Build the Future?
          </h2>
          
          <p className="text-3xl md:text-6xl font-bold tracking-tighter mb-10 max-w-4xl mx-auto leading-none transition-all duration-500 hover:text-[#7ca9e0] cursor-default">
            Let’s bridge the gap between your vision and <span className="italic">infinite scale.</span>
          </p>

          <p className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-medium">
            Join hands with a long-term technology partner committed to your continuous innovation and sustainable growth.
          </p>

          {/* High-Impact Button */}
          <div className="flex justify-center">
            <Link
              href="/contact"
              className="group relative inline-flex items-center justify-center px-12 py-5 overflow-hidden font-black text-white transition-all duration-300 bg-[#07153E] rounded-full hover:bg-[#7ca9e0] hover:text-[#07153E] hover:scale-105 active:scale-95 shadow-xl hover:shadow-[0_20px_40px_rgba(124,169,224,0.3)]"
            >
              <span className="relative text-xl tracking-widest">CONNECT NOW</span>
              <span className="ml-3 transition-transform duration-300 group-hover:translate-x-2">→</span>
            </Link>
          </div>

          {/* Subtle Trust Line */}
          <p className="mt-12 text-slate-400 text-sm font-semibold tracking-wide">
            Supporting Startups, SMEs, and Enterprises.
          </p>
        </div>
      </Container>
    </section>
  );
}