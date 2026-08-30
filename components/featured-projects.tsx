import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { projects } from "@/lib/data";
import { getProjectImages } from "@/lib/project-images";

const FEATURED_SLUGS = ["ball-collection-robot", "plastic-bottle-shredder"];

export function FeaturedProjects() {
  const featured = FEATURED_SLUGS.map((slug) => projects.find((p) => p.slug === slug)).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            Selected work
          </p>
          <h2 className="display-tight text-balance mt-2 max-w-xl font-display text-3xl font-semibold uppercase text-fg md:text-5xl">
            Two of four projects
          </h2>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.1em] text-accent-text transition-opacity hover:opacity-60"
        >
          All projects
          <ArrowUpRightIcon size={14} weight="bold" />
        </Link>
      </Reveal>

      <RevealGroup className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2" stagger={0.12}>
        {featured.map((project, i) => {
          const cover = getProjectImages(project.slug)[0];
          return (
            <RevealItem key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="hud-corners group block h-full border border-border bg-bg-elevated transition-colors hover:border-accent"
              >
                {cover && (
                  <div className="relative h-64 overflow-hidden border-b border-border bg-bg-inset md:h-80">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cover.src}
                      alt={cover.alt}
                      className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-0 top-0 border-b border-r border-accent/40 bg-bg-elevated px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
                      REF-{String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}
                <div className="p-6 md:p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
                    {project.context}
                  </p>
                  <h3 className="display-tight mt-2 font-display text-xl font-semibold uppercase text-fg md:text-2xl">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">{project.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.08em] text-accent-text">
                    View case study
                    <ArrowUpRightIcon
                      size={13}
                      weight="bold"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
