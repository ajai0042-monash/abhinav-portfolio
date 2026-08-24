"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRightIcon, DownloadSimpleIcon, MapPinIcon } from "@phosphor-icons/react";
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
    <section id="top" className="relative flex min-h-[100dvh] items-end overflow-hidden bg-fg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/projects/ball-collection-robot/warman-robot-built.jpg"
        alt="The autonomous ball collection robot Abhinav built for the Monash Warman competition"
        className="absolute inset-0 h-full w-full object-cover opacity-80"
        loading="eager"
      />
      {/* Bottom-anchored scrim: a pragmatic adaptation for real uploaded photography, which
          can't be individually re-graded the way the reference system's own photography is. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={container}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-16 pt-40 md:pb-20"
      >
        <motion.p
          variants={item}
          className="flex flex-wrap items-center gap-1.5 font-display text-xs uppercase tracking-[0.14em] text-white/70"
        >
          <MapPinIcon size={13} />
          {profile.location} — {profile.university}
        </motion.p>
        <motion.h1
          variants={item}
          className="display-tight mt-5 font-display text-[clamp(2.75rem,9vw,6.5rem)] font-semibold uppercase text-white"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-4 font-display text-sm uppercase tracking-[0.12em] text-white/70 md:text-base"
        >
          {profile.role}
        </motion.p>
        <motion.p
          variants={item}
          className="text-balance mt-6 max-w-[46ch] text-base leading-relaxed text-white/80 md:text-lg"
        >
          {profile.heroTagline}
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/projects"
            className="btn-ghost inline-flex items-center gap-2 px-6 py-3 font-display text-sm uppercase tracking-[0.06em] text-white"
          >
            View projects
            <ArrowDownRightIcon size={15} weight="bold" />
          </Link>
          <MagneticButton
            href={profile.resumeHref}
            download
            className="btn-ghost inline-flex items-center gap-2 px-6 py-3 font-display text-sm uppercase tracking-[0.06em] text-white"
          >
            Download CV
            <DownloadSimpleIcon size={15} weight="bold" />
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  );
}
