"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

interface ClientLogo {
  name: string;
  logo: string;
}

const clientsRowOne: ClientLogo[] = [
  { name: "ABB", logo: "/client/1.png" },
  { name: "TATA", logo: "/client/2.png" },
  { name: "BEML", logo: "/client/3.png" },
  { name: "VOLVO", logo: "/client/4.png" },
  { name: "TATA POWER", logo: "/client/5.png" },
  { name: "SANDVIK", logo: "/client/6.png" },
  { name: "KIRLOSKAR", logo: "/client/7.png" },
];

const clientsRowTwo: ClientLogo[] = [
  { name: "AJAX", logo: "/client/8.png" },
  { name: "BIESSE", logo: "/client/9.png" },
  { name: "JBTC", logo: "/client/10.png" },
  { name: "LM GLASSFIBER", logo: "/client/11.png" },
  { name: "LNV", logo: "/client/12.png" },
  { name: "SCHENCK PROCESS", logo: "/client/13.png" },
  { name: "TATA ADVANCED MATERIALS", logo: "/client/14.png" },
  { name: "TATA ADVANCED MATERIALS", logo: "/client/15.png" },
  { name: "TATA ADVANCED MATERIALS", logo: "/client/16.png" },
];

function MarqueeClientItem({ client }: { client: ClientLogo }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="group flex shrink-0 items-center gap-12 px-6 sm:gap-16 sm:px-10">
      {!imgFailed ? (
        <img
          src={client.logo}
          alt={`${client.name} logo`}
          onError={() => setImgFailed(true)}
          className="h-9 w-auto max-w-[145px] object-contain opacity-95 transition-transform duration-300 group-hover:scale-105 group-hover:opacity-100 sm:h-11"
        />
      ) : (
        <span className="whitespace-nowrap text-xl font-semibold tracking-[-0.02em] text-[#1D1D1F] transition-colors duration-300 group-hover:text-[#2D4282] sm:text-2xl">
          {client.name}
        </span>
      )}

      {/* Minimal Dot Separator */}
      <span
        aria-hidden="true"
        className="h-1 w-1 rounded-full bg-slate-300/90"
      />
    </div>
  );
}

export default function OurClients() {
  return (
    <section
      id="clients"
      className="border-b border-slate-200/80 bg-[#FBFBFD] py-24 text-[#1D1D1F] sm:py-32"
    >
      {/* Top Minimal Header (8xl Alignment) */}
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between gap-4 border-b border-slate-200/70 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#86868B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2D4282]" />
              <span>Our Clients</span>
            </span>

            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-[#1D1D1F] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
              Trusted by Industry Leaders.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#6E6E73] sm:text-base">
            Delivering mission-critical heavy fabrications and precision
            components to global OEMs, defence enterprises, and infrastructure
            leaders.
          </p>
        </motion.div>
      </div>

      {/* Box-Free Vanishing Dual-Track Marquee */}
      <div
        className="relative mt-16 w-full overflow-hidden py-4"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
        }}
      >
        {/* Track 1: Glides Left */}
        <div className="group/track flex w-max overflow-hidden">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 34,
            }}
            className="flex w-max items-center group-hover/track:[animation-play-state:paused]"
          >
            {[...clientsRowOne, ...clientsRowOne].map((client, idx) => (
              <MarqueeClientItem
                key={`row1-${client.logo}-${idx}`}
                client={client}
              />
            ))}
          </motion.div>
        </div>

        {/* Subtle Hairline Divider Between Tracks */}
        <div className="mx-auto my-8 max-w-[88rem] px-5 sm:px-8 lg:px-10">
          <div className="h-px w-full bg-slate-200/60" />
        </div>

        {/* Track 2: Glides Right */}
        <div className="group/track flex w-max overflow-hidden">
          <motion.div
            animate={{ x: ["-50%", "0%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 38,
            }}
            className="flex w-max items-center group-hover/track:[animation-play-state:paused]"
          >
            {[...clientsRowTwo, ...clientsRowTwo].map((client, idx) => (
              <MarqueeClientItem
                key={`row2-${client.logo}-${idx}`}
                client={client}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}