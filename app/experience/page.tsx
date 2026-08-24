import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { RevealGroup, RevealItem } from "@/components/reveal";
import { experience } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Internships and roles spanning polymer manufacturing, power generation, and organisational communications.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <PageHeader eyebrow="WORK HISTORY" title="Experience">
        Internships and roles spanning polymer manufacturing, power generation, and
        organisational communications.
      </PageHeader>

      <RevealGroup className="mt-14 border-t border-border-strong" stagger={0.1}>
        {experience.map((role) => (
          <RevealItem key={`${role.company}-${role.division}`}>
            <div className="grid grid-cols-1 gap-4 border-b border-border-strong py-9 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <p className="font-display text-xs uppercase tracking-[0.08em] text-fg-subtle">
                  {role.period}
                </p>
                <p className="mt-2 text-sm text-fg-muted">{role.location}</p>
              </div>

              <div>
                <h2 className="font-display text-lg font-semibold uppercase tracking-tight text-fg md:text-xl">
                  {role.role}
                </h2>
                <p className="mt-1 font-display text-xs uppercase tracking-[0.06em] text-fg-muted">
                  {role.company} · {role.division}
                </p>
                <ul className="mt-5 space-y-3">
                  {role.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-sm leading-relaxed text-fg-muted md:text-[15px]"
                    >
                      <span className="mt-[7px] h-1 w-1 shrink-0 bg-fg" aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}
