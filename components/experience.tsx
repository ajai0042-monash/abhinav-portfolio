import { Reveal, RevealGroup, RevealItem } from "@/components/reveal";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <Reveal>
        <h2 className="text-balance max-w-xl text-3xl font-medium tracking-tight text-fg md:text-4xl">
          Experience
        </h2>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-fg-muted">
          Internships and roles spanning polymer manufacturing, power generation, and
          organisational communications.
        </p>
      </Reveal>

      <RevealGroup className="mt-14 border-t border-border" stagger={0.1}>
        {experience.map((role) => (
          <RevealItem key={`${role.company}-${role.division}`}>
            <div className="grid grid-cols-1 gap-4 border-b border-border py-9 md:grid-cols-[220px_1fr] md:gap-10">
              <div>
                <p className="font-mono text-xs tracking-tight text-fg-subtle">{role.period}</p>
                <p className="mt-2 text-sm text-fg-muted">{role.location}</p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-fg md:text-xl">{role.role}</h3>
                <p className="mt-1 text-sm text-fg-muted">
                  {role.company} · {role.division}
                </p>
                <ul className="mt-5 space-y-3">
                  {role.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-sm leading-relaxed text-fg-muted md:text-[15px]"
                    >
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-accent" />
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
