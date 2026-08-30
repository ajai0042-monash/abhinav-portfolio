"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRightIcon, XIcon } from "@phosphor-icons/react";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { projects, skillGroups } from "@/lib/data";

// Every skill genuinely tied to a project (via each project's own `skills` array in
// lib/data.ts) can be clicked to filter the project list below. A skill with no projects
// listed here just isn't demonstrated by a showcased project yet — the explorer says so
// honestly instead of inventing a connection.
function projectsForSkill(skill: string) {
  return projects.filter((project) => project.skills.includes(skill));
}

// Cover images are read from the filesystem, so they're resolved server-side in
// app/skills/page.tsx (a Server Component) and passed down here — this component stays a
// Client Component and never imports lib/project-images (which uses Node's `fs`) directly.
type Cover = { src: string; alt: string } | null;

export function SkillsExplorer({ covers }: { covers: Record<string, Cover> }) {
  const searchParams = useSearchParams();
  // Lazy init reads the ?skill= deep link (e.g. from a project page's "Skills applied" chips)
  // on first render — no effect needed, since app/template.tsx remounts this page fresh on
  // every navigation anyway.
  const [selected, setSelected] = useState<string | null>(() => searchParams.get("skill"));

  const matches = useMemo(() => (selected ? projectsForSkill(selected) : []), [selected]);

  function toggle(skill: string) {
    setSelected((current) => (current === skill ? null : skill));
  }

  return (
    <div>
      <RevealGroup
        className="grid grid-cols-1 gap-[2px] bg-border sm:grid-cols-2 lg:grid-cols-4"
        stagger={0.1}
      >
        {skillGroups.map((group) => (
          <RevealItem key={group.title}>
            <div className="flex h-full flex-col bg-bg-elevated p-6">
              <h2 className="font-display text-base font-semibold uppercase tracking-tight text-fg">
                {group.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{group.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const count = projectsForSkill(skill).length;
                  const active = selected === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggle(skill)}
                      aria-pressed={active}
                      className={`clip-chamfer border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.04em] transition-colors ${
                        active
                          ? "border-accent bg-accent text-on-accent"
                          : count > 0
                            ? "border-accent/50 text-fg hover:bg-accent hover:text-on-accent"
                            : "border-border text-fg-subtle hover:border-border-strong hover:text-fg-muted"
                      }`}
                    >
                      {skill}
                      {count > 0 && (
                        <span className={`ml-1.5 ${active ? "text-on-accent/70" : "text-fg-subtle"}`}>
                          {count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>

      <AnimatePresence mode="wait">
        {selected && (
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="hud-corners mt-8 border border-border-strong bg-bg-elevated p-6 md:p-8"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                Used in — {selected}
              </p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Clear selection"
                className="btn-ghost flex h-7 w-7 items-center justify-center text-fg-muted transition-colors hover:text-fg"
              >
                <XIcon size={13} weight="bold" />
              </button>
            </div>

            {matches.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {matches.map((project) => {
                  const cover = covers[project.slug];
                  return (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="group flex items-center gap-4 border border-border bg-bg p-3 transition-colors hover:border-accent"
                    >
                      {cover && (
                        <div className="relative h-16 w-20 shrink-0 overflow-hidden border border-border bg-bg-inset">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={cover.src}
                            alt=""
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-semibold uppercase tracking-tight text-fg">
                          {project.title}
                        </p>
                        <span className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.08em] text-accent-text">
                          View case study
                          <ArrowUpRightIcon
                            size={10}
                            weight="bold"
                            className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                Not tied to a showcased project below yet — see the resume for context on where
                this one comes from.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
