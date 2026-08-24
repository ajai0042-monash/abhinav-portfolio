"use client";

import Link from "next/link";
import { ArrowUpIcon } from "@phosphor-icons/react";
import { navLinks, profile } from "@/lib/data";

export function Footer() {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-sm font-semibold uppercase tracking-[0.06em] text-fg">
            {profile.name}
          </p>
          <p className="mt-1 font-display text-xs uppercase tracking-[0.06em] text-fg-muted">
            {profile.role}
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-display text-xs uppercase tracking-[0.06em] text-fg-muted transition-colors hover:text-fg"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          aria-label="Back to top"
          className="btn-ghost inline-flex h-10 w-10 items-center justify-center self-start text-fg-muted transition-colors hover:text-fg md:self-auto"
        >
          <ArrowUpIcon size={16} />
        </button>
      </div>
      <div className="border-t border-border px-6 py-5">
        <p className="mx-auto max-w-6xl font-display text-[10.5px] uppercase tracking-[0.06em] text-fg-subtle">
          © {new Date().getFullYear()} {profile.name} — Built with Next.js and Motion
        </p>
      </div>
    </footer>
  );
}
