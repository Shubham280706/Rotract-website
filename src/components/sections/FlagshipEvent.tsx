"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Calendar, MapPin, Sparkles } from "lucide-react";
import { flagshipEvent } from "@/content/flagship";
import { FlagshipVideoPlayer } from "@/components/FlagshipVideoPlayer";
import { Magnetic } from "@/components/Magnetic";

export function FlagshipEvent() {
  return (
    <section
      id="flagship"
      className="relative scroll-mt-20 overflow-hidden border-b border-white/10 bg-midnight py-24 text-paper md:py-32"
    >
      {/* Subtle architectural blueprint texture */}
      <div
        className="blueprint pointer-events-none absolute inset-0 opacity-[0.04]"
        aria-hidden
      />

      {/* Ambient rose-gold glow */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div className="absolute -left-24 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-royal/20 blur-[130px]" />
        <div className="absolute -right-24 top-1/4 h-[380px] w-[380px] rounded-full bg-azure/15 blur-[130px]" />
      </div>

      {/* Giant subtle edition watermark */}
      <div
        className="display pointer-events-none absolute -bottom-10 left-4 select-none text-[clamp(8rem,24vw,20rem)] leading-none text-white/[0.025]"
        aria-hidden
      >
        {flagshipEvent.edition}
      </div>

      <div className="shell relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          {/* Left: Event Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            className="text-center lg:text-left"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-gold-light/30 bg-white/[0.06] px-4 py-1.5 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-light opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-light" />
              </span>
              <span className="mono-label text-[11px] tracking-[0.18em] text-gold-light">
                {flagshipEvent.eyebrow} · {flagshipEvent.status}
              </span>
            </div>

            {/* Event Name — the centerpiece */}
            <h2 className="display mt-7 text-[clamp(3rem,7.2vw,5.8rem)] leading-[0.94] tracking-tight text-paper">
              {flagshipEvent.name}
              <br className="hidden sm:block" />{" "}
              <span className="inline-flex items-baseline gap-3 text-gold-light">
                {flagshipEvent.edition}
                <Sparkles
                  className="hidden h-8 w-8 text-gold-light/80 sm:inline-block"
                  aria-hidden
                />
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0">
              {flagshipEvent.tagline}
            </p>

            {/* Key details strip */}
            <div className="mx-auto mt-9 grid max-w-xl grid-cols-1 divide-y divide-white/10 border-y border-white/10 text-left sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mx-0">
              <div className="py-4 sm:pr-5">
                <span className="mono-label block text-[10px] tracking-widest text-white/45">
                  Edition
                </span>
                <span className="display mt-1 block text-lg text-paper">
                  {flagshipEvent.edition} Flagship
                </span>
              </div>
              <div className="py-4 sm:px-5">
                <span className="mono-label flex items-center gap-1.5 text-[10px] tracking-widest text-white/45">
                  <Calendar className="h-3 w-3 text-gold-light" />
                  Schedule
                </span>
                <span className="mt-1 block text-sm font-medium text-paper">
                  {flagshipEvent.dateLabel}
                </span>
              </div>
              <div className="py-4 sm:pl-5">
                <span className="mono-label flex items-center gap-1.5 text-[10px] tracking-widest text-white/45">
                  <MapPin className="h-3 w-3 text-gold-light" />
                  Location
                </span>
                <a
                  href={flagshipEvent.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-sm font-medium text-paper underline decoration-white/25 underline-offset-4 transition-colors hover:text-gold-light hover:decoration-gold-light"
                >
                  {flagshipEvent.venueLabel}
                </a>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Magnetic>
                <Link
                  href={`/${flagshipEvent.slug}`}
                  className="btn bg-royal text-paper border border-royal hover:bg-azure hover:border-azure px-7 py-3.5"
                >
                  Explore {flagshipEvent.name} {flagshipEvent.edition}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Magnetic>
              <Magnetic>
                <a
                  href={flagshipEvent.updatesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border border-white/25 bg-transparent text-paper hover:border-gold-light hover:bg-white/10 px-6 py-3.5"
                >
                  Get Updates
                  <ArrowUpRight className="h-4 w-4 opacity-80" />
                </a>
              </Magnetic>
            </div>
          </motion.div>

          {/* Right: Atmospheric Announcement Reel */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col items-center"
          >
            <FlagshipVideoPlayer
              src={flagshipEvent.video}
              label="Official Teaser"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
