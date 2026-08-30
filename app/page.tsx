import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Hero } from "@/components/hero";
import { Capabilities } from "@/components/capabilities";
import { FeaturedProjects } from "@/components/featured-projects";
import { Reveal } from "@/components/reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <Capabilities />
      <FeaturedProjects />

      <section className="border-t border-border-strong">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                {"// Next"}
              </p>
              <h2 className="display-tight text-balance mt-2 max-w-lg font-display text-2xl font-semibold uppercase text-fg md:text-4xl">
                Internships, skills, and how to reach me
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/experience"
                className="btn-ghost inline-flex items-center gap-2 px-5 py-2.5 font-display text-xs uppercase tracking-[0.06em] text-accent-text"
              >
                Experience
                <ArrowUpRightIcon size={13} weight="bold" />
              </Link>
              <Link
                href="/skills"
                className="btn-ghost inline-flex items-center gap-2 px-5 py-2.5 font-display text-xs uppercase tracking-[0.06em] text-accent-text"
              >
                Skills
                <ArrowUpRightIcon size={13} weight="bold" />
              </Link>
              <Link
                href="/contact"
                className="btn-ghost inline-flex items-center gap-2 px-5 py-2.5 font-display text-xs uppercase tracking-[0.06em] text-accent-text"
              >
                Contact
                <ArrowUpRightIcon size={13} weight="bold" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
