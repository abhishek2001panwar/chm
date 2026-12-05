"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

const overviewPoints = [
  "Private Limited Company",
  "Over two decades of Heavy Engineering & Fabrication experience",
  "Focused on defense and road construction machinery",
  "Adequate infrastructure facilities in terms of plant & machinery, and work sheds.",
  "Successfully met the requirements of industry giants like Tata & L&T, specifically with regard to their defense requirements.",
];

const expertiseAreas = [
  {
    code: "01",
    title: "Fabrication",
  },
  {
    code: "02",
    title: "Processing Steel Sheets, Plates And Structures",
  },
  {
    code: "03",
    title: "Machining",
  },
  {
    code: "04",
    title: "Manufacture of Special Purpose Machines, Jigs & Fixtures",
  },
];

const infrastructureItems = [
  {
    label: "Manufacturing Area",
    value: "20,000 Sq Ft",
    isMetric: true,
  },
  {
    label: "Open Area",
    value: "10,000 Sq Ft",
    isMetric: true,
  },
  {
    label: "Technologies",
    value:
      "CNC Machining Fabrication, CNC robotic Plasma cutting, Welding and assembly",
    isMetric: false,
  },
  {
    label: "Location",
    value:
      "Plot No. 259, A&B, 1st Stage Sompura, Nidavanda village, Nelamangala Taluk, Bangalore - 572111",
    isMetric: false,
  },
];

const specializations = [
  "Fabrication of heavy machinery parts and assembly.",
  "Prototype development to batch production for meeting customer build schedules.",
  "WPS for all welding operations.",
  "Adequate no. of qualified welders.",
  "Most of the processes are in-house",
  "We source material only from reputed & reliable suppliers.",
  "Mobile crane facility.",
];

export default function OverviewSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.3,
  });

  // Subtle architectural scroll-speed drift matching the Hero
  const headerY = useTransform(smoothScroll, [0, 1], [18, -18]);
  const rightColumnY = useTransform(smoothScroll, [0, 1], [24, -24]);

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-slate-200 bg-[#F8F9FA] py-20 text-slate-900 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10">
        {/* Section Header Bar */}
        <motion.div
          style={{ y: headerY }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
              01 / Company Profile
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase tracking-[-0.03em] text-slate-900 sm:text-5xl lg:leading-[1.02]">
              Cimotec Overview
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <p className="border-l-2 border-slate-900 pl-3.5 text-sm font-semibold italic text-slate-800 sm:text-base">
              “If you can draw it, We can make it”
            </p>
            <a
              href="#machinery"
              className="group inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-slate-950 transition hover:border-slate-950 hover:bg-slate-950 hover:text-white"
            >
              <span>Machinery</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </motion.div>

        {/* Row 1: Cimotec Overview + Area of Expertise */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left 6 Cols: Cimotec Overview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs sm:p-10 lg:col-span-6"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                  Cimotec Overview
                </h3>
                <span className="spec-readout text-xs font-semibold text-slate-400">
                  EST. 20+ YEARS
                </span>
              </div>

              <ul className="mt-6 space-y-4">
                {overviewPoints.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3.5 text-base leading-relaxed text-slate-700"
                  >
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-5">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-900 transition hover:opacity-75"
              >
                <span>Request a Quote</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right 6 Cols: Area of expertise */}
          <motion.div
            style={{ y: rightColumnY }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs sm:p-10 lg:col-span-6"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                Area of expertise
              </h3>
              <span className="spec-readout text-xs font-semibold text-slate-400">
                04 CORE PILLARS
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {expertiseAreas.map((area) => (
                <div
                  key={area.code}
                  className="group flex min-h-[140px] flex-col justify-between rounded-2xl border border-slate-200/80 bg-[#F8F9FA] p-5 transition duration-200 hover:border-slate-900 hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <span className="spec-readout text-xs font-bold text-slate-500 group-hover:text-slate-900">
                      {area.code}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-xs text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-slate-900"
                    >
                      →
                    </span>
                  </div>
                  <p className="mt-4 text-base font-bold leading-snug text-slate-900">
                    {area.title}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Row 2: Infrastructure */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Infrastructure
            </h3>
            <span className="spec-readout text-xs font-semibold text-slate-500">
              BANGALORE - 572111
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
            {/* Manufacturing Area */}
            <div className="rounded-2xl border border-slate-200/80 bg-[#F8F9FA] p-6 lg:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {infrastructureItems[0].label}
              </p>
              <p className="spec-readout mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
                {infrastructureItems[0].value}
              </p>
            </div>

            {/* Open Area */}
            <div className="rounded-2xl border border-slate-200/80 bg-[#F8F9FA] p-6 lg:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {infrastructureItems[1].label}
              </p>
              <p className="spec-readout mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
                {infrastructureItems[1].value}
              </p>
            </div>

            {/* Technologies */}
            <div className="rounded-2xl border border-slate-200/80 bg-[#F8F9FA] p-6 lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {infrastructureItems[2].label}
              </p>
              <p className="mt-2 text-base font-bold leading-snug text-slate-900 sm:text-lg">
                {infrastructureItems[2].value}
              </p>
            </div>

            {/* Location */}
            <div className="rounded-2xl border border-slate-200/80 bg-[#F8F9FA] p-6 sm:col-span-2 lg:col-span-12">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                {infrastructureItems[3].label}
              </p>
              <p className="mt-2 text-base font-semibold text-slate-900 sm:text-lg">
                {infrastructureItems[3].value}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Row 3: Specialization & Expertise */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
              Specialization &amp; Expertise
            </h3>
            <span className="spec-readout text-xs font-semibold text-slate-400">
              WPS &amp; IN-HOUSE CAPABILITY
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {specializations.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-[#F8F9FA] p-5"
              >
                <span className="spec-readout mt-0.5 text-xs font-bold text-slate-900">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-medium leading-relaxed text-slate-800 sm:text-base">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}