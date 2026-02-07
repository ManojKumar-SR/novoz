"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Container from "../container";

type Tab = {
  key: string;
  label: string;
  title: string;
  overview: string;
  aTitle: string;
  aItems: string[];
  bTitle: string;
  bItems: string[];
  // 2 images per tab (back + front)
  backImg: string;
  frontImg: string;
};

const tabs: Tab[] = [
  {
    key: "custom",
    label: "Custom software development",
    title: "Built around your business, delivered as real systems",
    overview:
      "We engineer software that fits your workflows and removes friction across operations, teams, and customer experience.",
    aTitle: "What we deliver",
    aItems: [
      "Requirement analysis",
      "System architecture and design",
      
      "Development & testing",
      "Deployment & support",
    ],
    bTitle: "Ideal for",
    bItems: [
      "Businesses with unique workflows",
      "Legacy system replacement",
      "Internal tools and dashboards",
    ],
    backImg: "/imges/service/prod.jpg",
    frontImg: "/imges/service/cust.jpg",
  },
  {
    key: "saas",
    label: "SaaS product development",
    title: "SaaS products that scale and growth baked in.",
    overview:
      "From MVP to multi-tenant scale, we build SaaS platforms that support subscriptions, roles, reliability, and long-term evolution.",
    aTitle: "Our expertise",
    aItems: [
      "Multi-tenant architecture",
      "Subscription & billing systems",
      "Role-based access",
      "High availability and secured systems",
      
    ],
    bTitle: "From idea to launch",
    bItems: ["Product discovery", "MVP development", "Beta launch", "Scale & optimization"],
    backImg: "/imges/service/cust.jpg",
    frontImg: "/imges/service/prod.jpg",
  },
];

export default function CapabilityShowcase() {
  const [active, setActive] = useState(tabs[0].key);

  const current = useMemo(() => tabs.find((t) => t.key === active)!, [active]);

  return (
    <section className="py-28 bg-[#F4F6FF] text-slate-900 overflow-hidden">
      <Container>
        {/* Better headline (business + services + growth) */}
        <div className="text-center mb-14">
          <p className="text-[#0B1B4D]/70 text-sm tracking-[0.18em] uppercase font-semibold">
            Services
          </p>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-[#0B1B4D]">
            Engineering services that move business forward.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT list */}
          <div className="lg:col-span-3">
            <div className="border-t border-[#0B1B4D]/15">
              {tabs.map((t) => {
                const isActive = t.key === active;
                return (
                  <button
                    key={t.key}
                    onClick={() => setActive(t.key)}
                    className="w-full text-left py-6 border-b border-[#0B1B4D]/15"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xl transition-colors ${
                          isActive ? "text-[#0B1B4D]" : "text-[#0B1B4D]/35"
                        }`}
                      >
                        →
                      </span>
                      <span
                        className={`text-base md:text-lg font-semibold transition-colors ${
                          isActive ? "text-[#0B1B4D]" : "text-[#0B1B4D]/55"
                        }`}
                      >
                        {t.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTER: ONLY 2 stacked images */}
          <div className="lg:col-span-6 flex justify-center">
            {/* key forces clean re-render for smooth switch */}
            <div key={current.key} className="w-full max-w-[760px] animate-[fadeIn_220ms_ease-out]">
              <div className="relative h-[320px] sm:h-[380px] md:h-[460px]">
                {/* back image */}
                <div className="absolute left-10 top-0 h-[78%] w-[82%] border border-[#0B1B4D]/20 bg-white overflow-hidden">
                  <Image
                    src={current.backImg}
                    alt=""
                    fill
                    className="object-cover"
                    priority={false}
                  />
                </div>

                {/* front image */}
                <div className="absolute left-0 top-12 h-[82%] w-[92%] border border-[#0B1B4D]/20 bg-white overflow-hidden shadow-[0_30px_80px_rgba(11,27,77,0.18)]">
                  <Image
                    src={current.frontImg}
                    alt=""
                    fill
                    className="object-cover"
                    priority={false}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT content */}
          <div className="lg:col-span-3">
            <div key={current.key + "-text"} className="animate-[fadeIn_220ms_ease-out]">
              <h3 className="text-2xl md:text-2xl text-justify font-semibold tracking-tight text-[#0B1B4D]">
                {current.title}
              </h3>
              <p className="mt-4 text-justify text-slate-600 leading-relaxed">
                {current.overview}
              </p>
              <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-8">
  {/* Left list */}
  <div>
    <p className="text-sm font-semibold text-[#0B1B4D] mb-3">
      {current.aTitle}
    </p>
    <ul className="space-y-2">
      {current.aItems.map((x) => (
        <li key={x} className="flex items-start gap-2 text-slate-700">
          <span className="mt-[7px] h-[6px] w-[6px] bg-[#7ca9e0]" />
          <span className="text-sm leading-relaxed">{x}</span>
        </li>
      ))}
    </ul>
  </div>

  {/* Right list */}
  <div>
    <p className="text-sm font-semibold text-[#0B1B4D] mb-3">
      {current.bTitle}
    </p>
    <ul className="space-y-2">
      {current.bItems.map((x) => (
        <li key={x} className="flex items-start gap-2 text-slate-700">
          <span className="mt-[7px] h-[6px] w-[6px] bg-[#A78BFA]" />
          <span className="text-sm leading-relaxed">{x}</span>
        </li>
      ))}
    </ul>
  </div>
</div>


              

              
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
