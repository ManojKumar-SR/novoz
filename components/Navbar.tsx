"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/product", label: "Product" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/careers", label: "Careers" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-100 w-full bg-[#0B1B4D]/95 backdrop-blur-md border-b border-white/10">
      <div className="w-full px-6 md:px-10">
        <div className="flex h-16 items-center justify-between">
          {/* LEFT GROUP */}
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="flex items-center gap-3 shrink-0"
              onClick={() => setOpen(false)}
            >
              <div className="group flex pt-1.5 items-center justify-center">
                <Image
                  className="transition-transform duration-700 ease-out group-hover:rotate-[360deg]"
                  src="/imges/logo_w.png"
                  alt="Novoz Logo"
                  width={80}
                  height={40}
                  priority
                />
              </div>

              <div className="leading-none">
                <div className="text-xl md:text-2xl font-bold tracking-tight text-white">
                  Novoz <span className="text-[#7ca9e0]">Infinity</span>
                </div>
              </div>
            </Link>

            {/* Desktop Links (show from lg and above) */}
            <nav className="hidden lg:flex items-center mt-1  ml-15 gap-8 text-white/80 font-semibold">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="
                    relative py-2 transition-colors duration-200 hover:text-white
                    after:absolute after:left-1/2 after:bottom-0 after:h-0.5 after:w-full
                    after:-translate-x-1/2 after:scale-x-0 after:bg-[#7ca9e0] after:content-['']
                    after:transition-transform after:duration-300 after:ease-out
                    hover:after:scale-x-100
                  "
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* RIGHT GROUP */}
          <div className="flex items-center gap-4">
            {/* Desktop Contact button (show from lg and above) */}
            <div className="hidden lg:block">
              <Link
                href="/contact"
                className="
                  inline-flex h-10 items-center justify-center rounded-full px-6
                  text-sm font-bold text-white
                  bg-white/10 border border-white/20
                  transition-all duration-200
                  hover:bg-white hover:text-[#0B1B4D]
                  active:scale-95
                "
              >
                Get in Touch
              </Link>
            </div>

            {/* Mobile Hamburger (show below lg) */}
            <button
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg text-white/90 hover:bg-white/10 transition-colors"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <div className="flex flex-col gap-1.5">
                <span
                  className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                    open ? "rotate-45 translate-y-2" : ""
                  }`}
                />
                <span
                  className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                    open ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`h-0.5 w-6 bg-white transition-all duration-300 ${
                    open ? "-rotate-45 -translate-y-2" : ""
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu (only below lg) */}
      {open && (
        <div className="lg:hidden border-t border-white/10 bg-[#0B1B4D] shadow-2xl">
          <div className="w-full px-6 py-10">
            <nav className="flex flex-col items-center gap-8 text-xl font-bold text-white/90">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="
                    relative py-2 transition-colors hover:text-[#7ca9e0]
                    after:absolute after:left-1/2 after:bottom-0 after:h-0.5 after:w-full
                    after:-translate-x-1/2 after:scale-x-0 after:bg-[#7ca9e0] after:content-['']
                    after:transition-transform after:duration-300 after:ease-out
                    hover:after:scale-x-100
                  "
                >
                  {l.label}
                </Link>
              ))}

              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="w-full text-center py-4 rounded-full bg-[#7ca9e0] text-[#0B1B4D] font-black"
              >
                Contact Us
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
