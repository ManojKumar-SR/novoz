"use client";

import Image from "next/image";
import Link from "next/link";
import Container from "./container";
import { FaLinkedin, FaInstagram } from "react-icons/fa"; 

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/product", label: "Product" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/careers", label: "Careers" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0B1B4D] text-white border-t border-white/10 pt-16 pb-8">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          {/* Brand Column */}
          <div className="max-w-sm">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <Image
                src="/imges/logo_w.png"
                alt="Novoz Logo"
                width={60}
                height={30}
              />
              <span className="text-2xl font-bold tracking-tight">
                Novoz <span className="text-[#7ca9e0]">Infinity</span>
              </span>
            </Link>
            <p className="text-white/60 leading-relaxed font-medium">
              Building high-impact SaaS products and custom software solutions for startups, SMEs, and enterprises.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="flex flex-col gap-4">
            <h4 className="font-bold uppercase tracking-widest text-[#7ca9e0] text-sm">Company</h4>
            <nav className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className="text-white/70 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Location & Socials Column */}
          <div className="flex flex-col gap-6">
            <div>
              <h4 className="font-bold uppercase tracking-widest text-[#7ca9e0] text-sm mb-4">Locations</h4>
              <p className="text-white/80 font-semibold tracking-tight">
                Chennai | United Kingdom | Nagarkovil
              </p>
            </div>
            
            <div className="flex items-center gap-6">
              <a 
                href="https://www.linkedin.com/company/novoz-infinity/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl text-white/70 hover:text-[#7ca9e0] transition-all hover:scale-110"
              >
                <FaLinkedin />
              </a>
              <a 
                href="https://www.instagram.com/novozinfinity/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl text-white/70 hover:text-[#7ca9e0] transition-all hover:scale-110"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40 font-medium">
          <p>© 2026 Novoz Infinity. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}