import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          [ TOOLKIT ]
        </p>
        <h2 className="text-balance mt-2 max-w-xl font-display text-4xl font-black uppercase leading-[0.92] tracking-tight text-fg md:text-5xl">
          Skills &amp; tools
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-fg-muted">
          The stack behind the projects and internships above, grouped by where it shows up in
          the workflow.
        </p>
      </Reveal>

      <RevealGroup className="mt-14 grid grid-cols-1 gap-[2px] bg-border-strong sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
        {skillGroups.map((group) => (
          <RevealItem key={group.title}>
            <div className="flex h-full flex-col bg-bg-elevated p-6">
              <h3 className="font-display text-base font-bold uppercase tracking-tight text-fg">
                {group.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{group.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-border-strong px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-[0.04em] text-fg-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
