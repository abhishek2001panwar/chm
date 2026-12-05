"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
//   { label: "Capabilities", href: "#capabilities" },
  { label: "Infrastructure", href: "#infrastructure" },
  { label: "Our Work", href: "#our-work" },
  { label: "Quality", href: "#quality" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroThreshold = window.innerHeight * 0.85;
      if (window.scrollY > heroThreshold) {
        setIsVisible(false);
        setMobileMenuOpen(false);
      } else {
        setIsVisible(true);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{
        opacity: isVisible ? 1 : 0,
        y: isVisible ? 0 : -24,
        pointerEvents: isVisible ? "auto" : "none",
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 z-50 w-full bg-transparent text-white"
    >
      <div className="mx-auto flex h-24 max-w-8xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-10">
        {/* Left: CIMOTEC Brand Mark */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-3 text-white"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-white text-base font-black tracking-tighter transition-colors duration-200 group-hover:border-[#2D4282]">
            C
            <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-1 rotate-[-38deg] bg-[#2D4282] transition-transform duration-200 group-hover:scale-110" />
          </span>
          <span className="text-base font-black uppercase tracking-[0.18em] sm:text-lg">
            CIMOTEC
          </span>
        </a>

        {/* Center: Larger Bold Navigation Boxes */}
        <nav className="hidden items-center gap-2 xl:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg border border-white/25 bg-slate-950/35 px-4 py-2 text-xs font-bold tracking-[-0.01em] text-white/95 backdrop-blur-md transition-all duration-200 hover:border-[#2D4282] hover:bg-[#2D4282] hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Corner: Background-Free CTA + Mobile Menu Trigger */}
        <div className="flex items-center justify-end gap-3">
          <a
            href="#contact"
            className="group hidden items-center gap-2 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:text-[#4DA3FF] sm:inline-flex"
          >
            <span>Request a Quote</span>
            <span
              aria-hidden="true"
              className="text-sm text-[#4DA3FF] transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </a>

          <button
            type="button"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/25 bg-slate-950/40 text-white backdrop-blur-md transition-colors duration-200 hover:border-[#2D4282] hover:bg-[#2D4282] xl:hidden"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && isVisible && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto max-w-8xl px-5 sm:px-8 xl:hidden"
          >
            <div className="rounded-2xl border border-white/20 bg-slate-950/90 p-5 backdrop-blur-xl">
              <nav className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {navItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-xs font-bold tracking-[-0.01em] text-white/95 transition-colors duration-200 hover:border-[#2D4282] hover:bg-[#2D4282]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 flex w-full items-center justify-center gap-2 py-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[#4DA3FF] transition hover:text-white"
              >
                <span>Request a Quote</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}