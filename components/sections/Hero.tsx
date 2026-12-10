"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

interface HeadlinePart {
  text: string;
  muted?: boolean;
  telemetry: {
    tag: string;
    lines: string[];
  };
}

const headlineParts: HeadlinePart[] = [
  {
    text: "Engineering Strength.",
    muted: false,
    telemetry: {
      tag: "FAB // HEAVY STRUCTURAL",
      lines: [
        "WPS-09 · MIG / TIG (23 STATIONS)",
        "CAPACITY · 20MM × 2500 × 8000MM",
        "STANDARDS · ISO 9001:2015 CERTIFIED",
      ],
    },
  },
  {
    text: "Manufacturing Precision.",
    muted: true,
    telemetry: {
      tag: "CNC // JUARISTI ISO-50",
      lines: [
        "ENVELOPE · 12M × 2.5M × 1.25M",
        "TOLERANCE · ±0.02MM / 1000MM",
        "INSPECTION · CALIBRATED METROLOGY",
      ],
    },
  },
];

const descriptionText =
  "Over two decades of heavy engineering, precision machining and fabrication for defence, infrastructure and industrial builds.";

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // High-response spring for instant, snappy scroll tracking
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 28,
    mass: 0.12,
  });

  // Amplified vertical parallax & optical zoom speed during scroll
  const imageY = useTransform(smoothProgress, [0, 1], ["-16%", "28%"]);
  const scrollScale = useTransform(smoothProgress, [0, 1], [1, 1.24]);

  // Faster upward exit & fade on foreground content
  const contentY = useTransform(smoothProgress, [0, 1], ["0%", "-24%"]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.55], [1, 0]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#FBFBFD] text-white"
    >
      {/* Initial Light-Mode Brand Loader Overlay (Fades Out as Aperture Opens) */}
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="site-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FBFBFD] text-[#1D1D1F]"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#2D4282]">
              CIMOTEC
            </span>
            <div className="mt-4 h-[2px] w-44 overflow-hidden rounded-full bg-slate-200">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-[#2D4282]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Image Expanding Smoothly From Zero Center Position to Full Screen */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#FBFBFD]">
        <motion.div
          initial={{
            clipPath: "inset(48% 48% 48% 48% round 16px)",
            opacity: 0.4,
          }}
          animate={
            isLoaded
              ? {
                  clipPath: "inset(0% 0% 0% 0% round 0px)",
                  opacity: 1,
                }
              : {
                  clipPath: "inset(48% 48% 48% 48% round 16px)",
                  opacity: 0.4,
                }
          }
          transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full will-change-[clip-path,opacity]"
        >
          <motion.div
            style={{ y: imageY, scale: scrollScale }}
            className="h-full w-full will-change-transform"
          >
            <motion.img
              src="/img.jpeg"
              alt="CIMOTEC heavy engineering and fabrication facility"
              initial={{ scale: 1.35 }}
              animate={isLoaded ? { scale: 1.04 } : { scale: 1.35 }}
              transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
              className="absolute -top-[18%] left-0 block h-[136%] w-full object-cover object-center will-change-transform"
            />
          </motion.div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/20 to-slate-950/75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-slate-950/55 via-transparent to-slate-950/45"
          />
        </motion.div>
      </div>

      {/* Top Spacer for Fixed Navbar */}
      <div className="relative z-10 pt-24" />

      {/* Desktop-Only Mid-Screen Right-Aligned Paragraph (No Box Behind It) */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 my-auto hidden w-full will-change-transform lg:block"
      >
        <div className="mx-auto flex w-full max-w-[88rem] justify-end px-5 sm:px-8 lg:px-10">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.75, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-sm text-right text-[15px] leading-relaxed text-white/95"
          >
            {descriptionText}
          </motion.p>
        </div>
      </motion.div>

      {/* Bottom Hero Row: Large Left Headline (+ Mobile Paragraph Below) + 2 Buttons on the Right */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[88rem] px-5 pb-10 sm:px-8 sm:pb-14 lg:px-10 lg:pb-16 will-change-transform"
      >
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          {/* Bottom-Left Display Headline with Hover Telemetry & Expanding-Disappearing Loader Line */}
          <div className="max-w-4xl">
            <h1
              aria-label="Engineering Strength. Manufacturing Precision."
              className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.06]"
            >
              {headlineParts.map((part, lineIndex) => {
                const words = part.text.split(" ");
                const lineBaseDelay = 0.45 + lineIndex * 0.2;
                const isHovered = hoveredPart === part.text;

                return (
                  <span
                    key={part.text}
                    onMouseEnter={() => setHoveredPart(part.text)}
                    onMouseLeave={() => setHoveredPart(null)}
                    className={`relative block w-fit cursor-default transition-opacity duration-300 ${
                      hoveredPart && !isHovered ? "opacity-55" : "opacity-100"
                    } ${part.muted ? "text-white/95" : "text-white"}`}
                  >
                    {/* Hover-Only Engineering Readout Card */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.span
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{
                            duration: 0.22,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          aria-hidden="true"
                          className="pointer-events-none hidden lg:flex flex-col gap-1 rounded-md border border-[#8FA6E8]/50 bg-[#172347]/92 px-3.5 py-2.5 font-mono text-[11px] leading-snug tracking-normal text-white shadow-[0_14px_34px_rgba(0,0,0,0.45)] backdrop-blur-md lg:absolute lg:top-1/2 lg:left-[calc(100%+1.25rem)] lg:-translate-y-1/2"
                        >
                          <span className="flex items-center gap-2 border-b border-white/15 pb-1 text-[10px] font-bold tracking-[0.16em] text-[#9BB0F0]">
                            <motion.span
                              animate={{ opacity: [0.45, 1, 0.45] }}
                              transition={{
                                repeat: Infinity,
                                duration: 1.6,
                                ease: "easeInOut",
                              }}
                              className="h-1.5 w-1.5 rounded-full bg-[#8FA6E8]"
                            />
                            <span>{part.telemetry.tag}</span>
                          </span>

                          {part.telemetry.lines.map((line, idx) => (
                            <motion.span
                              key={line}
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.2,
                                delay: idx * 0.05,
                                ease: "easeOut",
                              }}
                              className="flex items-center gap-2.5 whitespace-nowrap text-white/90"
                            >
                              <span className="select-none text-[10px] text-white/40">
                                0{idx + 1}
                              </span>
                              <span>{line}</span>
                            </motion.span>
                          ))}
                        </motion.span>
                      )}
                    </AnimatePresence>

                    {/* Word-by-Word Masked Entrance */}
                    <span className="inline-flex flex-wrap">
                      {words.map((word, wordIndex) => (
                        <span
                          key={`${word}-${wordIndex}`}
                          className="mr-[0.24em] inline-block overflow-hidden pb-[0.06em] align-bottom last:mr-0"
                        >
                          <motion.span
                            initial={{ y: "110%", opacity: 0 }}
                            animate={
                              isLoaded
                                ? { y: "0%", opacity: 1 }
                                : { y: "110%", opacity: 0 }
                            }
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

                    {/* Loader Line That Expands and Disappears on Hover */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.span
                          key={`loader-${part.text}`}
                          aria-hidden="true"
                          initial={{ scaleX: 0, opacity: 0.9 }}
                          animate={{ scaleX: 1, opacity: [0.95, 0.95, 0] }}
                          exit={{ opacity: 0 }}
                          transition={{
                            scaleX: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                            opacity: {
                              duration: 0.95,
                              times: [0, 0.65, 1],
                              ease: "easeOut",
                            },
                          }}
                          className="mt-1.5 block h-[2px] w-full origin-center bg-gradient-to-r from-[#8FA6E8]/40 via-white to-[#8FA6E8]/40"
                        />
                      )}
                    </AnimatePresence>
                  </span>
                );
              })}
            </h1>

            {/* Mobile/Tablet Paragraph Directly Below Heading */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.75, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-md text-left text-sm leading-relaxed text-white/95 sm:text-[15px] lg:hidden"
            >
              {descriptionText}
            </motion.p>
          </div>

          {/* 2 Buttons on the Right (rounded-md) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.7, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 self-start lg:self-end"
          >
            <a
              href="#capabilities"
              className="group inline-flex items-center gap-2.5 rounded-md bg-[#2D4282] px-6 py-3 text-xs font-semibold tracking-[-0.01em] text-white shadow-sm transition-all duration-200 hover:bg-[#23356B] active:scale-[0.99]"
            >
              <span>Explore Our Capabilities</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2.5 rounded-md border border-white/30 bg-slate-950/35 px-6 py-3 text-xs font-medium tracking-[-0.01em] text-white backdrop-blur-md transition-all duration-200 hover:border-white/70 hover:bg-slate-950/55 active:scale-[0.99]"
            >
              <span>Get In Touch</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}