# ASD International — Innovation for Your Health

A futuristic, motion-rich, full-stack pharmaceutical website for **ASD International Medical Requisites LLC**, designed using the [UI UX Pro Max design intelligence](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) reasoning rules for the **Healthcare / Pharmaceutical** category.

> Reference company: [asdinternationaluae.com](https://asdinternationaluae.com)

## Design system (auto-generated, pharma-tuned)

Following the UI UX Pro Max reasoning engine for healthcare/pharmacy products and the user's brief for a *"futuristic 3D motion-ful"* feel:

- **Pattern**: Hero-Centric + Trust & Authority + Feature-Rich Showcase
- **Style blend**: 3D & Hyperrealism · HUD / Sci-Fi FUI · Motion-Driven · Glassmorphism · Aurora UI
- **Color mood**: Deep medical navy (`#030712`, `#0F1A33`) anchored by electric cyan (`#1FCFFF`) and bio-mint (`#3DE6B0`) — explicitly **avoiding the "AI purple/pink" anti-pattern** flagged for healthcare in the skill ruleset.
- **Typography**: `Space Grotesk` (display) + `Inter` (body) + `JetBrains Mono` (HUD readouts) — modern, scientific, trustworthy.
- **Effects**: 200–300 ms transitions, parallax DNA helix, capsule micro-3D, holographic borders, animated grid drift, magnetic CTAs.
- **Accessibility**: respects `prefers-reduced-motion`, focus-visible rings, semantic HTML, WCAG-AA contrast.

## Tech stack

| Layer | Tech |
|------|------|
| Framework | Next.js 14 (App Router), TypeScript |
| Styling | Tailwind CSS, custom keyframes, glassmorphism + holographic borders |
| 3D | three.js + `@react-three/fiber` + `@react-three/drei` |
| Motion | `framer-motion` |
| Icons | `lucide-react` (no emoji icons — UI UX Pro Max compliance) |
| Backend | Next.js API routes (`/api/products`, `/api/products/[slug]`, `/api/contact`, `/api/newsletter`) |

## Sections

1. **Navbar** — sticky, scroll-aware, glassmorphic.
2. **Hero** — 3D animated DNA double helix with orbiting molecules and HUD readouts (bio-availability, sustained release, batch QC).
3. **Aims & Values** — three pillars with iconography: Advanced Formulation, Rigorous Testing, Proven Results.
4. **Featured Products** — 3D capsule scene + interactive carousel for ASD SUSTAINED VIT, Zinco Q10, INPRO. Plus a full catalogue grid (ASD Iron, Magnesium, Carniplex, Magneflex).
5. **Stats** — animated counters: countries served, products, patients helped, quality.
6. **Partners** — infinite-scroll marquee of distribution partners across the GCC.
7. **Contact** — full validated form, contact details (Abu Dhabi HQ, phone, email).
8. **Footer** — quarterly research digest signup (live API), site map, legal.

## API endpoints

| Method | Path | Purpose |
|------|------|---------|
| GET | `/api/products` | List all products |
| GET | `/api/products/[slug]` | Single product detail |
| POST | `/api/contact` | Submit a contact form (server-side validation) |
| POST | `/api/newsletter` | Subscribe to the research digest |

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

Build & start:

```bash
npm run build
npm run start
```

## Project structure

```
src/
├── app/
│   ├── api/
│   │   ├── contact/route.ts
│   │   ├── newsletter/route.ts
│   │   ├── products/route.ts
│   │   └── products/[slug]/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   ├── sections/   # Navbar, Hero, Values, Products, Stats, Partners, Contact, Footer
│   ├── three/      # DnaHelix, PillScene
│   └── ui/         # Button, Counter, SectionHeading
└── lib/
    ├── products.ts
    └── site.ts
```

## Credits

- Design intelligence — [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) by NextLevelBuilder. Recommendations were applied per the skill's reasoning engine for the Healthcare/Pharmacy category, with anti-patterns explicitly avoided. Content was rephrased for compliance with licensing restrictions.
- Reference company — ASD International Medical Requisites LLC, Abu Dhabi.
