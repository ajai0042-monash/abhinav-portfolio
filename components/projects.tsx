"use client";

import { useState } from "react";
import { motion, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowUpRightIcon, MagnifyingGlassPlusIcon } from "@phosphor-icons/react";
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { Lightbox } from "@/components/lightbox";
import { projects, type ProjectImage, type ProjectItem } from "@/lib/data";

function ProjectGallery({
  images,
  onOpen,
}: {
  images: ProjectImage[];
  onOpen: (index: number) => void;
}) {
  const [hero, ...rest] = images;

  return (
    <div className="flex flex-col border border-border-strong bg-bg-inset">
      <button
        type="button"
        onClick={() => onOpen(0)}
        aria-label={`Open full view of ${hero.caption}`}
        className="group/hero relative h-64 w-full shrink-0 overflow-hidden border-b border-border-strong bg-bg-inset md:h-80"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.src}
          alt={hero.alt}
          width={hero.width}
          height={hero.height}
          className="absolute inset-0 h-full w-full object-contain p-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/hero:scale-[1.03]"
          loading="lazy"
        />
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-fg px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-bg">
          {hero.caption}
          <MagnifyingGlassPlusIcon size={13} weight="bold" className="shrink-0" />
        </span>
      </button>

      {rest.length > 0 && (
        <div className="flex h-20 shrink-0 items-stretch gap-[2px] overflow-x-auto bg-border-strong p-[2px] md:h-24">
          {rest.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => onOpen(i + 1)}
              aria-label={`Open full view of ${image.caption}`}
              className="group/thumb relative shrink-0 overflow-hidden bg-bg-elevated"
              style={{ aspectRatio: `${image.width} / ${image.height}` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                title={image.caption}
                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/thumb:scale-110"
                loading="lazy"
              />
              <span className="absolute inset-0 bg-fg/0 transition-colors group-hover/thumb:bg-fg/10" />
            </button>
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
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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
        className="group relative border border-border-strong bg-bg-elevated"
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
            background: `radial-gradient(420px circle at ${mouseX}% ${mouseY}%, var(--color-accent-soft), transparent 70%)`,
          }}
        />

        <div className={`grid grid-cols-1 gap-0 lg:grid-cols-2 ${index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
          <div className={`relative border-border-strong lg:self-start ${index % 2 === 1 ? "lg:border-l" : "lg:border-r"}`}>
            <ProjectGallery images={project.images} onOpen={setLightboxIndex} />
          </div>

          <div className="relative z-20 flex flex-col justify-center gap-4 p-7 md:p-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              [ {String(index + 1).padStart(2, "0")} ] {project.context}
            </p>
            <h3 className="font-display text-2xl font-black uppercase leading-[0.95] tracking-tight text-fg md:text-3xl">
              {project.title}
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-subtle">
              {project.period}
            </p>
            <p className="text-sm leading-relaxed text-fg-muted md:text-[15px]">
              {project.summary}
            </p>

            <ul className="mt-1 space-y-2.5">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                  <span className="mt-[3px] shrink-0 font-mono text-xs font-bold text-accent">
                    &gt;&gt;
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-border-strong px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-fg-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Lightbox
        images={project.images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </RevealItem>
  );
}

export function Projects() {
  return (
    <section id="projects" className="bg-bg-inset/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              [ SELECTED WORK ]
            </p>
            <h2 className="text-balance mt-2 max-w-xl font-display text-4xl font-black uppercase leading-[0.92] tracking-tight text-fg md:text-6xl">
              Projects
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-fg-muted">
              From competition robotics to industrial plant internships — real hardware, real
              reports, and the figures pulled straight from them. Click any image to expand.
            </p>
          </div>
          <a
            href="https://linkedin.com/in/abhinav-jain-4a5458336"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-fg transition-colors hover:text-accent"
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
