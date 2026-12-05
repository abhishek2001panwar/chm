"use client";

import React from "react";
import { motion } from "framer-motion";

interface SpecializationItem {
  number: string;
  title: string;
  description: string;
  span: string;
  featured?: boolean;
}

const specializations: SpecializationItem[] = [
  {
    number: "01",
    title: "Fabrication of heavy machinery parts and assembly.",
    description:
      "End-to-end structural fabrication and heavy mechanical sub-assembly built to exact industrial drawing tolerances.",
    span: "lg:col-span-7",
    featured: true,
  },
  {
    number: "02",
    title:
      "Prototype development to batch production for meeting customer build schedules.",
    description:
      "Seamless transition from first-off engineering prototypes to repeatable batch production on schedule.",
    span: "lg:col-span-5",
  },
  {
    number: "03",
    title: "WPS for all welding operations.",
    description:
      "Documented Welding Procedure Specifications governing weld parameters and structural integrity.",
    span: "lg:col-span-4",
  },
  {
    number: "04",
    title: "Adequate no. of qualified welders.",
    description:
      "Skilled welding workforce operating across 23 MIG / TIG machines for consistent heavy weldment quality.",
    span: "lg:col-span-4",
  },
  {
    number: "05",
    title: "Most of the processes are in-house.",
    description:
      "CNC machining, robotic plasma cutting, shearing, bending, milling, turning, and welding under one roof.",
    span: "lg:col-span-4",
  },
  {
    number: "06",
    title: "We source material only from reputed & reliable suppliers.",
    description:
      "Controlled raw material procurement from vetted mills and trusted industrial suppliers.",
    span: "lg:col-span-6",
  },
  {
    number: "07",
    title: "Mobile crane facility.",
    description:
      "Dedicated on-site mobile crane and overhead handling support for heavy assemblies and loading.",
    span: "lg:col-span-6",
  },
];

export default function SpecializationAndExpertise() {
  return (
    <section
      id="specialization"
      className="border-b border-slate-200/70 bg-white py-24 text-[#1D1D1F] sm:py-32"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#86868B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282]" />
            <span>Specialization &amp; Expertise</span>
          </span>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            Engineered for Reliability.{" "}
            <span className="block text-[#6E6E73]">Built for Execution.</span>
          </h2>
        </motion.div>

        {/* Asymmetric Apple Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {specializations.map((item, index) => (
            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group flex flex-col justify-between rounded-2xl p-8 transition-all duration-300 sm:p-10 ${
                item.span
              } ${
                item.featured
                  ? "bg-[#1D1D1F] text-white shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
                  : "border border-slate-200/80 bg-[#F5F5F7] text-[#1D1D1F] hover:border-[#2D4282]/30 hover:bg-[#F0F6FF]/35"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-xs font-bold tracking-widest transition-colors duration-300 ${
                    item.featured
                      ? "text-white/55"
                      : "text-[#86868B] group-hover:text-[#2D4282]"
                  }`}
                >
                  {item.number}
                </span>

                <span
                  className={`h-2 w-2 rounded-full transition-all duration-300 group-hover:scale-125 ${
                    item.featured
                      ? "bg-[#2D4282] shadow-[0_0_8px_rgba(0,102,204,0.85)]"
                      : "bg-slate-300 group-hover:bg-[#2D4282]"
                  }`}
                />
              </div>

              <div className="mt-10 sm:mt-14">
                <h3
                  className={`text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-2xl ${
                    item.featured
                      ? "text-white lg:text-[1.75rem]"
                      : "text-[#1D1D1F]"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-3 text-sm leading-relaxed sm:text-base ${
                    item.featured ? "text-white/75" : "text-[#6E6E73]"
                  }`}
                >
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}