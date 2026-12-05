"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface MachineSpec {
  code: string;
  name: string;
  summary: string;
  image: string;
  ctaLabel: string;
  href: string;
}

const machines: MachineSpec[] = [
  {
    code: "01",
    name: "CNC Milling Machine – JUARISTI",
    summary:
      "Accuracy: ±0.02 mm / 1000mm · Capacity: 12m x 2.5m x 1.25m · Spindle: ISO 50",
    image: "/juristic.jpeg",
    ctaLabel: "VIEW INFRASTRUCTURE",
    href: "#infrastructure",
  },
  {
    code: "02",
    name: "CNC Robotic Plasma cutting Machine",
    summary: "Accuracy: ±0.5 mm/100 · Capacity: 20mmx2500x 8000",
    image: "/steel.jpeg",
    ctaLabel: "EXPLORE CAPABILITIES",
    href: "#capabilities",
  },
  {
    code: "03",
    name: "Oxy-acetylene cutting Machine",
    summary: "Accuracy: ±0.5 mm / 1000mm · Capacity: 20mmx 2500x8000",
    image: "/purpose.jpeg",
    ctaLabel: "REQUEST A QUOTE",
    href: "#contact",
  },
];

export default function MachinerySection() {
  return (
    <section
      id="machinery"
      className="scroll-mt-20 border-b border-slate-200/80 bg-[#FBFBFD] py-24 text-[#1D1D1F] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-slate-200/80 pb-8"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#86868B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282]" />
            <span>Core Machinery</span>
          </span>

          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
            Engineered for{" "}
            <span className="text-[#6E6E73]">Heavy Precision.</span>
          </h2>
        </motion.div>

        {/* Compact 3-Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-5">
          {machines.map((machine, index) => (
            <motion.article
              key={machine.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between rounded-2xl bg-[#F5F5F7] p-6"
            >
              {/* 1. Number + 2. Title + 3. Concise Specs */}
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#86868B]">
                  {machine.code}
                </span>

                <h3 className="mt-2.5 text-xl font-semibold leading-snug tracking-[-0.02em] text-[#1D1D1F] sm:text-2xl">
                  {machine.name}
                </h3>

                <p className="mt-2.5 text-xs leading-relaxed text-[#6E6E73] sm:text-sm">
                  {machine.summary}
                </p>
              </div>

              {/* 4. Image + 5. Bottom Button */}
              <div className="mt-6">
                <div className="overflow-hidden rounded-xl bg-slate-200/70">
                  <img
                    src={machine.image}
                    alt={machine.name}
                    className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                <Link
                  href={machine.href}
                  className="mt-4 flex w-full items-center justify-center rounded-md bg-[#E9E9EE] px-4 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#1D1D1F] transition-colors duration-200 hover:bg-[#2D4282] hover:text-white"
                >
                  {machine.ctaLabel}
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}