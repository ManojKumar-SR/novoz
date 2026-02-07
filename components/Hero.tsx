"use client";
import Link from "next/link";
import Container from "./container";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] w-full flex items-center overflow-hidden bg-[#020617] text-white">
      {/* Background image layer */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-[url('/imges/image.png')] bg-cover bg-center scale-110 animate-hero-float"
          aria-hidden="true"
        />
        {/* Neutral dark overlay - Removes blue tint, keeps text sharp */}
        <div className="absolute inset-0 bg-black/65" aria-hidden="true" />
      </div>

      {/* Content */}
      <Container className="relative z-10 py-20 md:py-28">
        <div className="max-w-4xl">
          <h1
            className="
              text-5xl md:text-7xl font-extrabold tracking-tighter
              transition-transform duration-300 ease-out hover:scale-[1.02]
              origin-left cursor-default leading-[1.1]
            "
          >
            <span className="text-[#7ca9e0]">Scalable Intelligence</span>{" "}
            <br className="hidden md:block" />
            <span className="text-[#fbfafd]">for Infinite Growth</span>
          </h1>

          <p className="mt-6 text-xl md:text-2xl leading-relaxed text-white/90 max-w-2xl">
            We architect and build high-impact SaaS and software solutions that
            transform business operations.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="inline-flex h-14 items-center justify-center rounded-full px-10 text-lg font-bold bg-[#7ca9e0] text-[#020617] transition-all duration-200 hover:bg-white"
            >
              Get in Touch
            </Link>

            <Link
              href="/services"
              className="group inline-flex h-14 items-center justify-center rounded-full px-10 text-lg font-semibold text-white bg-white/10 backdrop-blur-sm transition-all duration-200 hover:bg-white/20"
            >
              Explore
              <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}