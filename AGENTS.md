# Tech Portfolio — Agent Instructions

Personal site for Bhuvan Shah. Live at [bhuvanshah.com](https://bhuvanshah.com) via GitHub Pages. Custom domain is `public/CNAME`.

This file is **repo facts**, not a design brief. Do not treat class names, colors, fonts, or motion in the codebase as rules you must preserve.

There is no required Cursor skill, rule, or subagent. Ignore `skills-lock.json` unless the user names a skill. Do not install community skills unasked.

## Stack

- React 18 + Vite 5
- JavaScript / JSX only in `src/` (no TypeScript)
- Tailwind CSS 3
- Framer Motion is the motion library in use
- `gsap` is in `package.json` and unused in `src/` right now
- react-scroll for in-page nav
- `@formspree/react` for the contact form
- react-icons / lucide-react

## Architecture

- Single-page app, scroll sections, **no React Router**
- No global store — local `useState` / `useRef` / `useEffect` only
- Copy and structured data live in `src/constants/index.js`. Do not hardcode portfolio copy in components.
- Current section order in `App.jsx`: About → Education → Experience → Projects → Contact
- There is **no Hero section** and **no Technologies section**
- Navbar labels: `about`, `education`, `experience`, `projects`, `contact`
- About nav target is section id `about-content` (`react-scroll` `offset={-80}`)
- Bottom dock: `src/components/Dock.jsx`

## Commands

```bash
npm run dev
npm run build
npm run lint
npm run preview
npm run deploy
```

## Assets

- Project images: `src/assets/projects/` (Vite static import from constants)
- Company logos: `src/assets/companies/` (register in `getCompanyLogo()`)
- Resume: `/Bhuvan%20Resume.pdf`
- Nested static demos under `public/` (`cjson/`, `trajectorycal/`, and others). Treat those as shipped apps.

## Leave alone unless asked

- `public/cjson/` internals
- `dist/`
- Unused npm dependencies
- Orphan components not mounted in `App.jsx` (`Loader.jsx`, `TerminalLoader.jsx`, `ScrollIndicator.jsx`)

## Before deploy

1. `npm run lint`
2. `npm run build`
3. `public/CNAME` is `bhuvanshah.com`
4. Resume and `/cjson/` still resolve
