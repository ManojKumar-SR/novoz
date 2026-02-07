"use client";
import React from "react";
import Container from "./container";

const offerings = [
  {
    title: "SaaS Products",
    description: "Ready-to-deploy platforms like WAVOZ for automation and CRM.",
    image: "/imges/saas.jpg", 
  },
  {
    title: "Custom Software",
    description: "Tailored solutions built precisely for your unique business needs.",
    image: "/imges/sw.jpg", 
  },
  {
    title: "Product Engineering",
    description: "From initial idea to a scalable, market-ready digital product.",
    image: "/imges/prod.jpg", 
  },
  {
    title: "Automation & AI",
    description: "Reduce manual work and increase efficiency with smart integrations.",
    image: "/imges/AI.jpg", 
  },
];

export default function WhatWeDo() {
  return (
    <section className="py-24 bg-[#020617] text-white overflow-hidden">
      <Container>
        <div className="mb-16">
          <h2 className="text-[#7ca9e0] font-bold tracking-widest uppercase text-sm mb-4">
            What We Do
          </h2>
          <p className="text-3xl md:text-5xl font-semibold tracking-tight max-w-3xl">
            Building high-impact solutions for startups, SMEs, and enterprises.
          </p>
        </div>

        {/* 4 Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 min-h-[450px]">
          {offerings.map((item, index) => (
            <div
              key={index}
              className="
                group relative flex flex-col p-8
                border border-white/10 bg-white/5
                transition-all duration-500 ease-out
                hover:scale-[1.05] hover:bg-[#07153E] hover:border-[#7ca9e0]/50
                hover:-translate-y-3 overflow-hidden
              "
            >
              {/* Text */}
              <div className="relative z-20">
                <h3 className="text-2xl font-semibold mb-4 group-hover:text-[#7ca9e0] transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/70 leading-relaxed group-hover:text-white/90 transition-colors">
                  {item.description}
                </p>
              </div>

              {/* Arrow */}
              <div className="mt-auto relative z-20">
                <div className="w-10 h-10 border border-white/20 flex items-center justify-center group-hover:bg-[#7ca9e0] group-hover:border-[#7ca9e0] transition-all">
                  <span className="text-white group-hover:text-[#020617] font-bold">
                    →
                  </span>
                </div>
              </div>

              {/* Hover Image: Desktop only */}
              <div
                className="
                  hidden md:block absolute bottom-0 left-0 w-full h-1/2 opacity-0
                  group-hover:opacity-100 transition-all duration-700
                  translate-y-10 group-hover:translate-y-0
                "
              >
                <div className="absolute bottom-0 left-0 w-[120%] h-full overflow-hidden">
                  <img
                    src={item.image} // UPDATED: Now pulls from the offerings array
                    alt={item.title}
                    className="
                      absolute -bottom-10 -left-10 w-full h-full object-cover
                      skew-x-12 origin-bottom-left
                      border-t border-r border-[#7ca9e0]/25
                    "
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#07153E] via-transparent to-transparent" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}