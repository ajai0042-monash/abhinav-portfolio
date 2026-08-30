import { RevealGroup, RevealItem } from "@/components/reveal";
import { capabilities } from "@/lib/data";

const stats = capabilities;

export function Capabilities() {
  return (
    <section aria-label="Capability highlights" className="border-y border-border-strong">
      <div className="hud-corners mx-auto max-w-6xl px-6 py-12 md:py-14">
        <RevealGroup
          className="grid grid-cols-2 divide-y divide-border sm:grid-cols-3 md:divide-y-0 md:divide-x md:gap-y-8"
          stagger={0.08}
        >
          {stats.map((item, i) => (
            <RevealItem key={item.label} className="px-4 py-5 md:px-6 md:py-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                [ {String(i + 1).padStart(2, "0")} ]
              </p>
              <p className="data-readout mt-1.5 font-display text-3xl font-semibold tracking-tight text-fg md:text-4xl">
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
