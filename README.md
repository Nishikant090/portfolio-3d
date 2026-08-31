# Portfolio 3D — Nishikant Kumar

A single-page portfolio with a WebGL "cosmic" background (React Three Fiber): a
faceted crystal and a drifting starfield behind a clean content layout.

**Live:** _add your Render URL here after deploying_

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/Nishikant090/portfolio-3d)

## Stack

| | |
|---|---|
| Framework | React 19 + Vite 8 + TypeScript |
| 3D | three.js, @react-three/fiber, @react-three/drei |
| Animation | CSS scroll-driven animations (`animation-timeline`) — no JS animation library |
| Hosting | Render (static site) |

The 3D scene is code-split into its own chunk and lazy-loaded, so the page content
paints immediately. Everything degrades gracefully: no WebGL → CSS gradient
background; no `animation-timeline` support → content simply appears without the
reveal animation; `prefers-reduced-motion` is respected throughout.

Append `?nogl` to the URL to disable the WebGL scene (useful for debugging on
low-end devices).

## Local development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build locally
```

## Editing the content

Everything editable lives in [`src/data/profile.ts`](src/data/profile.ts):

- `profile` — name, role, headline, summary, About paragraphs, contact links
- `skillGroups` — the Skills section
- `projects` — the project cards (title, blurb, tags, repo URL)

Lines marked `TODO` are safe guesses to confirm or replace — in particular:

- **Contact email** — currently your public GitHub commit email. Change it if you
  want a different address on the site.
- **LinkedIn URL** and **résumé** — add `profile.links.linkedin`, and drop a PDF at
  `public/resume.pdf` then set `profile.links.resume = "/resume.pdf"`.
- **Project descriptions** — your repos had no descriptions on GitHub, so these are
  summarised from the repo names. Tighten them to match reality.
- **Location** — set `profile.location` to show it in the About card.

Visual theme tokens (colours, fonts, spacing) are CSS custom properties at the top
of [`src/index.css`](src/index.css).

## Deploying to Render

This repo includes [`render.yaml`](render.yaml), so you can deploy as a Blueprint,
or set it up manually as a **Static Site**:

- **Build command:** `npm ci && npm run build`
- **Publish directory:** `dist`
- **Rewrite rule:** `/*` → `/index.html` (Action: Rewrite)

Every push to the default branch triggers a redeploy.
