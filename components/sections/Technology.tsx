"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface TechnologyItem {
  code: string;
  name: string;
  category: "In-house" | "Outsourced";
}

const technologies: TechnologyItem[] = [
  { code: "01", name: "CNC Machining", category: "In-house" },
  { code: "02", name: "Plasma cutting", category: "In-house" },
  { code: "03", name: "Oxy-acetylene cutting", category: "In-house" },
  { code: "04", name: "Shearing", category: "In-house" },
  { code: "05", name: "Milling", category: "In-house" },
  { code: "06", name: "Turning", category: "In-house" },
  { code: "07", name: "Press brake", category: "In-house" },
  { code: "08", name: "Welding", category: "In-house" },
  { code: "09", name: "Rolling", category: "Outsourced" },
  { code: "10", name: "Laser cutting", category: "Outsourced" },
  { code: "11", name: "Heat treatment", category: "Outsourced" },
  { code: "12", name: "Galvanizing", category: "Outsourced" },
];

const filterTabs = ["All", "In-house", "Outsourced"] as const;
type FilterTab = (typeof filterTabs)[number];

export default function TechnologyProcesses() {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const visibleItems =
    activeTab === "All"
      ? technologies
      : technologies.filter((item) => item.category === activeTab);

  return (
    <section
      id="technology"
      className="relative scroll-mt-20 overflow-hidden border-b border-[#141C3D] bg-gradient-to-b from-[#25326B] via-[#1F2A5A] to-[#172046] py-24 text-white sm:py-32"
    >
      {/* Subtle Corner Circles Matching Reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 z-0 h-72 w-72 rounded-full bg-white/[0.035] sm:h-96 sm:w-96"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 z-0 h-72 w-72 rounded-full bg-white/[0.03] sm:h-96 sm:w-96"
      />

      <div className="relative z-10 mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        {/* Header Row: Title + Minimal Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#A8B8E8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#7C96E6]" />
              <span>Technologies Used</span>
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
              Technologies Used.{" "}
              <span className="text-[#B7C5EE]">In-house &amp; Outsourced.</span>
            </h2>
          </div>

          {/* Open Underline Filter Tabs */}
          <div className="flex items-center gap-7 border-b border-white/15 pb-1">
            {filterTabs.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative pb-3 text-sm font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                    isSelected
                      ? "text-white"
                      : "text-[#B7C5EE]/75 hover:text-white"
                  }`}
                >
                  {tab}
                  {isSelected && (
                    <motion.span
                      layoutId="techEditorialUnderline"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#7C96E6]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Box-Free Two-Column Architectural Typographic Index */}
        <div className="mt-6 grid grid-cols-1 gap-x-16 lg:grid-cols-2">
          {visibleItems.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: index * 0.035,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex items-baseline justify-between gap-6 border-b border-white/12 py-5 transition-colors duration-300 hover:border-[#7C96E6]/60 sm:py-6"
            >
              <div className="flex items-baseline gap-5 sm:gap-7">
                <span className="font-mono text-xs font-semibold tabular-nums text-[#8FA5E0] transition-colors duration-300 group-hover:text-white">
                  {item.code}
                </span>

                <h3 className="text-xl font-semibold tracking-[-0.025em] text-white transition-transform duration-300 group-hover:translate-x-1.5 sm:text-2xl lg:text-[1.65rem]">
                  {item.name}
                </h3>
              </div>

              <span className="shrink-0 rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CBD6F5] ring-1 ring-white/15 transition-all duration-300 group-hover:bg-white group-hover:text-[#1F2A5A] group-hover:ring-white">
                {item.category}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}