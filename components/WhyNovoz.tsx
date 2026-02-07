"use client";
import Link from "next/link";
import Container from "./container";

const reasons = [
  {
    title: "Product-First Mindset",
    desc: "We don't just deliver projects; we build sustainable digital assets that grow with your business.",
  },
  {
    title: "Engineered for Scale",
    desc: "Built for security and high-performance to handle enterprise-level demands from day one.",
  },
  {
    title: "Business-Focused",
    desc: "Our engineering decisions are driven by your bottom line and operational ROI.",
  },
  {
    title: "Technology Partner",
    desc: "A long-term collaboration focused on continuous innovation and technical excellence.",
  },
];

export default function WhyNovoz() {
  return (
    <section className="py-24 bg-[#020617] text-white overflow-hidden">
      <Container>
        {/* Consistent, refined typography */}
        <div className="text-center mb-16 px-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-[#7ca9e0]">
            Why Novoz Infinity?
          </h2>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto font-light">
            Bridging the gap between complex engineering and real business outcomes.
          </p>
        </div>

        {/* 2x2 Grid on Mobile, 4-column on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 px-2 md:px-0">
          {reasons.map((reason, i) => (
            <div 
              key={i} 
              className="group relative p-6 md:p-8 rounded-2xl bg-[#0a1128] border border-white/5 
                         transition-all duration-500 ease-out 
                         hover:bg-[#0f1b3d] hover:border-[#7ca9e0]/30 
                         hover:shadow-[0_20px_50px_rgba(124,169,224,0.15)] 
                         hover:-translate-y-2 overflow-hidden flex flex-col justify-between h-full"
            >
              {/* Rhombus Accent (Appears on Hover) */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#7ca9e0]/10 rotate-45 
                              transition-all duration-700 group-hover:bg-[#7ca9e0]/20 group-hover:scale-150" />

              <div className="relative z-10">
                <h3 className="text-lg md:text-xl font-semibold mb-3 text-white transition-colors group-hover:text-[#7ca9e0]">
                  {reason.title}
                </h3>
                <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-light group-hover:text-slate-200">
                  {reason.desc}
                </p>
              </div>
              
              {/* Subtle underline accent */}
              <div className="w-8 h-1 bg-[#7ca9e0]/20 mt-6 rounded-full group-hover:w-full transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* Minimalist "More on Us" Footer */}
        <div className="mt-20 text-center">
          <Link 
            href="/about" 
            className="inline-flex flex-col items-center gap-3 group"
          >
            <span className="text-[#7ca9e0]/60 font-semibold tracking-widest text-[10px] md:text-xs uppercase transition-colors group-hover:text-[#7ca9e0]">
              Learn more on us
            </span>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center 
                            group-hover:border-[#7ca9e0] group-hover:bg-[#7ca9e0]/10 transition-all duration-300">
              <span className="text-white group-hover:text-[#7ca9e0] text-sm">→</span>
            </div>
          </Link>
        </div>
      </Container>
    </section>
  );
}