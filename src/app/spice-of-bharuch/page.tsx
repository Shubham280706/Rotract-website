import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calendar, MapPin, Sparkles } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { flagshipEvent } from "@/content/flagship";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rotaractbharuch.vercel.app";

export const metadata: Metadata = {
  title: `${flagshipEvent.fullName} — ${flagshipEvent.dateLabel}`,
  description: flagshipEvent.description,
  openGraph: {
    title: `${flagshipEvent.fullName} · Rotaract Club of Bharuch`,
    description: flagshipEvent.description,
    url: `${siteUrl}/${flagshipEvent.slug}`,
    siteName: "Rotaract Club of Bharuch",
    type: "website",
  },
  alternates: {
    canonical: `${siteUrl}/${flagshipEvent.slug}`,
  },
};

export default function SpiceOfBharuchPage() {
  return (
    <>
      <Nav dark />
      <main className="min-h-screen bg-midnight pt-24 text-paper">
        <div className="shell py-6">
          <Link
            href="/#flagship"
            className="mono-label inline-flex items-center gap-2 text-white/65 transition-colors hover:text-gold-light"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>

        <section className="relative overflow-hidden pb-24">
          <div
            className="blueprint pointer-events-none absolute inset-0 opacity-[0.04]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -left-32 top-24 h-[460px] w-[460px] rounded-full bg-royal/20 blur-[140px]"
            aria-hidden
          />

          <div className="shell relative z-10 pt-4">
            <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
              <div>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-gold-light/30 bg-white/[0.06] px-4 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-gold-light" />
                  <span className="mono-label text-[11px] tracking-[0.18em] text-gold-light">
                    {flagshipEvent.eyebrow} · {flagshipEvent.status}
                  </span>
                </div>

                <h1 className="display mt-7 text-[clamp(3rem,7.5vw,5.8rem)] leading-[0.94] text-paper">
                  {flagshipEvent.name}{" "}
                  <span className="text-gold-light">{flagshipEvent.edition}</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                  {flagshipEvent.description}
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[4px] border border-white/10 bg-midnight-card/80 p-5">
                    <span className="mono-label flex items-center gap-1.5 text-[10px] tracking-widest text-white/50">
                      <Calendar className="h-3.5 w-3.5 text-gold-light" />
                      Dates &amp; Schedule
                    </span>
                    <p className="display mt-2 text-xl text-paper">
                      {flagshipEvent.dateLabel}
                    </p>
                  </div>
                  <div className="rounded-[4px] border border-white/10 bg-midnight-card/80 p-5">
                    <span className="mono-label flex items-center gap-1.5 text-[10px] tracking-widest text-white/50">
                      <MapPin className="h-3.5 w-3.5 text-gold-light" />
                      Venue
                    </span>
                    <a
                      href={flagshipEvent.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="display mt-2 inline-flex items-center gap-1.5 text-xl text-paper transition-colors hover:text-gold-light"
                    >
                      {flagshipEvent.venueLabel}
                      <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75" />
                    </a>
                  </div>
                </div>

                <div className="mt-8 rounded-[4px] border border-white/10 bg-white/[0.03] p-5">
                  <span className="mono-label flex items-center gap-1.5 text-[10px] tracking-widest text-gold-light">
                    <Sparkles className="h-3.5 w-3.5" />
                    Presented By
                  </span>
                  <p className="mt-2 text-sm text-white/80">
                    {flagshipEvent.presenter}
                  </p>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href={flagshipEvent.updatesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn border border-royal bg-royal px-7 py-3.5 text-paper hover:border-azure hover:bg-azure"
                  >
                    Follow on Instagram for Updates
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <Link
                    href="/projects"
                    className="btn border border-white/25 bg-transparent px-6 py-3.5 text-paper hover:border-gold-light hover:bg-white/10"
                  >
                    Explore Past Projects
                  </Link>
                </div>
              </div>

              <div className="flex flex-col items-center">
                <span className="mono-label mb-4 text-[10px] tracking-[0.2em] text-white/50">
                  Official Announcement Teaser
                </span>
                <video
                  src={flagshipEvent.video}
                  controls
                  playsInline
                  preload="metadata"
                  className="block h-auto w-auto max-h-[75vh] max-w-full rounded-[6px] border border-white/15 bg-black/60 shadow-[0_24px_80px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
