"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

// Next.js remounts `template.tsx` on every navigation (unlike layout.tsx, which persists) —
// that gives every route its own entrance without needing App Router's unsupported route-exit
// animations.
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
