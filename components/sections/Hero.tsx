"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

const headlineLines = [
  { text: "Engineering Strength.", muted: false },
  { text: "Manufacturing Precision.", muted: true },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Responsive, silky-smooth spring physics for scroll motion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  // Faster vertical travel & subtle optical push-in on the background image
  const imageY = useTransform(smoothProgress, [0, 1], ["-10%", "14%"]);
  const imageScale = useTransform(smoothProgress, [0, 1], [1.04, 1.15]);

  // Subtle counter-drift & fade on foreground copy as you scroll into the page
  const contentY = useTransform(smoothProgress, [0, 1], ["0%", "-10%"]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.75], [1, 0.2]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex h-screen w-full flex-col justify-end overflow-hidden bg-slate-950 text-white"
    >
      {/* Clipped Full-Screen Image Layer with Accelerated Scroll Velocity */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src="/img.jpeg"
          alt="CIMOTEC heavy engineering and fabrication facility"
          style={{ y: imageY, scale: imageScale }}
          initial={{ scale: 1.12, opacity: 0.85 }}
          animate={{ scale: 1.04, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -top-[12%] left-0 block h-[124%] w-full object-cover object-center will-change-transform"
        />

        {/* Reduced Overlay Opacity so Factory Photography Shines Through */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-slate-950/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950/50 via-transparent to-transparent"
        />
      </div>

      {/* Bottom Hero Typography & CTAs (8xl Alignment) */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[88rem] px-5 pb-12 sm:px-8 sm:pb-16 lg:px-10 lg:pb-20 will-change-transform"
      >
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          {/* Left: Badge + Word-by-Word Line Headline + Supporting Copy */}
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4"
            >
              <span className="inline-flex items-center gap-2.5 rounded-md border border-white/25 bg-slate-950/35 px-4 py-1.5 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282] shadow-[0_0_8px_rgba(0,102,204,0.9)]" />
                <span>20+ Years of Engineering Experience</span>
              </span>
            </motion.div>

            {/* Word-by-Word Masked Line Reveal on Page Load / Refresh */}
            <h1
              aria-label="Engineering Strength. Manufacturing Precision."
              className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.06]"
            >
              {headlineLines.map((line, lineIndex) => {
                const words = line.text.split(" ");
                const lineBaseDelay = 0.2 + lineIndex * 0.24;

                return (
                  <span
                    key={line.text}
                    className={`block ${
                      line.muted ? "text-white/95" : "text-white"
                    }`}
                  >
                    {words.map((word, wordIndex) => (
                      <span
                        key={`${word}-${wordIndex}`}
                        className="mr-[0.26em] inline-block overflow-hidden pb-[0.06em] align-bottom last:mr-0"
                      >
                        <motion.span
                          initial={{ y: "110%", opacity: 0 }}
                          animate={{ y: "0%", opacity: 1 }}
                          transition={{
                            duration: 0.72,
                            delay: lineBaseDelay + wordIndex * 0.11,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="inline-block will-change-transform"
                        >
                          {word}
                        </motion.span>
                      </span>
                    ))}
                  </span>
                );
              })}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-2xl text-base font-normal leading-relaxed text-white/90 sm:text-lg lg:text-[1.15rem]"
            >
              Over two decades of expertise in heavy engineering, precision
              machining and fabrication, delivering reliable manufacturing
              solutions for defence, infrastructure and industrial applications.
            </motion.p>

            {/* Primary Cobalt & Secondary Glass Buttons (rounded-md) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.74, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#capabilities"
                className="group inline-flex items-center gap-2.5 rounded-md bg-[#2D4282] px-7 py-3.5 text-sm font-semibold tracking-[-0.01em] text-white shadow-sm transition-all duration-300 hover:scale-[1.02] hover:bg-[#004C99] active:scale-[0.99]"
              >
                <span>Explore Our Capabilities</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-md border border-white/30 bg-slate-950/35 px-7 py-3.5 text-sm font-medium tracking-[-0.01em] text-white backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-white/70 hover:bg-slate-950/55 active:scale-[0.99]"
              >
                <span>Get In Touch</span>
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </motion.div>
          </div>

          {/* Right: Minimal Scroll Cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.85 }}
            className="hidden items-center gap-3 pb-1 text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 lg:flex"
          >
            <span>Scroll to explore</span>
            <span className="relative h-8 w-px overflow-hidden bg-white/30">
              <motion.span
                animate={{ y: ["-100%", "100%"] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.8,
                  ease: "easeInOut",
                }}
                className="absolute inset-x-0 top-0 h-1/2 bg-white"
              />
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}