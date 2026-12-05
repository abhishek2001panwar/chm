"use client";

import React from "react";
import { motion } from "framer-motion";

const environmentalInitiatives = [
  {
    code: "01",
    title: "Carbon footprint reduction planning for the next five years.",
  },
  {
    code: "02",
    title: "Carbon impact assessment and studies.",
  },
  {
    code: "03",
    title: "Energy consumption accounting.",
  },
  {
    code: "04",
    title: "ISO 14001 Environmental Management System implementation plans.",
  },
];

const futureRoadmap = [
  {
    code: "01",
    title: "Smart Factory and Industry 4.0",
    detail:
      "Upgrading manufacturing workflows and shop-floor visibility in alignment with Industry 4.0 principles.",
  },
  {
    code: "02",
    title: "ISO 56001 Innovation Management System",
    detail:
      "Planned adoption of structured innovation management frameworks across engineering and production.",
  },
  {
    code: "03",
    title: "Sector Expansion",
    detail:
      "Expansion into locomotive, automotive, power and energy sectors.",
  },
];

export default function SustainabilityAndVision() {
  return (
    <section
      id="sustainability"
      className="border-b border-slate-200/80 bg-[#FBFBFD] py-24 text-[#1D1D1F] sm:py-32"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        {/* Main Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-slate-200/80 pb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#86868B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282]" />
            <span>Sustainability &amp; Future Vision</span>
          </span>

          <h2 className="mt-4 max-w-4xl text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            Building a More Sustainable{" "}
            <span className="block text-[#6E6E73]">
              Manufacturing Future.
            </span>
          </h2>
        </motion.div>

        {/* Chapter 01: Environmental Initiatives (Open Editorial Row Band) */}
        <div className="grid grid-cols-1 gap-8 border-b border-slate-200/80 py-14 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#86868B]">
              Planned Roadmap
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-3xl">
              Environmental Initiatives
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#6E6E73]">
              Note: Above initiatives represent active 5-year sustainability
              planning and upcoming EMS certification goals.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-8">
            {environmentalInitiatives.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group border-t border-slate-200/90 pt-5 transition-colors duration-300 hover:border-[#2D4282]/40"
              >
                <span className="font-mono text-xs font-semibold text-[#2D4282]">
                  {item.code}
                </span>
                <p className="mt-2.5 text-lg font-semibold leading-snug tracking-[-0.015em] text-[#1D1D1F]">
                  {item.title}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Chapter 02: Future Roadmap & Investments (Open 3-Column Spec Band) */}
        <div className="grid grid-cols-1 gap-8 pt-14 lg:grid-cols-12 lg:gap-12 lg:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#86868B]">
              Strategic Growth
            </span>
            <h3 className="mt-2 text-2xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-3xl">
              Future Roadmap &amp; Investments
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#6E6E73]">
              Planned technology upgrades and target industry expansion
              initiatives.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-3 lg:col-span-8">
            {futureRoadmap.map((step, idx) => (
              <motion.div
                key={step.code}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group border-t border-slate-200/90 pt-5 transition-colors duration-300 hover:border-[#2D4282]/40"
              >
                <span className="font-mono text-xs font-semibold text-[#2D4282]">
                  {step.code}
                </span>
                <h4 className="mt-2.5 text-lg font-semibold leading-snug tracking-[-0.015em] text-[#1D1D1F]">
                  {step.title}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6E6E73]">
                  {step.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}