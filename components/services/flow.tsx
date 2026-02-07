"use client";

import React from "react";
import Container from "../container";

const steps = [
  { title: "Understand", desc: "Understand your business deeply" },
  { title: "Design", desc: "Design scalable architecture" },
  { title: "Build", desc: "Build with modern tech stacks" },
  { title: "Deploy", desc: "Deploy securely" },
  { title: "Scale", desc: "Support and scale continuously" },
];

export default function ApproachFlow() {
  return (
    <section className="py-28 bg-[#020617] text-white overflow-hidden relative">
      {/* Subtle background glow */}
      <div className="absolute top-0 right-0 w-[520px] h-[520px] bg-[#7ca9e0]/5 blur-[120px] -translate-y-1/2 translate-x-1/2" />

      <Container className="relative">
        {/* Heading */}
        <div className="mb-16 border-l-2 border-[#7ca9e0] pl-6">
          <p className="text-[#7ca9e0] font-semibold uppercase tracking-[0.2em] text-xs mb-3">
            Our Approach
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight">
            How We Work
          </h2>
          <p className="mt-4 text-slate-400 text-base md:text-lg max-w-3xl leading-relaxed">
            A simple, repeatable process that takes you from discovery to secure
            delivery and continuous growth.
          </p>
        </div>

        {/* FLOW */}
        <div className="relative">
          {/* Desktop flow */}
          <div className="hidden lg:grid grid-cols-5 gap-10 items-stretch">
            {steps.map((s, i) => (
              <div key={s.title} className="relative group">
                {/* Card */}
                <div
                  className="
                    relative h-full min-h-[240px]
                    border border-white/10 bg-white/5
                    p-8
                    transition-all duration-300 ease-out
                    hover:-translate-y-3
                    hover:bg-[#07153E]
                    hover:border-[#7ca9e0]/40
                    hover:shadow-[0_20px_50px_rgba(124,169,224,0.12)]
                    flex flex-col
                  "
                >
                  {/* Step number */}
                  <div
                    className="
                      h-10 w-10 mb-6
                      flex items-center justify-center
                      border border-white/10 bg-[#07153E]
                      font-semibold text-[#7ca9e0]
                      transition-all duration-300
                      group-hover:bg-[#7ca9e0]
                      group-hover:text-[#07153E]
                    "
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <h3 className="text-lg font-semibold mb-3 group-hover:text-[#7ca9e0] transition-colors">
                    {s.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-400 group-hover:text-slate-200 transition-colors">
                    {s.desc}
                  </p>
                </div>

                {/* Connector */}
                {i !== steps.length - 1 && (
                  <div className="absolute -right-6 top-1/2 -translate-y-1/2 pointer-events-none">
                    <span className="text-white/20 text-2xl group-hover:text-[#7ca9e0]/60 transition-colors">
                      →
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile / Tablet */}
          <div className="lg:hidden flex flex-col gap-6">
            {steps.map((s, i) => (
              <div key={s.title} className="relative">
                <div
                  className="
                    group p-6
                    border border-white/10 bg-white/5
                    transition-all duration-300
                    hover:bg-[#07153E]
                  "
                >
                  <div className="flex items-start gap-4">
                    <div className="h-9 w-9 shrink-0 flex items-center justify-center border border-white/10 bg-[#07153E] text-[#7ca9e0] font-semibold group-hover:bg-[#7ca9e0] group-hover:text-[#07153E]">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div>
                      <h3 className="text-base font-semibold group-hover:text-[#7ca9e0] transition-colors">
                        {s.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Vertical connector */}
                {i !== steps.length - 1 && (
                  <div className="w-[1px] h-6 bg-gradient-to-b from-[#7ca9e0]/40 to-transparent mx-auto my-2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
