"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";

interface ExperienceEntry {
  code: string;
  client: string;
  deliverable: string;
}

const experienceList: ExperienceEntry[] = [
  {
    code: "01",
    client: "ABB",
    deliverable: "Traction transformer tanks for train",
  },
  {
    code: "02",
    client: "TATAPOWER",
    deliverable: "Weapon pointing system for defense",
  },
  {
    code: "03",
    client: "TATA",
    deliverable: "Cradles, Chassis",
  },
  {
    code: "04",
    client: "BEML",
    deliverable: "Infrastructure and defense",
  },
  {
    code: "05",
    client: "VOLVO",
    deliverable: "Road machineries",
  },
  {
    code: "06",
    client: "AJAX",
    deliverable: "Boom Machining",
  },
  {
    code: "07",
    client: "JBTC",
    deliverable: "Ground support equipment in airports",
  },
  {
    code: "08",
    client: "LM GLASSFIBER",
    deliverable: "Flanges/brackets for carrying wind mill blades",
  },
  {
    code: "09",
    client: "BIESSE",
    deliverable: "Machining frames for wood working industries",
  },
  {
    code: "10",
    client: "KIRLOSKAR",
    deliverable: "Conveyor",
  },
  {
    code: "11",
    client: "LNV",
    deliverable: "Cement processing machine frames",
  },
  {
    code: "12",
    client: "SANDVIK",
    deliverable: "Microscope, drilling machine, Lyon frame",
  },
  {
    code: "13",
    client: "SCHENCK PROCESS",
    deliverable: "Feeder Body, Cross Beams",
  },
];

export default function FeaturedProjectsAndExperience() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 65%", "end 45%"],
  });

  // Smoothly steps through and opens each rounded gray row as you scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const total = experienceList.length;
    const nextIndex = Math.min(
      total - 1,
      Math.max(0, Math.floor(latest * total))
    );
    setActiveIndex(nextIndex);
  });

  return (
    <section
      id="our-work"
      ref={sectionRef}
      className="border-b border-slate-200/80 bg-white py-24 text-[#1D1D1F] sm:py-32"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        {/* Clean Minimal Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="pb-12"
        >
          <h2 className="text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            Our Manufacturing Experience.
          </h2>
        </motion.div>

        {/* Rounded Gray Rows — Smoothly Opening on Scroll */}
        <div className="space-y-3">
          {experienceList.map((item, index) => {
            const isOpen = index === activeIndex;

            return (
              <div
                key={item.code}
                onClick={() => setActiveIndex(index)}
                className={`cursor-pointer rounded-[22px] px-6 py-4 transition-all duration-300 sm:px-8 sm:py-5 ${
                  isOpen
                    ? "bg-[#EBEBEF] shadow-[0_8px_24px_rgba(0,0,0,0.035)]"
                    : "bg-[#F5F5F7] hover:bg-[#EFEFF2]"
                }`}
              >
                <div className="flex items-center justify-between gap-6">
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums transition-colors duration-300 ${
                        isOpen ? "text-[#1D1D1F]" : "text-[#86868B]"
                      }`}
                    >
                      {item.code}
                    </span>

                    <h3
                      className={`text-xl capitalize font-semibold tracking-[-0.025em] transition-colors duration-300 sm:text-2xl lg:text-[1.75rem] ${
                        isOpen ? "text-[#1D1D1F]" : "text-[#1D1D1F]/75"
                      }`}
                    >
                      {item.client}
                    </h3>
                  </div>

                  {/* Minimal Plus / Active Indicator */}
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold transition-all duration-300 ${
                      isOpen
                        ? "bg-[#1D1D1F] text-white"
                        : "bg-white/80 text-[#86868B]"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </div>

                {/* Smooth Scroll-Driven Open Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.35,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 pl-9 text-base font-medium tracking-[-0.01em] text-[#6E6E73] sm:pl-12 sm:text-lg lg:text-xl">
                        {item.deliverable}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}