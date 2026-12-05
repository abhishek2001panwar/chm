"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface CapabilityItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
  href: string;
}

const capabilities: CapabilityItem[] = [
  {
    number: "01",
    title: "Fabrication",
    subtitle: "Heavy Structural & Weldment Assemblies",
    description:
      "Fabrication of heavy machinery parts and complete structural assemblies executed under qualified WPS welding standards.",
    image:
      "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1400&q=85",
    alt: "Industrial steel welding and heavy structural fabrication",
    href: "/capabilities#fabrication",
  },
  {
    number: "02",
    title: "Processing Steel Sheets, Plates And Structures",
    subtitle: "CNC Robotic Plasma, Oxy-Acetylene & Forming",
    description:
      "High-accuracy profile cutting, NC shearing, CNC bending, and rolling for heavy steel sheets, plates, and structural sections.",
    image:
      "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&w=1400&q=85",
    alt: "Automated metal cutting and steel plate processing",
    href: "/capabilities#plate-processing",
  },
  {
    number: "03",
    title: "Machining",
    subtitle: "Large-Envelope CNC Boring, Milling & Turning",
    description:
      "High-tolerance CNC machining, NC/conventional milling, turning, drilling, and tapping for critical industrial components.",
    image:
      "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad?auto=format&fit=crop&w=1400&q=85",
    alt: "Precision CNC milling and metal machining operations",
    href: "/capabilities#machining",
  },
  {
    number: "04",
    title: "Manufacture of Special Purpose Machines, Jigs & Fixtures",
    subtitle: "Custom Tooling & Engineered Production Systems",
    description:
      "End-to-end build of custom special-purpose machines, precision jigs, and heavy-duty production fixtures tailored to customer drawings.",
    image:
      "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=85",
    alt: "Custom industrial machinery, jigs, and precision engineering",
    href: "/capabilities#special-purpose-machines",
  },
];

export default function CoreCapabilities() {
  return (
    <section
      id="capabilities"
      className="border-b border-slate-200/70 bg-white py-28 text-[#1D1D1F] sm:py-36"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-8 border-b border-slate-200/70 pb-12 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#86868B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282]" />
              <span>Area of Expertise</span>
            </span>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
              Complete Manufacturing Capabilities{" "}
              <span className="block text-[#6E6E73]">Under One Roof.</span>
            </h2>
          </div>

          <Link
            href="/capabilities"
            className="group inline-flex w-fit items-center gap-2.5 rounded-full border border-slate-200/90 bg-[#FBFBFD] px-6 py-3 text-xs font-semibold tracking-[-0.01em] text-[#1D1D1F] transition-all duration-300 hover:border-slate-300 hover:bg-slate-950 hover:text-white"
          >
            <span>Explore All Capabilities</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </motion.div>

        {/* 2x2 Architectural Bento Grid for the 4 Areas of Expertise */}
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {capabilities.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.75,
                delay: (index % 2) * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-[28px] border border-slate-200/80 bg-[#FBFBFD] shadow-[0_4px_24px_rgba(0,0,0,0.02)] transition-all duration-500 hover:border-slate-300/90 hover:bg-white hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)]"
            >
              {/* Clean Unobstructed Image Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-8 sm:p-10">
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-slate-200/70 pb-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#86868B]">
                      {item.subtitle}
                    </span>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#86868B] transition-colors group-hover:text-[#1D1D1F]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F] sm:text-[1.65rem] sm:leading-[1.2]">
                    {item.title}
                  </h3>

                  <p className="mt-3.5 text-base leading-[1.65] text-[#6E6E73]">
                    {item.description}
                  </p>
                </div>

                {/* Minimal Apple-Style Action Link */}
                <div className="mt-8 pt-2">
                  <Link
                    href={item.href}
                    className="group/link inline-flex items-center gap-2 text-sm font-semibold tracking-[-0.01em] text-[#1D1D1F] transition-colors hover:text-amber-700"
                  >
                    <span>Learn More</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover/link:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}