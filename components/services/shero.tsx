"use client";

import React, { useMemo, useRef, useState } from "react";
import Container from "../container";
import { AnimatePresence, motion } from "framer-motion";

type Service = {
  id: string;
  title: string;
  overview: string;
  bullets: string[];
};

type ArrowBtnProps = {
  dir: "left" | "right";
  onClick: () => void;
  disabled: boolean;
  aria: string;
};

export default function ServicesOverviewSlider() {
  const services: Service[] = useMemo(
    () => [
      {
        id: "custom",
        title: "Custom Software Development",
        overview:
          "We build custom software solutions that align perfectly with your business processes, goals, and growth plans.",
        bullets: [
          "Requirement analysis",
          "System architecture",
          "UI/UX design",
          "Development & testing",
          "Deployment & support",
        ],
      },
      {
        id: "saas",
        title: "SaaS Product Development",
        overview:
          "We help startups and enterprises build scalable SaaS products like WAVOZ from scratch.",
        bullets: [
          "Multi-tenant architecture",
          "Subscription & billing systems",
          "Role-based access",
          "High availability systems",
          "Security-first design",
        ],
      },
      {
        id: "web",
        title: "Web Application Development",
        overview: "Modern web applications built for performance, usability, and scale.",
        bullets: ["Frontend + backend", "APIs & integrations", "Testing", "Deployment"],
      },
      {
        id: "mobile",
        title: "Mobile App Development",
        overview: "High-quality mobile experiences for iOS and Android.",
        bullets: ["Cross-platform / native", "UI/UX design", "API integration", "Release support"],
      },
      {
        id: "crm-erp",
        title: "CRM & ERP Development",
        overview:
          "Build operational systems that streamline teams, data, and decision-making.",
        bullets: ["Workflow automation", "Role-based access", "Reports & dashboards", "Integrations"],
      },
      {
        id: "ai-auto",
        title: "Automation & AI Solutions",
        overview: "Automate repetitive work and add intelligence to key operations.",
        bullets: ["Process automation", "AI-driven insights", "Assist tools", "Monitoring"],
      },
      {
        id: "cloud-devops",
        title: "Cloud & DevOps",
        overview: "Secure deployments, scalable infrastructure, and delivery pipelines.",
        bullets: ["CI/CD", "Cloud setup", "Observability", "Security best practices"],
      },
      {
        id: "support",
        title: "Ongoing Maintenance & Support",
        overview:
          "Continuous support to keep products stable, secure, and improving.",
        bullets: ["Bug fixes", "Performance tuning", "Security updates", "Feature enhancements"],
      },
    ],
    []
  );

  const [index, setIndex] = useState(0);
  const [mobileTab, setMobileTab] = useState<"overview" | "deliver">("overview");
  const active = services[index];

  // Hover intent + lock logic
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const locked = useRef(false);
  const requestSet = (i: number) => {
    if (i === index || locked.current) return;
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => {
      locked.current = true;
      setIndex(i);
      setTimeout(() => (locked.current = false), 240);
    }, 60);
  };

  const ease = [0.22, 1, 0.36, 1] as const;
  const next = () => setIndex((i) => Math.min(services.length - 1, i + 1));
  const prev = () => setIndex((i) => Math.max(0, i - 1));

  const BigArrowBtn = ({ dir, onClick, disabled, aria }: ArrowBtnProps) => (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={aria}
      className={[
        "arrowBtn",
        disabled ? "opacity-30 cursor-not-allowed" : "hover:opacity-100",
      ].join(" ")}
    >
      <svg width="84" height="28" viewBox="0 0 84 28" className="arrowSvg" aria-hidden>
        {dir === "left" ? (
          <>
            <path d="M82 14H22" />
            <path d="M34 4L22 14l12 10" />
          </>
        ) : (
          <>
            <path d="M2 14h60" />
            <path d="M50 4l12 10-12 10" />
          </>
        )}
      </svg>
    </button>
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease }}
      // Background Image setup
      className="py-24 text-[#07153E] relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: "url('/imges/service/serv.jpg')" }}
    >
      {/* Background Layer: Animated Blobs + Sheen + Image Overlay */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[#EAF2FF]/85 backdrop-blur-[2px]" />
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
        <div className="sheen" />
      </div>

      <Container className="relative">
        <div className="mb-14">
          <p className="text-[#2E78DA] font-semibold uppercase tracking-[0.22em] text-xs md:text-sm mb-4">
            Services – Overview
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-[#07153E]">
            Our Services
          </h2>
          <p className="mt-3 text-sm md:text-base text-slate-700/80 max-w-2xl leading-relaxed">
            Novoz Infinity provides end-to-end software development services tailored to your business needs.
          </p>
        </div>

        <div className="relative border border-black/10 bg-white/75 backdrop-blur-xl shadow-2xl">
          {/* Centered Arrows above card */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex items-center gap-16 z-20">
            <BigArrowBtn dir="left" onClick={prev} disabled={index === 0} aria="Previous" />
            <BigArrowBtn
              dir="right"
              onClick={next}
              disabled={index === services.length - 1}
              aria="Next"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT CONTENT */}
            <div className="lg:col-span-7 lg:border-r border-black/10 p-8 md:p-10">
              <div className="min-h-[340px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id + "-left"}
                    initial={{ opacity: 0, y: 12, filter: "blur(10px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, filter: "blur(10px)" }}
                    transition={{ duration: 0.34, ease }}
                  >
                    <p className="text-xs uppercase tracking-[0.22em] text-[#2E78DA]">
                      0{index + 1} / 08
                    </p>

                    <h3 className="mt-4 text-2xl md:text-3xl font-semibold tracking-tight text-[#07153E]">
                      {active.title}
                    </h3>

                    {/* Mobile Tabs */}
                    <div className="mt-7 flex lg:hidden gap-2">
                      {(["overview", "deliver"] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setMobileTab(t)}
                          className={[
                            "px-4 py-2 text-[11px] font-semibold border border-black/10 uppercase tracking-widest transition",
                            mobileTab === t ? "bg-[#2E78DA]/12 text-[#07153E] border-[#2E78DA]/25" : "bg-white/60 hover:bg-white/85",
                          ].join(" ")}
                        >
                          {t}
                        </button>
                      ))}
                    </div>

                    <div className={["mt-7", mobileTab === "overview" ? "block" : "hidden lg:block"].join(" ")}>
                      <p className="text-base md:text-lg text-slate-700 leading-relaxed max-w-xl">
                        {active.overview}
                      </p>

                      <a
                        href="/contact"
                        className="mt-10 inline-flex px-7 py-3 border border-[#2E78DA]/30 bg-[#2E78DA]/10 text-[#07153E] font-semibold hover:bg-[#2E78DA]/16 transition"
                      >
                        Get a proposal →
                      </a>
                    </div>

                    {/* Mobile deliverables */}
                    <div className={["mt-7", mobileTab === "deliver" ? "block" : "hidden lg:hidden"].join(" ")}>
                      <p className="text-xs uppercase tracking-[0.22em] text-[#2E78DA] mb-6">
                        What we deliver
                      </p>
                      <div className="space-y-4">
                        {active.bullets.map((b) => (
                          <div key={b} className="flex items-center gap-4 text-slate-700">
                            <div className="w-1.5 h-1.5 bg-[#2E78DA]" />
                            <p className="text-sm font-medium">{b}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* RIGHT CONTENT (Desktop) */}
            <div className="hidden lg:block lg:col-span-5 p-8 md:p-10">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.id + "-right"}
                  initial={{ opacity: 0, y: 12, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(10px)" }}
                  transition={{ duration: 0.34, ease }}
                >
                  <p className="text-xs uppercase tracking-[0.22em] text-[#2E78DA] mb-6">
                    What we deliver
                  </p>
                  <div className="space-y-4">
                    {active.bullets.map((b) => (
                      <div key={b} className="flex items-center gap-4 text-slate-700">
                        <div className="w-1.5 h-1.5 bg-[#2E78DA]" />
                        <p className="text-sm font-medium">{b}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Hover Navigation Bar */}
          <div className="border-t border-black/10 p-6">
            <div className="flex gap-2">
              {services.map((s, i) => (
                <div
                  key={s.id}
                  onMouseEnter={() => requestSet(i)}
                  onClick={() => setIndex(i)}
                  className={[
                    "flex-1 h-[8px] cursor-pointer transition-all duration-300",
                    i === index ? "bg-[#2E78DA] scale-y-150" : "bg-black/10 hover:bg-black/20",
                  ].join(" ")}
                />
              ))}
            </div>
          </div>
        </div>

        <style jsx>{`
          .arrowBtn {
            border: 1px solid rgba(7, 21, 62, 0.16);
            background: rgba(255, 255, 255, 0.75);
            padding: 10px 14px;
            transition: all 0.25s ease;
          }
          .arrowBtn:hover {
            background: rgba(46, 120, 218, 0.12);
            border-color: rgba(46, 120, 218, 0.28);
          }
          .arrowSvg {
            stroke: rgba(7, 21, 62, 0.95);
            fill: none;
            stroke-width: 3.8px;
            stroke-linecap: round;
            stroke-linejoin: round;
            display: block;
          }

          .blob {
            position: absolute;
            border-radius: 9999px;
            filter: blur(70px);
            opacity: 0.55;
            mix-blend-mode: multiply;
            animation: floaty 10s ease-in-out infinite;
          }
          .b1 {
            width: 420px;
            height: 420px;
            left: -140px;
            top: -160px;
            background: rgba(124, 169, 224, 0.55);
            animation-duration: 11s;
          }
          .b2 {
            width: 520px;
            height: 520px;
            right: -180px;
            top: 120px;
            background: rgba(111, 182, 255, 0.35);
            animation-duration: 13s;
            animation-delay: -2s;
          }
          .b3 {
            width: 520px;
            height: 520px;
            left: 22%;
            bottom: -240px;
            background: rgba(160, 175, 255, 0.30);
            animation-duration: 15s;
            animation-delay: -4s;
          }

          .sheen {
            position: absolute;
            inset: -40%;
            background: linear-gradient(
              115deg,
              transparent 30%,
              rgba(46, 120, 218, 0.10) 45%,
              transparent 60%
            );
            transform: translateX(-20%);
            animation: sheenMove 8s linear infinite;
            opacity: 0.55;
          }

          @keyframes floaty {
            0% { transform: translate(0px, 0px) scale(1); }
            50% { transform: translate(30px, 18px) scale(1.06); }
            100% { transform: translate(0px, 0px) scale(1); }
          }

          @keyframes sheenMove {
            0% { transform: translateX(-18%); }
            100% { transform: translateX(18%); }
          }
        `}</style>
      </Container>
    </motion.section>
  );
}