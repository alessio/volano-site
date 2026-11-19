# Volano

The Volano website: a shop window for innovation. Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Sections

- **Hero** with a full-screen looping video background
- **What this is** introducing the shop window concept
- **Case studies** covering the Volano stablecoin, the Vastra auction platform and the 2FA token protocol
- **The team** with photos and biographies of Alessio Treglia and Martin Worner
- **Footer**

## Requirements

- Node.js 18.18 or later (20 LTS recommended)
- npm, pnpm or yarn

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Production build

```bash
npm run build
npm run start
```

## Deployment

The project is a standard Next.js app and deploys without configuration to any Node-capable host.

- **Vercel:** import the repository or upload the folder. Framework preset: Next.js. No environment variables are required.
- **Netlify:** use the Next.js runtime, build command `npm run build`.
- **Docker or a VPS:** run `npm run build` then `npm run start`, serving on port 3000 behind your reverse proxy.
- **Static hosting:** not used by default. The site is fully static at build time, so you can add `output: "export"` to `next.config.mjs` if you need a static export. Note that the Google Fonts are loaded at build time through `next/font`, so no runtime requests are needed.

## Customising the content

All case study and team copy lives in one file:

- `data/content.ts` holds the `caseStudies` and `team` arrays. Edit the text there and the components update automatically.
- Team photos live in `public/team/`. Each team member's `photo` path points to a file there.

Other places to change:

- `components/Nav.tsx`, `components/Hero.tsx`, `components/WhatThisIs.tsx` and `components/Footer.tsx` hold the remaining copy and the company name.
- `app/layout.tsx` holds the page title and meta description.

## Replacing the background video

Replace `public/bg-video.mp4` with your own file, keeping the same name. For good performance:

- Keep the file under about 5 MB.
- Use H.264 MP4 encoding, 720p or 1080p, around 24 to 30 fps, with the audio track removed.
- A short loop of 10 to 20 seconds works well.

The file is served from `/bg-video.mp4`. The video is muted and autoplays on all modern browsers. A dark gradient veil sits above it to keep text legible.

## Colour and type

- Colours are defined in `tailwind.config.ts` under `theme.extend.colors`.
- Typefaces are loaded in `app/layout.tsx`: Instrument Serif (display), Space Grotesk (body) and JetBrains Mono (labels).

## Accessibility

- Motion is reduced for users who set the reduced-motion preference.
- Sections use landmark elements and labelled navigation.
- The background video is decorative and hidden from assistive technology.

## Project structure

```
app/
  layout.tsx          Root layout, fonts and metadata
  page.tsx            Home page composition
  globals.css         Tailwind layers and shared component classes
components/
  BackgroundVideo.tsx Fixed looping video with veil
  CaseStudies.tsx     Case study cards
  Footer.tsx          Site footer
  Hero.tsx            Landing hero
  Nav.tsx             Fixed navigation
  Reveal.tsx          Scroll reveal wrapper (client component)
  Team.tsx            Team cards
  WhatThisIs.tsx      Introduction and pillars
data/
  content.ts          Editable case study and team content
public/
  bg-video.mp4        Background video
  team/               Team photos
```

## Placeholders to complete before launch

- A third team member, if one is to be added. The team grid has two columns, so change `md:grid-cols-2` in `components/Team.tsx` if you add more people.
- Case study wording, which should be reviewed for technical accuracy
- Footer copyright text and any company legal details
