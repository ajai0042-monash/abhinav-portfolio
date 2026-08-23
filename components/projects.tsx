"use client";

import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { projects, type ProjectImage, type ProjectItem } from "@/lib/data";

function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const [hero, ...rest] = images;

  return (
    <div className="grid h-full grid-rows-[1.5fr_1fr] gap-[3px] bg-border">
      <div className="relative overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.src}
          alt={hero.alt}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-3 pb-2 pt-6 font-mono text-[10.5px] text-white/90">
          {hero.caption}
        </span>
      </div>

      {rest.length > 0 && (
        <div
          className="grid gap-[3px]"
          style={{ gridTemplateColumns: `repeat(${rest.length}, minmax(0, 1fr))` }}
        >
          {rest.map((image) => (
            <div key={image.src} className="group/thumb relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                title={image.caption}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/thumb:scale-110"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const reduce = useReducedMotion();
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(((event.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((event.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <RevealItem>
      <div
        onPointerMove={handlePointerMove}
        className="group relative overflow-hidden rounded-2xl border border-border bg-bg-elevated"
        style={
          {
            "--spot-x": mouseX,
            "--spot-y": mouseY,
          } as React.CSSProperties
        }
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(360px circle at ${mouseX}% ${mouseY}%, var(--color-accent-soft), transparent 70%)`,
          }}
        />

        <div className={`grid grid-cols-1 gap-0 lg:grid-cols-2 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
          <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto">
            <ProjectGallery images={project.images} />
          </div>

          <div className="relative z-20 flex flex-col justify-center gap-4 p-7 md:p-10">
            <p className="font-mono text-xs text-fg-subtle">
              {project.context} · {project.period}
            </p>
            <h3 className="text-xl font-medium text-fg md:text-2xl">{project.title}</h3>
            <p className="text-sm leading-relaxed text-fg-muted md:text-[15px]">
              {project.summary}
            </p>

            <ul className="mt-1 space-y-2.5">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                  <span className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border-strong px-3 py-1 font-mono text-[11px] text-fg-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RevealItem>
  );
}

export function Projects() {
  return (
    <section id="projects" className="bg-bg-inset/40 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-balance max-w-xl text-3xl font-medium tracking-tight text-fg md:text-4xl">
              Selected projects
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-fg-muted">
              From competition robotics to industrial plant internships, real hardware, real
              reports, and the figures pulled straight from them.
            </p>
          </div>
          <a
            href="https://linkedin.com/in/abhinav-jain-4a5458336"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
          >
            More on LinkedIn
            <ArrowUpRightIcon size={14} weight="bold" />
          </a>
        </Reveal>

        <RevealGroup className="mt-14 flex flex-col gap-6" stagger={0.12}>
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
