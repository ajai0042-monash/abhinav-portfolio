# Abhinav Jain — Portfolio

A personal portfolio site built with Next.js (App Router), Tailwind CSS v4, and Motion.

## What's inside

- **Next.js 16** with the App Router and React Server Components
- **Tailwind CSS v4** for styling, with a light/dark theme toggle (persisted in `localStorage`)
- **Motion** (`motion/react`) for scroll reveals, magnetic buttons, a spotlight hover on project
  cards, and a scroll-spy navigation bar
- **Geist Sans / Geist Mono** fonts, self-hosted via the `geist` package (no external font
  requests at build or runtime)
- **Phosphor Icons** for all iconography

All copy on the site (experience, projects, skills, education, contact details) comes from a
single file: `lib/data.ts`. Edit that file to update the content, everything else re-flows
automatically.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

Open `lib/data.ts` and edit the exported objects:

- `profile` — name, role, location, contact details, hero summary and stat
- `experience` — one entry per role, newest first
- `projects` — one entry per project
- `skillGroups` — skills grouped into three clusters
- `education` — one entry per institution
- `navLinks` — the section links in the header/footer

Project and hero images are real photos and CAD/report figures pulled from Abhinav's internship
reports and competition submissions, stored in `public/projects/`. Each project in `lib/data.ts`
has an `images` array (first image is the hero, the rest render as a thumbnail strip) — add more
by dropping a file in `public/projects/` and adding an entry with `src`, `alt`, and `caption`.

## Deploying to Vercel

1. Push this project to a GitHub (or GitLab/Bitbucket) repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no configuration needed. Click **Deploy**.

Or from the command line:

```bash
npm install -g vercel
vercel
```

Every subsequent push to your default branch redeploys automatically once the project is linked.

## Notes

- Dark mode respects the visitor's system preference on first visit, then remembers their choice.
- Motion is disabled/reduced automatically for visitors with `prefers-reduced-motion` enabled.
- No backend or database — the contact section links directly to `mailto:`, `tel:`, and LinkedIn.
