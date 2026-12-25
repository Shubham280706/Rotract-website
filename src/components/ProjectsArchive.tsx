"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { ImageSlot } from "@/components/ImageSlot";
import { TiltCard } from "@/components/TiltCard";
import { avenues, projects, type Avenue } from "@/content/projects";

type Filter = "All" | Avenue;
const filters: Filter[] = ["All", ...avenues];

export function ProjectsArchive() {
  const [active, setActive] = useState<Filter>("All");

  const shown =
    active === "All" ? projects : projects.filter((p) => p.avenue === active);

  return (
    <div>
      {/* Avenue Filters */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
        {filters.map((f) => {
          const on = active === f;
          const count =
            f === "All"
              ? projects.length
              : projects.filter((p) => p.avenue === f).length;

          return (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              aria-pressed={on}
              className={`mono-label shrink-0 rounded-[2px] border px-3.5 py-2 transition-colors duration-200 ${
                on
                  ? "border-royal bg-royal text-paper"
                  : "border-neutral bg-paper text-ink/70 hover:border-royal hover:text-royal"
              }`}
            >
              {f} ({count})
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      {shown.length > 0 ? (
        <motion.ul
          layout
          className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <Link
                href={`/projects/${p.slug}`}
                key={p.slug}
                className="flex flex-col h-full focus:outline-none"
              >
                <TiltCard className="flex h-full flex-col">
                  <motion.li
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                    className={`group relative flex flex-col h-full border bg-paper hover:-translate-y-1.5 hover:shadow-[0_12px_36px_rgba(10,22,40,0.06)] transition-all duration-300 ease-out outline-none rounded-[4px] overflow-hidden glass-shine ${
                      p.isSignature
                        ? "border-gold/30 hover:border-gold"
                        : "border-neutral hover:border-azure/40"
                    }`}
                  >
                    {p.isSignature && (
                      <div className="absolute top-3 left-3 bg-gold text-paper px-2.5 py-1 text-[10px] font-black tracking-widest uppercase rounded-[2px] z-20 flex items-center gap-1 shadow-sm">
                        <Sparkles className="h-3 w-3" />
                        Signature
                      </div>
                    )}

                    <ImageSlot
                      src={p.images[0]}
                      label={p.avenue}
                      aspect="16/9"
                      alt={p.title}
                    />
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`mono-label text-xs ${
                            p.isSignature ? "text-gold font-bold" : "text-azure"
                          }`}
                        >
                          {p.avenue}
                        </span>
                        <span className="mono-label text-ink/45 text-xs">
                          {p.date}
                        </span>
                      </div>
                      <h2 className="display mt-3 text-2xl leading-tight text-ink group-hover:text-azure transition-colors duration-300">
                        {p.title}
                      </h2>
                      <p className="mt-2 flex-1 text-base leading-relaxed text-ink/70 line-clamp-3">
                        {p.summary}
                      </p>
                      {p.impact && (
                        <p className="mono-label mt-4 border-t border-neutral pt-3 text-royal text-xs">
                          Impact · {p.impact}
                        </p>
                      )}
                    </div>
                  </motion.li>
                </TiltCard>
              </Link>
            ))}
          </AnimatePresence>
        </motion.ul>
      ) : (
        <div className="mt-10 border border-neutral bg-royal-050/40 rounded-[4px] p-12 text-center">
          <p className="mono-label text-royal/70 text-xs tracking-widest">
            No projects in {active} yet
          </p>
          <p className="mt-3 text-sm text-ink/65">
            Check back soon for upcoming initiatives under this avenue of service.
          </p>
        </div>
      )}
    </div>
  );
}
