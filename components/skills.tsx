import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { skillGroups } from "@/lib/data";

export function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <Reveal>
        <h2 className="text-balance max-w-xl text-3xl font-medium tracking-tight text-fg md:text-4xl">
          Skills &amp; tools
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-fg-muted">
          The stack behind the projects and internships above, grouped by where it shows up in
          the workflow.
        </p>
      </Reveal>

      <RevealGroup className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
        {skillGroups.map((group) => (
          <RevealItem key={group.title}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-bg-elevated p-6">
              <h3 className="text-base font-medium text-fg">{group.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{group.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border px-3 py-1.5 text-xs text-fg-muted"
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
