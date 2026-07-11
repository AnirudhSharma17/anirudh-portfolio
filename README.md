# Anirudh Sharma — Premium AI Portfolio

A production-ready personal portfolio built with Next.js 15 (App Router), React 19,
TypeScript, and Tailwind CSS v4 — styled with aurora gradients, glassmorphism, and
an AI-inspired particle background.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4
- Framer Motion (entrance/staggered animations, tilt cards, magnetic buttons)
- GSAP (installed and ready — see `Notes` below)
- Lenis (smooth scrolling)
- `@tsparticles` (AI-inspired particle background)
- next-themes (dark mode by default, light mode toggle)
- Zod + React Hook Form (contact form validation)
- Lucide Icons + React Icons
- `cmdk` (Command Palette, Ctrl/Cmd+K)
- `qrcode.react` (resume QR code)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm run start
```

Deploys directly to Vercel with zero config — just import the repo.

## Project structure

```
app/                 Routes, layout, metadata, sitemap.xml, robots.txt, /api/contact
components/
  ui/                Reusable primitives (Button, Card, Badge, Input, Textarea)
  effects/           Aurora background, particles, spotlight, custom cursor,
                     scroll progress, command palette, tilt/magnetic effects,
                     animated counters, scroll-reveal wrappers, theme provider
  layout/            Navbar, Footer
  sections/          Hero, About, Skills, Education, Experience, Projects,
                     GitHub stats, Certifications, Achievements, Contact
data/                Typed content: personal info, skills, projects, timeline
hooks/               useTypingAnimation, useActiveSection
lib/                 cn() class merge helper, formatting utilities
types/                Shared TypeScript interfaces
public/              Static assets (add resume.pdf and og-image.png here)
```

## Things to plug in before going live

1. **Resume** — drop your real file at `public/resume.pdf`. The download button,
   preview modal, and QR code already point at it.
2. **Open Graph image** — add `public/og-image.png` (1200×630) referenced in
   `app/layout.tsx` metadata.
3. **Contact form delivery** — `app/api/contact/route.ts` validates submissions
   with Zod and logs them, but no email provider is wired up yet. Plug in
   [Resend](https://resend.com), Nodemailer + SMTP, or another provider inside
   that route to actually deliver messages.
4. **Domain** — replace `https://anirudhsharma.dev` in `app/layout.tsx`,
   `app/sitemap.ts`, and `app/robots.ts` with your real domain once deployed.
5. **Project images** — project cards currently use gradient art (no external
   image dependency). Swap in real screenshots by adding an `<Image>` inside
   each card in `components/sections/projects.tsx` if you'd like.
6. **GitHub stats** — the GitHub section renders live images from
   github-readme-stats.vercel.app and ghchart.rshah.org for your username
   (`AnirudhSharma17`). These are third-party public services, not a private
   API key integration — swap them for the GitHub REST API if you want
   first-party data.

## Notes on scope

This build covers every section and premium feature listed in the brief —
hero with typing animation, animated aurora/particle backgrounds, mouse
spotlight, glassmorphism cards, gradient-bordered skill cards, animated
timeline, project search/filter with tilt cards, GitHub stats, certifications,
achievements, a validated contact form, command palette, custom cursor,
scroll progress, Lenis smooth scroll, theme toggle, loading screen, and full
SEO metadata (Open Graph, Twitter Card, sitemap, robots).

Two things were intentionally simplified to keep the codebase lean and fast:

- **React Three Fiber** was left out of the dependency tree — the brief said
  to use it "only where beneficial," and the aurora/particle/gradient system
  already carries the AI-inspired visual language without the extra 3D scene
  overhead. It's straightforward to add a hero-section 3D piece later if
  wanted.
- **shadcn/ui** primitives (`Button`, `Card`, `Badge`, `Input`) were
  hand-rolled in the same style rather than pulling in the full Radix-based
  shadcn CLI, to avoid a heavier dependency tree for a handful of components.
  They follow the same API shape, so swapping in true shadcn components later
  is a drop-in change.

Everything else — including `npm install && npm run dev` — has been tested
and runs clean with a passing production build.
