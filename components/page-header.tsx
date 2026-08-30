import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

export function PageHeader({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <Reveal>
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
        {`// ${eyebrow}`}
      </p>
      <h1 className="display-tight text-balance mt-2 max-w-2xl font-display text-4xl font-semibold uppercase text-fg md:text-6xl">
        {title}
      </h1>
      {children && (
        <div className="mt-5 max-w-2xl text-base leading-relaxed text-fg-muted md:text-lg">
          {children}
        </div>
      )}
    </Reveal>
  );
}
