"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CaretLeftIcon, CaretRightIcon, XIcon } from "@phosphor-icons/react";
import type { ProjectImage } from "@/lib/project-images";

type LightboxProps = {
  images: ProjectImage[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
};

export function Lightbox({ images, index, onClose, onNavigate }: LightboxProps) {
  const open = index !== null;
  const active = open ? images[index] : null;

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate(((index as number) + 1) % images.length);
      if (event.key === "ArrowLeft")
        onNavigate(((index as number) - 1 + images.length) % images.length);
    }

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, index, images.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {open && active && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-[100] flex flex-col bg-terminal-bg/96 p-4 md:p-10"
          onClick={onClose}
        >
          <div className="data-readout flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-terminal-fg">
            <span>
              {String(index! + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image"
              className="clip-chamfer flex h-9 w-9 items-center justify-center border border-accent/40 text-terminal-fg transition-colors hover:border-accent hover:bg-accent/10"
            >
              <XIcon size={16} weight="bold" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center py-4">
            {images.length > 1 && (
              <button
                type="button"
                aria-label="Previous image"
                onClick={(event) => {
                  event.stopPropagation();
                  onNavigate((index! - 1 + images.length) % images.length);
                }}
                className="clip-chamfer absolute left-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-accent/40 text-terminal-fg transition-colors hover:border-accent hover:bg-accent/10 md:left-4"
              >
                <CaretLeftIcon size={18} weight="bold" />
              </button>
            )}

            <motion.div
              key={active.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[76vh] max-w-[92vw] md:max-w-[80vw]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                className="max-h-[76vh] w-auto border border-accent/20 object-contain"
              />
            </motion.div>

            {images.length > 1 && (
              <button
                type="button"
                aria-label="Next image"
                onClick={(event) => {
                  event.stopPropagation();
                  onNavigate((index! + 1) % images.length);
                }}
                className="clip-chamfer absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-accent/40 text-terminal-fg transition-colors hover:border-accent hover:bg-accent/10 md:right-4"
              >
                <CaretRightIcon size={18} weight="bold" />
              </button>
            )}
          </div>

          <p
            onClick={(event) => event.stopPropagation()}
            className="mx-auto max-w-2xl text-center font-mono text-[11px] uppercase tracking-[0.14em] text-terminal-fg/70"
          >
            {active.caption}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
