import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/sections/Footer";
import { ProjectsArchive } from "@/components/ProjectsArchive";
import { projects } from "@/content/projects";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rotaractbharuch.vercel.app";

export const metadata: Metadata = {
  title: "All Projects",
  description:
    "Explore every initiative, community service drive, fellowship event, and professional development session by the Rotaract Club of Bharuch.",
  openGraph: {
    title: "All Projects · Rotaract Club of Bharuch",
    description:
      "Explore every initiative, community service drive, fellowship event, and professional development session by the Rotaract Club of Bharuch.",
    url: `${siteUrl}/projects`,
    siteName: "Rotaract Club of Bharuch",
    type: "website",
  },
  alternates: {
    canonical: `${siteUrl}/projects`,
  },
};

export default function AllProjectsPage() {
  return (
    <>
      <Nav />
      <main className="min-h-screen pt-24 bg-paper">
        <div className="shell py-6">
          <Link
            href="/#projects"
            className="mono-label inline-flex items-center gap-2 text-ink/65 hover:text-azure transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>

        <section className="shell pb-24">
          <div className="max-w-2xl">
            <span className="mono-label text-azure text-xs tracking-widest">
              Avenues of Service · {projects.length} Initiatives
            </span>
            <h1 className="display mt-3 text-[clamp(2.6rem,6vw,4.4rem)] text-ink leading-tight">
              All Projects
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink/65">
              Browse every campaign, community drive, fellowship gathering, and workshop led by the Rotaract Club of Bharuch.
            </p>
          </div>

          <div className="mt-10">
            <ProjectsArchive />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
