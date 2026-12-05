"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
} from "framer-motion";

interface GalleryItem {
  id: number;
  src: string;
  alt: string;
}

// Delete or comment out any image entry below to remove it from the gallery
const galleryItems: GalleryItem[] = [
//   {
//     id: 1,
//     src: "/gallery/1.jpeg",
//     alt: "Cimotec Hydro Machines gallery 01",
//   },
{
    id: 5,
    src: "/gallery/5.jpeg",
    alt: "Cimotec Hydro Machines gallery 05",
  },
  {
    id: 2,
    src: "/gallery/2.jpeg",
    alt: "Cimotec Hydro Machines gallery 02",
  },
  {
    id: 3,
    src: "/gallery/3.jpeg",
    alt: "Cimotec Hydro Machines gallery 03",
  },
  {
    id: 4,
    src: "/gallery/4.jpeg",
    alt: "Cimotec Hydro Machines gallery 04",
  },
  
  {
    id: 6,
    src: "/gallery/6.jpeg",
    alt: "Cimotec Hydro Machines gallery 06",
  },
  {
    id: 7,
    src: "/gallery/7.jpeg",
    alt: "Cimotec Hydro Machines gallery 07",
  },
  {
    id: 8,
    src: "/gallery/8.jpeg",
    alt: "Cimotec Hydro Machines gallery 08",
  },
  {
    id: 9,
    src: "/gallery/9.jpeg",
    alt: "Cimotec Hydro Machines gallery 09",
  },
  {
    id: 10,
    src: "/gallery/10.jpeg",
    alt: "Cimotec Hydro Machines gallery 10",
  },
  {
    id: 11,
    src: "/gallery/11.jpeg",
    alt: "Cimotec Hydro Machines gallery 11",
  },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 25,
    mass: 0.2,
  });

  const scrollVelocity = useVelocity(smoothScroll);
  const speedScale = useTransform(
    scrollVelocity,
    [-1.5, 0, 1.5],
    [1.03, 1, 1.03]
  );
  const imageParallaxY = useTransform(smoothScroll, [0, 1], ["-5%", "5%"]);

  const safeIndex =
    galleryItems.length > 0 ? activeIndex % galleryItems.length : 0;

  const goToIndex = useCallback((index: number) => {
    if (galleryItems.length === 0) return;
    setActiveIndex(
      (index + galleryItems.length) % galleryItems.length
    );
  }, []);

  const handleNext = useCallback(() => {
    if (galleryItems.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % galleryItems.length);
  }, []);

  const handlePrev = useCallback(() => {
    if (galleryItems.length === 0) return;
    setActiveIndex(
      (prev) => (prev - 1 + galleryItems.length) % galleryItems.length
    );
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, handlePrev, handleNext]);

  if (galleryItems.length === 0) return null;

  const currentItem = galleryItems[safeIndex];

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="scroll-mt-20 border-b border-slate-200/80 bg-white py-20 text-[#1D1D1F] sm:py-28"
    >
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        {/* Heading Only */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="border-b border-slate-200/80 pb-7"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#86868B]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282]" />
            <span>Gallery</span>
          </span>

          <h2 className="mt-3.5 text-4xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]">
            Explore
          </h2>
        </motion.div>

        {/* Contained Rounded Card Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-10 h-[68vh] w-full overflow-hidden rounded-[26px] border border-slate-200/80 bg-[#1D1D1F] shadow-[0_24px_60px_rgba(0,0,0,0.08)] sm:h-[78vh] lg:h-[82vh] lg:rounded-[30px]"
        >
          {/* Image with Scroll Parallax & Speed Scale */}
          <motion.div
            style={{ y: imageParallaxY, scale: speedScale }}
            className="-mt-[3%] h-[110%] w-full will-change-transform"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={currentItem.src}
                src={currentItem.src}
                alt={currentItem.alt}
                onClick={() => setLightboxOpen(true)}
                initial={{ opacity: 0.2, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.2, scale: 0.99 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full cursor-zoom-in object-cover object-center"
              />
            </AnimatePresence>
          </motion.div>

          {/* Subtle Architectural Vignette Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B2240]/35 via-transparent to-slate-950/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent"
          />

          {/* Manual Smaller Dots Aligned to Bottom-Right Only */}
          <div className="absolute right-5 bottom-5 z-10 flex items-center gap-1.5 sm:right-7 sm:bottom-6">
            {galleryItems.map((item, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`Show image ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-4 bg-[#2D4282] shadow-[0_0_8px_rgba(0,102,204,0.85)]"
                      : "w-1.5 bg-white/55 hover:bg-white/90"
                  }`}
                />
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Full-Screen Lightbox Modal on Click */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-white/95 p-5 backdrop-blur-xl sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-[88rem] items-center justify-between"
            >
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#86868B]">
                <span className="text-[#2D4282]">
                  {String(safeIndex + 1).padStart(2, "0")}
                </span>{" "}
                / {String(galleryItems.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-[#F5F5F7] px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1D1D1F] transition-colors hover:border-[#2D4282] hover:bg-[#2D4282] hover:text-white"
              >
                <span>Close</span>
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative mx-auto my-auto flex max-h-[75vh] w-full max-w-5xl items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentItem.src}
                  src={currentItem.src}
                  alt={currentItem.alt}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="max-h-[75vh] w-auto max-w-full rounded-xl border border-slate-200/80 bg-white p-1.5 object-contain shadow-[0_20px_50px_rgba(0,0,0,0.08)]"
                />
              </AnimatePresence>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-[88rem] items-center justify-center gap-3"
            >
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-[#F5F5F7] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-[#1D1D1F] transition-colors hover:border-[#2D4282] hover:bg-[#2D4282] hover:text-white"
              >
                <span aria-hidden="true">←</span>
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-md bg-[#2D4282] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#004C99]"
              >
                <span>Next</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}