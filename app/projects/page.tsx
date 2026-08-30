import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { PageHeader } from "@/components/page-header";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { projects } from "@/lib/data";
import { getProjectImages } from "@/lib/project-images";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Four mechanical engineering projects — competition robotics, industrial internships, and a machine-design build — with real hardware, real reports, and the figures pulled straight from them.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <PageHeader eyebrow="Selected work" title="Projects">
        From competition robotics to industrial plant internships — real hardware, real reports,
        and the figures pulled straight from them.
      </PageHeader>

      <RevealGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2" stagger={0.1}>
        {projects.map((project, index) => {
          const cover = getProjectImages(project.slug)[0];
          return (
            <RevealItem key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="hud-corners group block h-full border border-border bg-bg-elevated transition-colors hover:border-accent"
              >
                {cover && (
                  <div className="relative h-56 overflow-hidden border-b border-border bg-bg-inset md:h-64">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={cover.src}
                      alt={cover.alt}
                      className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                    <span className="data-readout absolute left-0 top-0 border-b border-r border-accent/40 bg-bg-elevated px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-accent">
                      REF-{String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                )}
                <div className="p-6">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-subtle">
                    {project.context} · {project.period}
                  </p>
                  <h2 className="display-tight mt-2 font-display text-xl font-semibold uppercase text-fg">
                    {project.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">{project.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.05em] text-fg-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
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
    </div>
  );
}
