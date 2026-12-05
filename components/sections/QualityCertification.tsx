"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface RegistrationItem {
  code: string;
  title: string;
  authority: string;
}

const statutoryRegistrations: RegistrationItem[] = [
  {
    code: "MCA",
    title: "Ministry of Corporate Affairs registration",
    authority: "Corporate Incorporation",
  },
  {
    code: "MSME",
    title: "MSME registration",
    authority: "Ministry of Micro, Small & Medium Enterprises",
  },
  {
    code: "GST",
    title: "GST registration",
    authority: "Goods & Services Tax Act 2017",
  },
  {
    code: "IEC",
    title: "Import Export Code",
    authority: "Ministry of Commerce & Industry",
  },
  {
    code: "FACTORIES ACT",
    title: "Factory Act compliance",
    authority: "Registered Manufacturing Facility",
  },
  {
    code: "POLLUTION CONTROL",
    title: "Pollution Control Consents",
    authority: "Air (1981) & Water (1974) Acts",
  },
  {
    code: "EPF & ESIC",
    title: "EPF & ESIC registrations",
    authority: "Employee Welfare & Statutory Compliance",
  },
];

export default function QualityCertifications() {
  return (
    <section
      id="quality"
      className="border-b border-slate-200/80 bg-white py-24 text-[#1D1D1F] sm:py-32"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#86868B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282]" />
              <span>Quality &amp; Certifications</span>
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
              Quality Is Built Into{" "}
              <span className="text-[#6E6E73]">Every Process.</span>
            </h2>
          </div>

          <Link
            href="/quality"
            className="group inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#1D1D1F] transition-colors duration-200 hover:text-[#2D4282]"
          >
            <span>Quality &amp; Compliance Details</span>
            <span
              aria-hidden="true"
              className="text-[#2D4282] transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </motion.div>

        {/* Asymmetric Editorial Split: Clean Light ISO Anchor Panel (Left) + Box-Free Statutory Index (Right) */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left 5 Columns: Crisp Light-Mode ISO 9001:2015 Anchor Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#FBFBFD] p-8 text-[#1D1D1F] shadow-[0_8px_30px_rgba(0,0,0,0.03)] sm:p-11 lg:sticky lg:top-28 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-5">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2D4282]">
                  ISO 9001:2015
                </span>
                <span className="rounded-md border border-[#2D4282]/20 bg-[#F0F6FF] px-3 py-1 text-[11px] font-semibold text-[#2D4282]">
                  IQC / NABCB
                </span>
              </div>

              <h3 className="mt-8 text-2xl font-semibold leading-snug tracking-[-0.025em] text-[#1D1D1F] sm:text-[1.85rem]">
                ISO 9001:2015 Certification by IQC, accredited to NABCB
              </h3>

              <p className="mt-3 text-sm font-medium text-[#6E6E73] sm:text-base">
                Quality Management System
              </p>
            </div>

            <div className="mt-10 border-t border-slate-200/80 pt-5">
              <p className="text-xs leading-relaxed text-[#6E6E73]">
                Verified quality processes across heavy fabrication, precision
                machining, and special-purpose assemblies in Bangalore-572111.
              </p>
            </div>
          </motion.div>

          {/* Right 7 Columns: Clean, Box-Free Statutory Compliance Ledger */}
          <div className="divide-y divide-slate-200/80 border-t border-slate-200/80 lg:col-span-7">
            {statutoryRegistrations.map((item, index) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex flex-col justify-between gap-2 py-5 transition-colors duration-300 sm:flex-row sm:items-center sm:gap-6 sm:py-6"
              >
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.02em] text-[#1D1D1F] transition-transform duration-300 group-hover:translate-x-1 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#6E6E73] sm:text-sm">
                    {item.authority}
                  </p>
                </div>

                <span className="w-fit shrink-0 rounded-md border border-slate-200/90 bg-[#F5F5F7] px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-[#1D1D1F] transition-colors duration-300 group-hover:border-[#2D4282] group-hover:bg-[#2D4282] group-hover:text-white">
                  {item.code}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}