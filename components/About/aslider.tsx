"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Container from "../container";

type AboutItem = {
  id: string;
  label: string;
  content: string;
  image: string;
};

const aboutData: AboutItem[] = [
  {
    id: "mission",
    label: "Our Purpose",
    content:
      "To empower businesses with intelligent software that accelerates growth, improves efficiency, and simplifies operations.",
    image: "/imges/about/mission.jpg",
  },
  {
    id: "vision",
    label: "Our Vision",
    content:
      "To become a trusted global SaaS and software engineering partner, building platforms that define the future of digital operations.",
    image: "/imges/about/vision.jpg",
  },
  {
    id: "values",
    label: "Our Values",
    content:
      "Our values guide the decisions and behaviors that shape our culture:\n\n1. Customer-first thinking\n2. Engineering excellence\n3. Transparency and ownership\n4. Continuous innovation",
    image: "/imges/about/image.png",
  },
];

const textAnim = {
  initial: { opacity: 0, y: 10, filter: "blur(4px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -10, filter: "blur(4px)" },
};

const imgAnim = {
  initial: { opacity: 0, y: 8, scale: 0.995, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" },
  exit: { opacity: 0, y: -8, scale: 1.005, filter: "blur(6px)" },
};

export default function AboutSlider() {
  const [index, setIndex] = useState<number>(0);
  const active = aboutData[index];

  return (
    <section className="py-24 bg-[#F8FAFC] text-[#07153E]">
      <Container>
        {/* Navigation */}
        <div className="flex gap-8 mb-16">
          {aboutData.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setIndex(i)}
              className={`text-sm transition-colors duration-150 ${
                index === i
                  ? "font-extrabold text-[#07153E] border-b-2 border-[#7ca9e0] pb-1"
                  : "font-medium text-slate-400 hover:text-[#07153E]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* ✅ Top aligned layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* TEXT (no blink, smooth) */}
          <div className="relative">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={active.id}
                variants={textAnim}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm md:text-base text-[#07153E] font-medium leading-relaxed whitespace-pre-line max-w-lg"
              >
                {active.content}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* IMAGE (no blink, smooth) */}
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={active.id}
                src={active.image}
                alt={active.label}
                decoding="async"
                loading="eager"
                variants={imgAnim}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-tr from-[#07153E]/5 to-transparent pointer-events-none" />
          </div>
        </div>
      </Container>
    </section>
  );
}
