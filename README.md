# ASD International — Innovation for Your Health

A futuristic, motion-rich, full-stack pharmaceutical website for **ASD International Medical Requisites LLC**, designed using the [UI UX Pro Max design intelligence](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) reasoning rules for the **Healthcare / Pharmaceutical** category.

> Reference company: [asdinternationaluae.com](https://asdinternationaluae.com)

## Brand-aligned design system

The palette is derived directly from the official ASD logo. Sampling the
mark gave two exact dominant colors:

| Role | Hex | Source |
|------|-----|--------|
| `brand-600` (primary) | `#0054A8` | Logo blue (~75% of the mark) |
| `leaf-500` (secondary) | `#24783C` | Logo green (~25% of the mark) |
| `ink-50` background | `#F7FAFD` | Clinical near-white |
| `ink-900` text | `#0E1626` | High-contrast deep ink |

UI UX Pro Max recommendations applied for the Healthcare/Pharmacy category:

- **Pattern**: Hero-Centric + Trust & Authority + Feature-Rich Showcase
- **Style blend**: 3D & Hyperrealism · HUD/Sci-Fi FUI · Motion-Driven · Glassmorphism · Aurora UI
- **Typography**: Space Grotesk (display) · Inter (body) · JetBrains Mono (HUD)
- **Effects**: 200–300 ms transitions, animated DNA helix, capsule micro-3D, holographic borders, animated grid drift
- **Anti-patterns avoided**: no AI-purple/pink, no emoji icons, no medical illustrations of needles
- **Accessibility**: respects `prefers-reduced-motion`, focus-visible rings, semantic HTML, WCAG-AA contrast

## Pages

| Route | Type | What's there |
|------|------|------|
| `/` | Static | Hero (3D DNA + HUD), Aims & Values, Featured Products carousel, Stats, Partners, Contact (with **Google Maps embed**), Footer |
| `/products` | Static | Searchable + category-filterable catalogue grid for all 11 products |
| `/products/[slug]` | SSG | Per-product page with hero image, ingredients (name + amount), dosage, key benefits, related products. Pre-rendered for all 11 slugs at build time. |
| `/api/products` | Edge | List all products |
| `/api/products/[slug]` | Edge | Single product detail |
| `/api/contact` | Edge | Server-validated contact form submission |
| `/api/newsletter` | Edge | Newsletter signup |

## Product catalogue

Eleven real ASD International products, with the original copy rephrased for
licensing compliance and the factual content (ingredients, dosages,
indications) preserved:

1. **ASD SUSTAINED VIT** — 20 vitamins & minerals · sustained-release
2. **Zinco Q10** — Patent dual-defense formula · Zinc + CoQ10
3. **INPRO** — Lactoferrin + Hyaluronic Acid suppository
4. **ASD IRON** — Liposomal & nano-tech iron
5. **ASD CHELAZEN** — Iron bisglycinate · chelated, well-tolerated
6. **ASD Semifer 10 mg** — Liposomal iron for preterm infants & young children
7. **ASD Semifer 14 mg** — Liposomal iron for children & adolescents
8. **ASD Semifer 40 mg** — Liposomal iron for adults
9. **ASD MAGNESIUM** — First liposomal magnesium in the UAE · 400 mg
10. **ASD MAGNEFLEX** — Magnesium glycerophosphate · gentle, well-absorbed
11. **ASD CARNIPLEX** — L-Carnitine 600 mg · energy & fertility

All product imagery is hosted locally under `public/img/`.

## Tech stack

| Layer | Tech |
|------|------|
| Framework | Next.js 14 (App Router), TypeScript |
| Styling | Tailwind CSS, custom keyframes, glassmorphism + holographic borders |
| 3D | three.js + `@react-three/fiber` + `@react-three/drei` |
| Motion | `framer-motion` |
| Icons | `lucide-react` |
| Backend | Next.js API routes |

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
│   ├── products/
│   │   ├── [slug]/page.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components/
│   ├── products/   # ProductsGrid, ProductCard
│   ├── sections/   # Navbar, Hero, Values, Products, Stats, Partners, Contact, Footer
│   ├── three/      # DnaHelix, PillScene
│   └── ui/         # Button, Counter, Logo, SectionHeading
└── lib/
    ├── products.ts
    └── site.ts
```

## Credits

- Design intelligence — [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) by NextLevelBuilder. Recommendations were applied per the skill's reasoning engine for the Healthcare/Pharmacy category, with anti-patterns explicitly avoided. Content was rephrased for compliance with licensing restrictions.
- Reference company — ASD International Medical Requisites LLC, Abu Dhabi.
