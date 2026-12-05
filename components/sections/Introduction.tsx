"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";

interface StatItem {
  target: number;
  suffix?: string;
  label: string;
  sublabel: string;
}

const stats: StatItem[] = [
  {
    target: 20,
    suffix: "+",
    label: "Years of Experience",
    sublabel: "Heavy engineering & fabrication",
  },
  {
    target: 20000,
    label: "Sq. Ft. Manufacturing Area",
    sublabel: "Covered plant & machining bays",
  },
  {
    target: 10000,
    label: "Sq. Ft. Open Area",
    sublabel: "Heavy assembly & handling yard",
  },
  {
    target: 23,
    label: "Welding Machines",
    sublabel: "In-house MIG / TIG stations",
  },
];

function AnimatedStatValue({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    stiffness: 75,
    damping: 22,
    mass: 0.8,
  });

  useEffect(() => {
    if (inView) {
      motionValue.set(target);
    }
  }, [inView, motionValue, target]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      if (ref.current) {
        const rounded = Math.round(latest);
        ref.current.textContent = `${rounded.toLocaleString("en-US")}${suffix}`;
      }
    });
    return () => unsubscribe();
  }, [springValue, suffix]);

  return (
    <span ref={ref}>
      0{suffix}
    </span>
  );
}

export default function CompanyIntroduction() {
  return (
    <section
      id="about"
      className="border-b border-slate-200/70 bg-[#FBFBFD] py-28 text-[#1D1D1F] sm:py-36"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        {/* Top Editorial Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Column: Eyebrow & Sculptural Display Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#86868B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282]" />
              <span>About CIMOTEC</span>
            </span>

            <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
              Built on Experience.{" "}
              <span className="block text-[#6E6E73]">
                Driven by Engineering.
              </span>
            </h2>
          </motion.div>

          {/* Right Column: Clean Editorial Lead & Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.75,
              delay: 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="space-y-6 lg:col-span-7 lg:pl-8"
          >
            <p className="text-xl font-medium leading-[1.45] tracking-[-0.015em] text-[#1D1D1F] sm:text-2xl">
              Cimotec Hydro Machines Private Limited is a heavy engineering and
              fabrication company with over two decades of manufacturing
              experience.
            </p>

            <div className="space-y-4 text-base leading-[1.7] text-[#6E6E73] sm:text-[1.0625rem]">
              <p>
                With adequate infrastructure, advanced machinery and skilled
                manpower, we specialize in manufacturing heavy machinery
                components, precision-machined parts, structures and
                special-purpose equipment.
              </p>
              <p>
                We have successfully served industry leaders such as Tata,
                L&amp;T and other reputed organizations.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom 4-Column Precision Metric Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.8,
            delay: 0.15,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mt-20 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.03)] sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.65,
                delay: 0.18 + index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col justify-between bg-white p-8 transition-colors duration-300 hover:bg-[#F0F6FF]/40 sm:p-10"
            >
              <div>
                <p className="text-4xl font-semibold tabular-nums tracking-[-0.04em] text-[#1D1D1F] transition-colors duration-300 group-hover:text-[#2D4282] sm:text-5xl lg:text-[3.25rem]">
                  <AnimatedStatValue
                    target={stat.target}
                    suffix={stat.suffix}
                  />
                </p>

                <p className="mt-4 text-sm font-semibold tracking-[-0.01em] text-[#1D1D1F] sm:text-base">
                  {stat.label}
                </p>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-[#86868B]">
                {stat.sublabel}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}