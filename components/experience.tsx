import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <Reveal>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          [ WORK HISTORY ]
        </p>
        <h2 className="text-balance mt-2 max-w-xl font-display text-4xl font-black uppercase leading-[0.92] tracking-tight text-fg md:text-5xl">
          Experience
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-fg-muted">
          Internships and roles spanning polymer manufacturing, power generation, and
          organisational communications.
        </p>
      </Reveal>

      <RevealGroup className="mt-14 border-t border-border-strong" stagger={0.1}>
        {experience.map((role) => (
          <RevealItem key={`${role.company}-${role.division}`}>
            <div className="grid grid-cols-1 gap-4 border-b border-border-strong py-9 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-fg-subtle">
                  {role.period}
                </p>
                <p className="mt-2 text-sm text-fg-muted">{role.location}</p>
              </div>

              <div>
                <h3 className="font-display text-lg font-bold uppercase tracking-tight text-fg md:text-xl">
                  {role.role}
                </h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.06em] text-fg-muted">
                  {role.company} · {role.division}
                </p>
                <ul className="mt-5 space-y-3">
                  {role.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-sm leading-relaxed text-fg-muted md:text-[15px]"
                    >
                      <span className="mt-[3px] shrink-0 font-mono text-xs font-bold text-accent">
                        &gt;&gt;
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
