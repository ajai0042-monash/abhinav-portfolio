import fs from "fs";
import path from "path";
import { readJpegSize } from "@/lib/jpeg-size";

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

type CaptionEntry = { alt?: string; caption?: string };

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg"]);
const PROJECTS_DIR = path.join(process.cwd(), "public", "projects");

function titleCaseFromFilename(filename: string) {
  const base = filename.replace(/\.[^.]+$/, "");
  return base
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Loads every image in `public/projects/<slug>/` for a project's gallery.
 *
 * To add a new photo to a project: drop the file straight into that folder — no code changes,
 * no rebuilding lib/data.ts. It shows up automatically, in filename order, with a caption
 * generated from the filename (e.g. `test-rig-closeup.jpg` becomes "Test Rig Closeup").
 *
 * For a real caption and better alt text, add an entry to that folder's `captions.json`
 * (create the file if it doesn't exist yet):
 *   { "test-rig-closeup.jpg": { "alt": "...", "caption": "..." } }
 * Images listed in captions.json are shown first, in the order they're listed there — that's
 * how the gallery's lead image is chosen. Anything not listed is appended after, alphabetically.
 */
export function getProjectImages(slug: string): ProjectImage[] {
  const dir = path.join(PROJECTS_DIR, slug);
  if (!fs.existsSync(dir)) return [];

  let captions: Record<string, CaptionEntry> = {};
  const captionsPath = path.join(dir, "captions.json");
  if (fs.existsSync(captionsPath)) {
    try {
      captions = JSON.parse(fs.readFileSync(captionsPath, "utf-8"));
    } catch {
      captions = {};
    }
  }

  const files = fs
    .readdirSync(dir)
    .filter((f) => IMAGE_EXTENSIONS.has(path.extname(f).toLowerCase()));

  const known = Object.keys(captions).filter((f) => files.includes(f));
  const unknown = files.filter((f) => !known.includes(f)).sort();
  const ordered = [...known, ...unknown];

  return ordered.map((filename) => {
    const buffer = fs.readFileSync(path.join(dir, filename));
    const size = readJpegSize(buffer) ?? { width: 1200, height: 800 };
    const entry = captions[filename];
    const label = entry?.caption ?? titleCaseFromFilename(filename);
    return {
      src: `/projects/${slug}/${filename}`,
      alt: entry?.alt ?? label,
      caption: label,
      width: size.width,
      height: size.height,
    };
  });
}
