"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { profile } from "@/lib/data";

const BOOT_LINES = [
  "INIT PORTFOLIO.SYS",
  `LOAD PROFILE — ${profile.name.toUpperCase()}`,
  "4 PROJECTS INDEXED",
  "2 INTERNSHIPS LOGGED",
  "SYSTEMS NOMINAL",
];

const SESSION_KEY = "gate-passed";

// Runs only on the client (mounted via next/dynamic with ssr:false in layout.tsx) — the real
// page content is already in the server-rendered HTML underneath, so search engines and
// no-JS visitors see the actual site, never a locked gate.
export function Gate() {
  // Lazy init reads sessionStorage synchronously on mount (this component is client-only —
  // rendered via next/dynamic with ssr:false — so there's no hydration mismatch to worry
  // about) instead of flashing the gate visible and then hiding it a tick later in an effect.
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) !== "1";
    } catch {
      // sessionStorage unavailable (privacy mode etc.) — fall through and show the gate.
      return true;
    }
  });
  const [exiting, setExiting] = useState(false);
  const [linesShown, setLinesShown] = useState(0);
  const reduce = useReducedMotion();
  const enterRef = useRef<HTMLButtonElement>(null);

  // With reduced motion, skip the staggered reveal entirely and treat every line as shown —
  // computed at render time rather than pushed into state from an effect.
  const shownCount = reduce ? BOOT_LINES.length : linesShown;

  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  useEffect(() => {
    if (!visible || reduce) return;
    if (linesShown >= BOOT_LINES.length) return;
    const t = window.setTimeout(() => setLinesShown((n) => n + 1), 220);
    return () => window.clearTimeout(t);
  }, [visible, linesShown, reduce]);

  useEffect(() => {
    if (visible && shownCount >= BOOT_LINES.length) {
      enterRef.current?.focus();
    }
  }, [visible, shownCount]);

  function handleEnter() {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore
    }
    setExiting(true);
    window.setTimeout(() => setVisible(false), reduce ? 0 : 520);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site entry"
          initial={false}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.4, delay: reduce ? 0 : 0.15 } }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-terminal-bg"
        >
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(0,180,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,180,255,0.08) 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
          <motion.div
            aria-hidden
            initial={{ scaleY: 1 }}
            animate={exiting ? { scaleY: 0 } : { scaleY: 1 }}
            transition={{ duration: reduce ? 0 : 0.5, ease: [0.76, 0, 0.24, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute inset-0 bg-terminal-bg"
          />

          <motion.div
            animate={exiting ? { opacity: 0 } : { opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            className="hud-corners relative z-10 flex w-full max-w-lg flex-col items-center px-6 text-center"
          >
            <div className="w-full text-left font-mono text-[11px] uppercase tracking-[0.14em] text-accent sm:text-xs">
              {BOOT_LINES.map((line, i) => (
                <p
                  key={line}
                  className="py-[3px] transition-opacity duration-200"
                  style={{ opacity: i < shownCount ? 1 : 0 }}
                >
                  &gt; {line}
                </p>
              ))}
            </div>

            <h1 className="display-tight mt-8 font-display text-4xl uppercase text-terminal-fg sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-terminal-fg/60">
              {`// ${profile.role}`}
            </p>

            <button
              ref={enterRef}
              type="button"
              onClick={handleEnter}
              style={{
                opacity: shownCount >= BOOT_LINES.length ? 1 : 0,
                pointerEvents: shownCount >= BOOT_LINES.length ? "auto" : "none",
              }}
              className="btn-ghost mt-10 inline-flex items-center gap-3 px-8 py-3 font-display text-sm uppercase tracking-[0.1em] text-accent transition-opacity duration-300"
            >
              Enter Site
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
