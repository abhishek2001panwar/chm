"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

interface MachineItem {
  number: string;
  machine: string;
  qty: string;
}

const machinesAndEquipment: MachineItem[] = [
  { number: "01", machine: "CNC machining centre", qty: "01 Nos" },
  { number: "02", machine: "CNC robotic arm plasma cutting", qty: "01 Nos" },
  { number: "03", machine: "Oxyacetylene cutting machine", qty: "01 Nos" },
  { number: "04", machine: "NC shearing machine", qty: "01 Nos" },
  { number: "05", machine: "CNC bending machine", qty: "02 Nos" },
  { number: "06", machine: "NC milling machine", qty: "01 Nos" },
  { number: "07", machine: "Conventional milling machine", qty: "01 Nos" },
  { number: "08", machine: "Welding machines (MIG / TIG )", qty: "23 Nos" },
  { number: "09", machine: "Turning", qty: "01 Nos" },
  { number: "10", machine: "Drilling (Radial, Portable)", qty: "06 Nos" },
  { number: "11", machine: "Tapping machines", qty: "03 Nos" },
  { number: "12", machine: "Crane", qty: "01 Nos" },
  { number: "13", machine: "Mobile Crane", qty: "01 Nos" },
];

export default function ManufacturingInfrastructure() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 55%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  const leftHeadingX = useTransform(smoothProgress, [0, 0.45], ["-8%", "0%"]);
  const rightHeadingX = useTransform(smoothProgress, [0, 0.45], ["8%", "0%"]);
  const bgParallaxY = useTransform(smoothProgress, [0, 1], ["-4%", "4%"]);

  const totalSlots = 15;
  const fillerCount = totalSlots - machinesAndEquipment.length;

  return (
    <section
      id="infrastructure"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden border-b border-slate-200/80 bg-white py-20 text-[#1D1D1F] sm:py-24"
    >
      {/* Subtle Background Image + Light Wash for Clean Readability */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgParallaxY }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src="/gallery/5.jpeg"
          alt=""
          className="h-[112%] -mt-[4%] w-full object-cover object-center opacity-[0.1] grayscale contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/92 via-white/82 to-white/95" />
      </motion.div>

      {/* Top Bar & Converging Split Heading (8xl) */}
      <div className="relative z-10 mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between border-b border-slate-200/70 pb-6">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#86868B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282]" />
            <span>Manufacturing Infrastructure</span>
          </span>

          <Link
            href="/infrastructure"
            className="group inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1D1D1F] transition-colors duration-200 hover:text-[#2D4282]"
          >
            <span>Explore Infrastructure</span>
            <span
              aria-hidden="true"
              className="text-[#2D4282] transition-transform duration-300 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>

        {/* Converging Split Heading */}
        <div className="mt-10 mb-12 flex flex-col items-start justify-center gap-1 sm:flex-row sm:items-baseline sm:gap-4">
          <motion.h2
            style={{ x: leftHeadingX }}
            className="text-3xl font-semibold tracking-[-0.03em] text-[#86868B] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05] will-change-transform"
          >
            Machines &amp; Equipment
          </motion.h2>

          <motion.span
            style={{ x: rightHeadingX }}
            className="text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05] will-change-transform"
          >
            in-house
          </motion.span>
        </div>
      </div>

      {/* Centered, Compact 5-Column Hairline Matrix — Automatic One-by-One Reveal on View */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-2 border-l border-t border-slate-200/80 sm:grid-cols-3 lg:grid-cols-5">
          {machinesAndEquipment.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex h-24 flex-col justify-between border-b border-r border-slate-200/80 bg-white/85 p-3 backdrop-blur-[2px] transition-colors duration-200 hover:bg-[#F0F6FF]/80 sm:h-28 sm:p-3.5"
            >
              {/* Top Row: Index + Quantity */}
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-medium text-[#86868B] transition-colors group-hover:text-[#2D4282]">
                  {item.number}
                </span>
                <span className="font-mono text-[10px] font-bold tabular-nums text-[#1D1D1F] transition-colors group-hover:text-[#2D4282]">
                  {item.qty}
                </span>
              </div>

              {/* Bottom: Compact Machine Name */}
              <p className="text-[11px] font-semibold leading-snug tracking-[-0.01em] text-[#1D1D1F] sm:text-xs">
                {item.machine}
              </p>

              {/* Subtle Crosshair Intersection Tick */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-[5px] -right-[4px] z-10 select-none text-[9px] leading-none text-slate-300"
              >
                +
              </span>
            </motion.div>
          ))}

          {/* Empty Filler Cells to Complete the 5x3 Centered Matrix */}
          {Array.from({ length: fillerCount }).map((_, idx) => (
            <div
              key={`empty-${idx}`}
              className="hidden h-24 border-b border-r border-slate-200/80 bg-[#FBFBFD]/65 sm:h-28 lg:block"
            />
          ))}
        </div>
      </div>
    </section>
  );
}