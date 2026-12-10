"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const capabilityLinks = [
  { label: "Fabrication", href: "/capabilities#fabrication" },
  { label: "Plate & Sheet Processing", href: "/capabilities#plate-processing" },
  { label: "Precision Machining", href: "/capabilities#machining" },
  {
    label: "Special Purpose Machines",
    href: "/capabilities#special-purpose-machines",
  },
];

const companyLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Infrastructure", href: "#infrastructure" },
  { label: "Our Work", href: "#our-work" },
  { label: "Quality", href: "#quality" },
  { label: "Contact Us", href: "#contact" },
];

const TOP_TRACK_PATH =
  "M-60 220 H 260 Q 300 220 300 180 V 40 Q 300 0 340 0 H 1120 Q 1160 0 1160 40 V 140 Q 1160 180 1200 180 H 1500";

const BOTTOM_TRACK_PATH =
  "M-60 540 H 140 Q 180 540 180 580 V 840 Q 180 880 220 880 H 920 Q 960 880 960 840 V 660 Q 960 620 1000 620 H 1500";

export default function FinalCtaAndFooter() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  // High-damping spring for silky, unhurried motion with zero jitter
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 32,
    mass: 0.35,
  });

  // Subtle internal settle as the footer slides up over Contact
  const innerSettleY = useTransform(smoothScroll, [0, 1], [28, 0]);
  const shadowStrength = useTransform(
    smoothScroll,
    [0, 0.35],
    ["0px -8px 24px rgba(15, 23, 42, 0.04)", "0px -28px 70px rgba(15, 23, 42, 0.14)"]
  );

  // Smooth tracer path progression
  const topLineLength = useTransform(smoothScroll, [0.08, 0.78], [0, 1]);
  const bottomLineLength = useTransform(smoothScroll, [0.18, 0.88], [0, 1]);

  const topDotDistance = useTransform(smoothScroll, [0.08, 0.78], ["0%", "100%"]);
  const bottomDotDistance = useTransform(
    smoothScroll,
    [0.18, 0.88],
    ["0%", "100%"]
  );

  const lineworkOpacity = useTransform(smoothScroll, [0.04, 0.35], [0, 1]);
  const dotOpacity = useTransform(
    smoothScroll,
    [0.04, 0.25, 0.82, 0.99],
    [0, 1, 0.9, 0]
  );

  return (
    <motion.div
      ref={containerRef}
      id="footer"
      style={{ boxShadow: shadowStrength }}
      className="relative z-20 overflow-hidden rounded-t-[28px] border-t border-slate-200/90 bg-[#FBFBFD] text-[#1D1D1F] sm:rounded-t-[36px]"
    >
      {/* Top Subtle Handle Pill */}
      <div
        aria-hidden="true"
        className="mx-auto mt-3.5 h-1 w-12 rounded-full bg-slate-300/80"
      />

      {/* Animated Architectural Linework + LED Dot */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        fill="none"
        style={{ opacity: lineworkOpacity }}
        className="pointer-events-none absolute inset-0 h-full w-full will-change-opacity"
        preserveAspectRatio="none"
      >
        <defs>
          <filter
            id="tracerGlow"
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d={TOP_TRACK_PATH}
          stroke="#E2E8F0"
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />
        <path
          d={BOTTOM_TRACK_PATH}
          stroke="#E2E8F0"
          strokeOpacity="0.6"
          strokeWidth="1.5"
        />

        <motion.path
          d={TOP_TRACK_PATH}
          stroke="#94A3B8"
          strokeWidth="1.75"
          style={{ pathLength: topLineLength }}
        />

        <motion.path
          d={BOTTOM_TRACK_PATH}
          stroke="#94A3B8"
          strokeWidth="1.75"
          style={{ pathLength: bottomLineLength }}
        />

        <motion.circle
          r="4.5"
          fill="#1D1D1F"
          filter="url(#tracerGlow)"
          style={{
            offsetPath: `path("${TOP_TRACK_PATH}")`,
            offsetDistance: topDotDistance,
            opacity: dotOpacity,
          }}
        />

        <motion.circle
          r="4.5"
          fill="#2D4282"
          filter="url(#tracerGlow)"
          style={{
            offsetPath: `path("${BOTTOM_TRACK_PATH}")`,
            offsetDistance: bottomDotDistance,
            opacity: dotOpacity,
          }}
        />
      </motion.svg>

      {/* Smoothly Settling Content Layer */}
      <motion.div
        style={{ y: innerSettleY }}
        className="relative z-10 will-change-transform"
      >
        {/* Final CTA — Centered Editorial Statement */}
        <section className="border-b border-slate-200/80 py-20 sm:py-28">
          <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto flex max-w-4xl flex-col items-center text-center"
            >
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#86868B]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282]" />
                <span>Cimotec Hydro Machines Private Limited</span>
              </span>

              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.035em] text-[#1D1D1F] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.04]">
                If You Can Draw It,{" "}
                <span className="block text-[#6E6E73]">We Can Make It.</span>
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#6E6E73] sm:text-lg">
                Have a manufacturing requirement or precision engineering project?
                Connect with our team in Bangalore.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 rounded-md bg-[#2D4282] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:bg-[#23356B]"
                >
                  <span>Discuss Your Project</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>

                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2.5 rounded-md border border-slate-300/90 bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1D1D1F] transition-all duration-300 hover:scale-[1.02] hover:border-[#2D4282] hover:text-[#2D4282]"
                >
                  <span>Contact Us</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Footer — Left Brand & Certification Stack + Right Navigation & Contact Columns */}
        <footer className="pt-14 pb-10 text-[#1D1D1F] sm:pt-16">
          <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 gap-12 border-b border-slate-200/80 pb-14 lg:grid-cols-12">
              {/* Left Stack (5 cols) */}
              <div className="flex flex-col justify-between gap-10 lg:col-span-5">
                <div>
                  <a
                    href="#home"
                    className="inline-flex items-center gap-2.5 text-2xl font-bold tracking-[-0.04em] text-[#1D1D1F]"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#2D4282] font-mono text-xs font-bold text-white">
                      C
                    </span>
                    <span>CIMOTEC</span>
                  </a>

                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#6E6E73]">
                    Plot No. 259, A&amp;B, 1st Stage Sompura, Nidavanda village,
                    Nelamangala Taluk, Bangalore - 572111
                  </p>
                </div>

                <div className="border-t border-slate-200/70 pt-5">
                  <p className="text-sm font-semibold tracking-[-0.01em] text-[#1D1D1F]">
                    ISO 9001:2015 Certified
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#86868B]">
                    Certified by IQC, accredited to NABCB
                    <br />
                    20+ Years of Heavy Engineering &amp; Fabrication
                  </p>
                </div>
              </div>

              {/* Right Columns (7 cols) */}
              <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-7">
                <div>
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#86868B]">
                    Capabilities
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm font-medium text-[#1D1D1F]">
                    {capabilityLinks.map((item) => (
                      <li key={item.label}>
                        <Link
                          href={item.href}
                          className="transition-colors duration-200 hover:text-[#2D4282]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#86868B]">
                    Company
                  </h3>
                  <ul className="mt-5 space-y-3 text-sm font-medium text-[#1D1D1F]">
                    {companyLinks.map((item) => (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          className="transition-colors duration-200 hover:text-[#2D4282]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#86868B]">
                    Reach Us
                  </h3>
                  <p className="mt-5 text-sm font-semibold text-[#1D1D1F]">
                    Ready to build with precision?
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6E6E73]">
                    <a
                      href="mailto:info@cimotechydromachines.com"
                      className="transition-colors hover:text-[#2D4282]"
                    >
                      info@cimotechydromachines.com
                    </a>
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#6E6E73]">
                    <a
                      href="tel:+918000000000"
                      className="transition-colors hover:text-[#2D4282]"
                    >
                      +91 (080) 0000-0000
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#86868B] sm:flex-row">
              <p>
                ©2026 Cimotec Hydro Machines Private Limited. All rights
                reserved.
              </p>
              <p className="font-mono">Bangalore - 572111</p>
            </div>
          </div>
        </footer>
      </motion.div>
    </motion.div>
  );
}