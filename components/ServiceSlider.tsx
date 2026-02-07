"use client";
import React, { useState, useRef } from "react";
import Link from "next/link";
import Container from "./container";

const services = [
  { 
    title: "Custom Software Development", 
    desc: "Tailored solutions built for your unique business needs.",
    image: "/imges/soft.jpg" 
  },
  { 
    title: "SaaS Product Development", 
    desc: "Scalable platforms like WAVOZ built for high-performance.",
    image: "/imges/saas_slide.jpg" 
  },
  { 
    title: "Web App Development", 
    desc: "Modern, responsive web systems using the latest tech stacks.",
    image: "/imges/webapp.jpg"
  },
  { 
    title: "Mobile App Development", 
    desc: "High-quality iOS and Android apps for seamless engagement.",
    image: "/imges/mobapp.jpg"
  },
  { 
    title: "CRM & ERP Development", 
    desc: "Streamline your internal operations and customer data.",
    image: "/imges/crm.jpg"
  },
  { 
    title: "Automation & AI Solutions", 
    desc: "Reduce manual work with intelligent software agents.",
    image: "/imges/auto.jpg"
  },
  { 
    title: "Cloud & DevOps", 
    desc: "Secure, scalable infrastructure for your digital products.",
    image: "/imges/cloud.jpg"
  },
  { 
    title: "Ongoing Maintenance", 
    desc: "Long-term support to keep your systems running smoothly.",
    image: "/imges/maint.jpg"
  },
];

export default function ServicesSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToCard = (index: number) => {
    if (scrollRef.current) {
      const cardWidth = scrollRef.current.offsetWidth * 0.85;
      scrollRef.current.scrollTo({ left: index * (cardWidth + 16), behavior: 'smooth' });
      setActiveIndex(index);
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const index = Math.round(scrollRef.current.scrollLeft / (scrollRef.current.offsetWidth * 0.85));
      setActiveIndex(index);
    }
  };

  return (
    <section className="py-20 bg-[#E0EAFF] overflow-hidden">
      <Container>
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16 px-4 md:px-0">
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter max-w-lg leading-none text-[#07153E]">
            Engineered Excellence for Modern Business
          </h2>
          <Link href="/services" className="group flex items-center gap-2 font-black text-[#07153E] hover:text-[#7ca9e0] transition-all text-lg uppercase tracking-widest">
            Explore All Services <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
          </Link>
        </div>

        {/* Desktop Slider */}
        <div className="hidden md:flex relative group overflow-hidden">
          <div className="flex gap-6 animate-marquee group-hover:[animation-play-state:paused]">
            {[...services, ...services].map((service, i) => (
              <ServiceCard key={i} service={service} />
            ))}
          </div>
        </div>

        {/* Mobile View */}
        <div className="md:hidden px-4">
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-10"
          >
            {services.map((service, i) => (
              <div key={i} className="min-w-[85%] snap-center">
                <ServiceCard service={service} />
              </div>
            ))}
          </div>
          
          <div className="flex gap-3 justify-center mt-2">
            {services.map((_, i) => (
              <button 
                key={i} 
                onClick={() => scrollToCard(i)}
                className={`h-2 transition-all duration-300 rounded-full ${activeIndex === i ? 'w-10 bg-[#07153E]' : 'w-4 bg-[#07153E]/20'}`}
              />
            ))}
          </div>
        </div>
      </Container>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee { 
          display: flex; 
          animation: marquee 40s linear infinite; 
          will-change: transform;
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
}

function ServiceCard({ service }: { service: any }) {
  return (
    <div 
      className="w-[320px] md:w-[350px] h-[500px] bg-white rounded-[32px] shadow-xl border border-white/20 overflow-hidden flex flex-col transition-all cursor-default relative service-card-hover"
    >
      <div className="h-[80%] relative overflow-hidden card-image-container">
        <img 
          src={service.image} // Dynamic source from the array
          className="w-full h-full object-cover transition-all duration-700 image-blur-target" 
          alt={service.title} 
        />
        
        {/* Isolated Hover Overlay */}
        <div className="absolute inset-0 bg-[#07153E]/80 flex items-center justify-center p-8 opacity-0 transition-opacity duration-500 desc-overlay-target">
          <p className="text-white text-lg font-medium text-center leading-relaxed">
            {service.desc}
          </p>
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
      </div>

      <div className="h-[20%] p-6 bg-white flex flex-col justify-center">
        <h3 className="font-extrabold text-xl leading-tight text-[#07153E]">{service.title}</h3>
      </div>

      <style jsx>{`
        .service-card-hover:hover .image-blur-target {
          transform: scale(1.1);
          filter: blur(8px);
        }
        .service-card-hover:hover .desc-overlay-target {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}