import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { SkillsExplorer } from "@/components/skills-explorer";
import { projects } from "@/lib/data";
import { getProjectImages } from "@/lib/project-images";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "The stack behind the projects and internships above, grouped by where it shows up — click a skill to see which project used it.",
};

export default function SkillsPage() {
  // Cover images live on disk (read via lib/project-images, which uses Node's `fs`), so they're
  // resolved here on the server and handed to the client-side explorer as plain data.
  const covers = Object.fromEntries(
    projects.map((project) => {
      const cover = getProjectImages(project.slug)[0];
      return [project.slug, cover ? { src: cover.src, alt: cover.alt } : null];
    })
  );

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <PageHeader eyebrow="TOOLKIT" title="Skills & tools">
        The stack behind the projects and internships, grouped by where it shows up in the
        workflow. Click a skill to see which project it was actually used on.
      </PageHeader>

      <div className="mt-14">
        <Suspense fallback={null}>
          <SkillsExplorer covers={covers} />
        </Suspense>
      </div>
    </div>
  );
}
