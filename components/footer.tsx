"use client";

import { ArrowUpIcon } from "@phosphor-icons/react";
import { MagneticButton } from "@/components/magnetic-button";
import { navLinks, profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-mono text-sm text-fg">{profile.name}</p>
          <p className="mt-1 text-sm text-fg-muted">{profile.role}</p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-fg-muted transition-colors hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <MagneticButton
          href="#top"
          className="inline-flex h-10 w-10 items-center justify-center self-start rounded-full border border-border text-fg-muted transition-colors hover:border-accent hover:text-accent md:self-auto"
          aria-label="Back to top"
        >
          <ArrowUpIcon size={16} />
        </MagneticButton>
      </div>
      <div className="border-t border-border px-6 py-5">
        <p className="mx-auto max-w-6xl text-xs text-fg-subtle">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js and Motion.
        </p>
      </div>
    </footer>
  );
}
