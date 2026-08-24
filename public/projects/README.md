# Adding project images

Each project has its own folder here, named by its slug (see `slug` in `lib/data.ts`):

```
public/projects/
  ball-collection-robot/
  captive-power-plant/
  pet-manufacturing-plant/
  plastic-bottle-shredder/
```

## To add a photo — no code changes needed

Drag a `.jpg` file straight into the right folder. That's it — reload the dev server (or
redeploy) and it appears in that project's gallery automatically, at the end of the lineup.
Its caption is generated from the filename (`test-rig-closeup.jpg` → "Test Rig Closeup").

## To give it a real caption

Open that folder's `captions.json` (it already exists in every project folder) and add an
entry:

```json
{
  "existing-image.jpg": { "alt": "...", "caption": "..." },
  "test-rig-closeup.jpg": { "alt": "Close-up of the test rig under load", "caption": "Test rig, under load" }
}
```

- `alt` is what screen readers announce — describe what's actually in the photo.
- `caption` is the short label shown on the site.
- Images listed in `captions.json` show first, **in the order you list them there** — the first
  one becomes the large lead image in the gallery. Anything not listed gets appended after,
  alphabetically.

## To start a new project

1. Add a new entry to the `projects` array in `lib/data.ts` (title, summary, bullets, tags, and
   a `slug` — pick a short kebab-case name, e.g. `"phone-mount"`).
2. Create `public/projects/<that-slug>/` and drop images in.
3. Optionally add `captions.json` there too.

No other file needs to change — the project page finds its images by slug automatically.
