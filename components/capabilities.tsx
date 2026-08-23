import { RevealGroup, RevealItem } from "@/components/reveal";
import { capabilities } from "@/lib/data";

export function Capabilities() {
  return (
    <section aria-label="Capability highlights" className="border-y border-border">
      <div className="mx-auto max-w-6xl px-6 py-12 md:py-14">
        <RevealGroup
          className="grid grid-cols-2 divide-y divide-border md:grid-cols-4 md:divide-y-0 md:divide-x"
          stagger={0.08}
        >
          {capabilities.map((item, index) => (
            <RevealItem
              key={item.label}
              className={`px-0 py-5 md:px-8 md:py-0 ${index % 2 === 0 ? "pr-4 md:pr-8" : "pl-4 md:pl-8"}`}
            >
              <p className="font-mono text-2xl font-medium tracking-tight text-fg md:text-3xl">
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
