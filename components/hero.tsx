"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDownRightIcon, DownloadSimpleIcon, MapPinIcon } from "@phosphor-icons/react";
import { useRef } from "react";
import { MagneticButton } from "@/components/magnetic-button";
import { profile } from "@/lib/data";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);

  const item = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const } },
  };

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-16">
      <div className="blueprint-grid pointer-events-none absolute inset-0 -z-10 opacity-[0.35] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-16 md:pb-28 md:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <motion.div initial="hidden" animate="visible" variants={container}>
          <motion.p
            variants={item}
            className="flex items-center gap-1.5 font-mono text-xs text-fg-subtle"
          >
            <MapPinIcon size={13} />
            {profile.location} · {profile.university}
          </motion.p>

          <motion.h1
            variants={item}
            className="text-balance mt-5 text-4xl font-medium leading-[1.05] tracking-tight text-fg md:text-6xl"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="text-balance mt-5 max-w-[46ch] text-base leading-relaxed text-fg-muted md:text-lg"
          >
            {profile.heroTagline} Fourth-year Mechanical Engineering student at Monash, with
            internships across PET manufacturing and power generation.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-fg transition-transform"
            >
              View projects
              <ArrowDownRightIcon size={15} weight="bold" />
            </MagneticButton>
            <MagneticButton
              href={profile.resumeHref}
              download
              className="inline-flex items-center gap-2 rounded-full border border-border-strong px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
            >
              Download CV
              <DownloadSimpleIcon size={15} weight="bold" />
            </MagneticButton>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          <motion.div
            style={{ y: imageY }}
            className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/projects/warman-robot-built.jpg"
              alt="The autonomous ball collection robot Abhinav built for the Monash Warman competition"
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute -bottom-6 -left-4 w-[76%] rounded-2xl border border-border bg-bg-elevated p-4 shadow-[0_18px_40px_-18px_hsl(var(--shadow-color)/0.35)] sm:w-64"
          >
            <p className="font-mono text-2xl font-medium tracking-tight text-fg">
              {profile.heroStat.value}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-fg-muted">{profile.heroStat.label}</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
