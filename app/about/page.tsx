import type { Metadata } from "next";
import { GraduationCapIcon } from "@phosphor-icons/react/dist/ssr";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { education, profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: profile.summary,
};

const facts = [
  { label: "Based in", value: profile.location },
  { label: "Studying at", value: profile.university },
  { label: "Focus areas", value: "Product development, mechanical design" },
  { label: "Open to", value: "Internships & graduate roles" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
        <PageHeader eyebrow="PROFILE" title="About">
          <p>{profile.summary}</p>
          <p className="mt-4">
            My internships have taken me from a coal power plant control room to a continuous
            PET manufacturing line, and back to a workshop bench building competition robots.
            I like problems that require both a spreadsheet and a screwdriver, and I&apos;m
            looking for an entry-level mechanical design role where that combination is useful.
          </p>
        </PageHeader>

        <Reveal delay={0.1} className="flex flex-col gap-[2px] self-start bg-border">
          <div className="grid grid-cols-2 gap-[2px]">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-bg-elevated p-5">
                <p className="font-display text-[10.5px] uppercase tracking-[0.08em] text-fg-subtle">
                  {fact.label}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug text-fg">{fact.value}</p>
              </div>
            ))}
          </div>

          <div className="bg-bg-elevated p-5">
            <p className="flex items-center gap-2 font-display text-[10.5px] uppercase tracking-[0.08em] text-fg-subtle">
              <GraduationCapIcon size={14} />
              Education
            </p>
            <ul className="mt-3 space-y-3">
              {education.map((item) => (
                <li key={item.institution} className="flex items-baseline justify-between gap-3">
                  <span>
                    <span className="block text-sm font-medium text-fg">{item.institution}</span>
                    <span className="block text-xs leading-snug text-fg-muted">
                      {item.credential}
                    </span>
                  </span>
                  <span className="shrink-0 font-display text-xs uppercase text-fg-subtle">
                    {item.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
