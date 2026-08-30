"use client";

import { useEffect, useRef, useState } from "react";
import { CaretLeftIcon, CaretRightIcon, MagnifyingGlassPlusIcon } from "@phosphor-icons/react";
import { Lightbox } from "@/components/lightbox";
import type { ProjectImage } from "@/lib/project-images";

// Renders as a single-image carousel (fixed-height viewport, prev/next arrows, a counter, and a
// thumbnail strip that scrolls rather than grows) so the gallery stays the same size no matter
// how many photos a project folder ends up with — CSS Grid items default to `min-width: auto`,
// so without `min-w-0` on this component's own root (belt-and-braces alongside the min-w-0 on its
// grid-column wrapper in app/projects/[slug]/page.tsx) an unwrapped-off row of thumbnails would
// otherwise force the whole grid track wider than the viewport instead of scrolling in place.
export function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const [current, setCurrent] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const thumbRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    thumbRefs.current[current]?.scrollIntoView({
      behavior: "smooth",
      inline: "nearest",
      block: "nearest",
    });
  }, [current]);

  if (images.length === 0) return null;
  const active = images[current];

  function goTo(index: number) {
    setCurrent(((index % images.length) + images.length) % images.length);
  }

  return (
    <div className="hud-corners min-w-0 border border-border bg-bg-inset">
      <div className="group/hero relative h-72 w-full overflow-hidden border-b border-border bg-bg-inset sm:h-96 md:h-[28rem]">
        <button
          type="button"
          onClick={() => setLightboxIndex(current)}
          aria-label={`Open full view of ${active.caption}`}
          className="absolute inset-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={active.src}
            src={active.src}
            alt={active.alt}
            width={active.width}
            height={active.height}
            className="absolute inset-0 h-full w-full object-contain p-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/hero:scale-[1.03]"
            loading="eager"
          />
        </button>

        {images.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => goTo(current - 1)}
              className="btn-ghost absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-bg-inset text-fg"
            >
              <CaretLeftIcon size={16} weight="bold" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => goTo(current + 1)}
              className="btn-ghost absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center bg-bg-inset text-fg"
            >
              <CaretRightIcon size={16} weight="bold" />
            </button>
            <span className="data-readout absolute right-3 top-3 bg-accent px-2 py-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-on-accent">
              {String(current + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
          </>
        )}

        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-terminal-bg/85 px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-terminal-fg">
          {active.caption}
          <MagnifyingGlassPlusIcon size={13} weight="bold" className="shrink-0" />
        </span>
      </div>

      {images.length > 1 && (
        <div className="flex items-stretch gap-[2px] overflow-x-auto bg-border p-[2px]">
          {images.map((image, i) => (
            <button
              key={image.src}
              ref={(el) => {
                thumbRefs.current[i] = el;
              }}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${image.caption}`}
              aria-current={i === current}
              className={`group/thumb relative h-24 shrink-0 overflow-hidden bg-bg-elevated transition-opacity md:h-28 ${
                i === current ? "opacity-100 ring-2 ring-inset ring-accent" : "opacity-60 hover:opacity-100"
              }`}
              style={{ aspectRatio: `${image.width} / ${image.height}` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                title={image.caption}
                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/thumb:scale-110"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}

      <Lightbox
        images={images}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}
