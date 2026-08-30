"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRightIcon, DownloadSimpleIcon, GearSixIcon, MapPinIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { MagneticButton } from "@/components/magnetic-button";
import { profile } from "@/lib/data";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

export function Hero() {
  const reduce = useReducedMotion();

  const item = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] items-end overflow-hidden bg-terminal-bg"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/projects/ball-collection-robot/warman-robot-built.jpg"
        alt="The autonomous ball collection robot Abhinav built for the Monash Warman competition"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        loading="eager"
      />
      {/* Bottom-anchored navy scrim, tinted toward the cockpit background instead of neutral
          black, so real uploaded photography sits inside the same color world as the UI. */}
      <div className="absolute inset-0 bg-gradient-to-t from-terminal-bg via-terminal-bg/70 to-terminal-bg/10" />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,180,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,180,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div aria-hidden className="scanline" />
      <GearSixIcon
        aria-hidden
        weight="thin"
        className="gear-spin pointer-events-none absolute -right-16 -top-16 text-accent/15 md:-right-10 md:top-10"
        size={320}
      />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="hud-corners relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-40 md:pb-20"
      >
        <motion.p
          variants={item}
          className="data-readout flex flex-wrap items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-accent"
        >
          <MapPinIcon size={13} />
          {profile.location} — {profile.university}
        </motion.p>
        <motion.h1
          variants={item}
          className="display-tight mt-5 font-display text-[clamp(2.75rem,9vw,6.5rem)] font-semibold uppercase text-terminal-fg"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-4 font-display text-sm uppercase tracking-[0.12em] text-terminal-fg/70 md:text-base"
        >
          {profile.role}
        </motion.p>
        <motion.p
          variants={item}
          className="text-balance mt-6 max-w-[46ch] text-base leading-relaxed text-terminal-fg/80 md:text-lg"
        >
          {profile.heroTagline}
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/projects"
            className="btn-ghost inline-flex items-center gap-2 px-6 py-3 font-display text-sm uppercase tracking-[0.06em] text-accent"
          >
            View projects
            <ArrowDownRightIcon size={15} weight="bold" />
          </Link>
          <MagneticButton
            href={profile.resumeHref}
            download
            className="btn-ghost inline-flex items-center gap-2 px-6 py-3 font-display text-sm uppercase tracking-[0.06em] text-terminal-fg"
          >
            Download CV
            <DownloadSimpleIcon size={15} weight="bold" />
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
