import { RevealGroup, RevealItem } from "@/components/reveal";
import { capabilities, profile } from "@/lib/data";

// The hero's former stat-card overlay is folded in here as a fifth entry — the Mission
// Systems spec calls for a single ghost CTA per band and no stat clutter inside the hero
// itself, so profile.heroStat (unchanged data, just relocated) now lives in this proof strip.
const stats = [...capabilities, { value: profile.heroStat.value, label: profile.heroStat.label }];

export function Capabilities() {
  return (
    <section aria-label="Capability highlights" className="border-y border-border-strong">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
        <RevealGroup
          className="grid grid-cols-2 divide-y divide-border sm:grid-cols-3 md:grid-cols-5 md:divide-y-0 md:divide-x"
          stagger={0.08}
        >
          {stats.map((item, index) => (
            <RevealItem
              key={item.label}
              className={`px-0 py-5 md:px-6 md:py-0 ${index % 2 === 0 ? "pr-4 md:pr-6" : "pl-4 md:pl-6"}`}
            >
              <p className="font-display text-3xl font-semibold tracking-tight text-fg md:text-4xl">
                {item.value}
              </p>
              <p className="mt-1.5 text-xs leading-snug text-fg-muted md:text-[13px]">
                {item.label}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
