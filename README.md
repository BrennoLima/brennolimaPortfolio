# brennolima.com

Brenno Lima's portfolio: an illustrated scene where a living version of Brenno reacts to visitors. His eyes follow the cursor, he blinks, strikes a pose for each section, talks in speech bubbles, dozes off when the page is idle and hops when poked. The six floating icons are the menu; clicking one clears the scene and the icon flies into the section's header.

Built with React, React Router (framework mode, pre-rendered), Tailwind CSS and GSAP. It's a static site with no back end.

## Getting started

Requires Node 20 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # static site in build/client
npm run preview    # serve the production build locally
```

## Editing content

Everything the site says lives in [`app/content.ts`](app/content.ts): bio, experience, projects, education, skills, contact links and the character's speech bubble lines. Entries marked `UPDATE` are still from 2020.

To offer a résumé, put the PDF in `public/` (for example `public/resume.pdf`) and set `profile.resumeUrl` to `'/resume.pdf'`. The download button on the About page appears automatically.

Section labels, page descriptions and where each icon floats are in [`app/sections.ts`](app/sections.ts).

## How it's put together

| Path | What it does |
| --- | --- |
| `app/scene/Scene.tsx` | Persistent layout and the URL-driven transition controller |
| `app/scene/transitions.ts` | Orbit scatter, gather and bobbing animations |
| `app/character/controls.ts` | The character's gaze, blinking, breathing, poses, speech, dozing and pokes |
| `app/art/` | The original illustrations as React components; `BrennoArt` is split into named `data-part` groups |
| `app/panels/` | One component per section |
| `public/service-worker.js` | Removes the caching service worker the 2020 site installed |

Animations fall back to simple fades when the visitor has "reduce motion" turned on.

## Deploying

`npm run build` writes a static site to `build/client`. Each section is pre-rendered to its own `index.html` (`/about/index.html` and so on), so any static host works. Configure the host to serve `__spa-fallback.html` for unknown paths so the "not found" page renders, for example with a Netlify `_redirects` file:

```
/*    /__spa-fallback.html   404
```

The social preview image is `public/og.png`.
