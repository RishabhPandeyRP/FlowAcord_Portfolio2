# Flowacord — Marketing Site

Single-page marketing site for **Flowacord** (ALIGN. ACCELERATE. GROW.), the connected business technology platform for growing Indian enterprises. It covers FlowBiz, FlowHRMS and Tally integration.

## Stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript
- [Framer Motion](https://motion.dev) and [GSAP](https://gsap.com) for animation
- [lucide-react](https://lucide.dev) for icons
- Fonts: local **Neulis Alt** (`public/font`, loaded in `globals.css`), plus Geist and Poppins via `next/font`

> This Next.js version has breaking changes from older releases. Check `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script          | What it does                 |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the dev server         |
| `npm run build` | Build for production         |
| `npm run start` | Serve the production build   |

## Project layout

```
src/
  app/
    layout.tsx     Metadata, fonts, favicon
    page.tsx       The page: sections in order
    globals.css    Brand fonts, theme variables, shared styles
  components/      One file per page section, plus shared helpers
public/            Logo artboards, fonts, hero video and image
```

## Page sections

`src/app/page.tsx` renders these components in order:

1. `Hero`: hero and ticker strip
2. `ProblemSection`: disconnected systems
3. `ArchitectureSection`: the Flowacord ecosystem
4. `TallySection`: keep Tally, keep what works
5. `FlowBizSection`: operations and CRM suite
6. `FlowHrmsSection`: workforce and payroll suite
7. `ControlFreaksSection`: owner dashboard and AI intelligence
8. `AdoptionSection`: practical adoption
9. `IndustriesSection`: industry solutions
10. `VisionSection`: vision and brand philosophy
11. `FaqSection`: frequently asked questions
12. `WormholeCta`: final call to action
13. `Footer`

Shared helpers: `ButtonHoverEffect` (global button hover), `MotionWrappers` (fade, stagger, scale and counter animations) and `FlowacordLogo`.
