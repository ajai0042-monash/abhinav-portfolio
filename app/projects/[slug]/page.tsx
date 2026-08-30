import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { ProjectGallery } from "@/components/project-gallery";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { projects } from "@/lib/data";
import { getProjectImages } from "@/lib/project-images";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const images = getProjectImages(project.slug);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <Reveal>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-fg-muted transition-colors hover:text-accent-text"
        >
          <ArrowLeftIcon size={13} weight="bold" />
          All projects
        </Link>
      </Reveal>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="data-readout font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
              {project.context} · {project.period}
            </p>
            <h1 className="display-tight text-balance mt-2 font-display text-3xl font-semibold uppercase text-fg md:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted md:text-lg">
              {project.summary}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.05em] text-fg-muted"
              >
                {tag}
              </span>
            ))}
          </Reveal>

          <Reveal delay={0.15} className="mt-10 border-t border-border-strong pt-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {"// Scope of work"}
            </p>
            <ul className="mt-4 space-y-4">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-fg-muted md:text-base">
                  <span className="mt-[7px] h-1 w-1 shrink-0 bg-accent" aria-hidden />
                  {bullet}
                </li>
              ))}
            </ul>
          </Reveal>

          {project.skills.length > 0 && (
            <Reveal delay={0.2} className="mt-10 border-t border-border-strong pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                {"// Skills applied"}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <Link
                    key={skill}
                    href={`/skills?skill=${encodeURIComponent(skill)}`}
                    className="clip-chamfer inline-flex items-center gap-1.5 border border-accent/50 bg-bg-elevated px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.05em] text-fg transition-colors hover:bg-accent hover:text-on-accent"
                  >
                    {skill}
                    <ArrowUpRightIcon size={11} weight="bold" />
                  </Link>
                ))}
              </div>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.1} className="min-w-0 lg:self-start">
          <ProjectGallery images={images} />
        </Reveal>
      </div>

      <RevealGroup className="mt-20 grid grid-cols-1 gap-4 border-t border-border-strong pt-10 md:grid-cols-2" stagger={0.08}>
        <RevealItem>
          <Link
            href={`/projects/${previous.slug}`}
            className="group flex h-full flex-col justify-between border border-border bg-bg-elevated p-6 transition-colors hover:border-accent"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-subtle">
              <ArrowLeftIcon size={12} weight="bold" />
              Previous
            </span>
            <h3 className="display-tight mt-3 font-display text-lg font-semibold uppercase text-fg md:text-xl">
              {previous.title}
            </h3>
          </Link>
        </RevealItem>
        <RevealItem>
          <Link
            href={`/projects/${next.slug}`}
            className="group flex h-full flex-col items-end justify-between border border-border bg-bg-elevated p-6 text-right transition-colors hover:border-accent"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-fg-subtle">
              Next
              <ArrowRightIcon size={12} weight="bold" />
            </span>
            <h3 className="display-tight mt-3 font-display text-lg font-semibold uppercase text-fg md:text-xl">
              {next.title}
            </h3>
          </Link>
        </RevealItem>
      </RevealGroup>
    </div>
  );
}
