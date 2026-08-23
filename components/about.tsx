import { GraduationCapIcon } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/reveal";
import { education, profile } from "@/lib/data";

const facts = [
  { label: "Based in", value: profile.location },
  { label: "Studying at", value: profile.university },
  { label: "Focus areas", value: "Product development, mechanical design" },
  { label: "Open to", value: "Internships & graduate roles" },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
        <Reveal>
          <h2 className="text-balance max-w-xl text-3xl font-medium tracking-tight text-fg md:text-4xl">
            About
          </h2>
          <p className="text-balance mt-6 max-w-[58ch] text-base leading-relaxed text-fg-muted md:text-lg">
            {profile.summary}
          </p>
          <p className="text-balance mt-4 max-w-[58ch] text-base leading-relaxed text-fg-muted md:text-lg">
            My internships have taken me from a coal power plant control room to a continuous
            PET manufacturing line, and back to a workshop bench building competition robots.
            I like problems that require both a spreadsheet and a screwdriver, and I&apos;m
            looking for an entry-level mechanical design role where that combination is useful.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-6 self-start">
          <div className="grid grid-cols-2 gap-4">
            {facts.map((fact) => (
              <div key={fact.label} className="rounded-2xl border border-border bg-bg-elevated p-5">
                <p className="font-mono text-[11px] text-fg-subtle">{fact.label}</p>
                <p className="mt-2 text-sm font-medium leading-snug text-fg">{fact.value}</p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-border bg-bg-elevated p-5">
            <p className="flex items-center gap-2 font-mono text-[11px] text-fg-subtle">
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
                  <span className="shrink-0 font-mono text-xs text-fg-subtle">{item.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
