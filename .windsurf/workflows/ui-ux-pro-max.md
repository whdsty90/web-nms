---
description: "UI/UX design intelligence for web and mobile. Use when building, designing, reviewing, or improving any UI/UX - landing pages, dashboards, apps, components. Includes 67 styles, 161 color palettes, 57 font pairings, 99 UX guidelines, 25 chart types, 15 tech stacks. Actions: build, create, design, implement, review, fix, improve UI/UX."
---

# UI/UX Pro Max - Design Intelligence

Comprehensive design guide for web and mobile applications. Contains 67+ styles, 161 color palettes, 57 font pairings, 161 product types with reasoning rules, 99 UX guidelines, and 25 chart types across 15 technology stacks.

**Skill data location:** `.windsurf/skills/ui-ux-pro-max/`

## When to Apply

**Must Use:**
- Designing new pages (Landing Page, Dashboard, Admin, SaaS, Mobile App)
- Creating or refactoring UI components
- Choosing color schemes, typography, spacing, layout
- Reviewing UI code for UX, accessibility, visual consistency
- Implementing navigation, animations, responsive behavior

**Skip:** Pure backend, API/database design, DevOps, non-visual scripts.

## Workflow

### Step 1: Analyze User Requirements

Extract from user request:
- **Product type**: SaaS, e-commerce, portfolio, healthcare, beauty, fintech, etc.
- **Target audience**: Consumer, enterprise, age group, usage context
- **Style keywords**: playful, vibrant, minimal, dark mode, content-first, etc.
- **Stack**: React, Next.js, Vue, Svelte, HTML+Tailwind, etc.

### Step 2: Generate Design System (REQUIRED)

**Always start with `--design-system`** for comprehensive recommendations:

```bash
python3 .windsurf/skills/ui-ux-pro-max/scripts/search.py "<product_type> <industry> <keywords>" --design-system [-p "Project Name"]
```

Example:
```bash
python3 .windsurf/skills/ui-ux-pro-max/scripts/search.py "beauty spa wellness" --design-system -p "Serenity Spa"
```

**To persist design system for cross-session use:**
```bash
python3 .windsurf/skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system --persist -p "Project Name"
```

### Step 3: Supplement with Detailed Searches (as needed)

```bash
python3 .windsurf/skills/ui-ux-pro-max/scripts/search.py "<keyword>" --domain <domain> [-n <max_results>]
```

| Need | Domain | Example |
|------|--------|---------|
| Product type patterns | `product` | `--domain product "entertainment social"` |
| Style options | `style` | `--domain style "glassmorphism dark"` |
| Color palettes | `color` | `--domain color "fintech professional"` |
| Font pairings | `typography` | `--domain typography "elegant luxury"` |
| Chart types | `chart` | `--domain chart "real-time dashboard"` |
| UX best practices | `ux` | `--domain ux "animation accessibility"` |
| Google Fonts | `google-fonts` | `--domain google-fonts "sans serif popular"` |
| Landing patterns | `landing` | `--domain landing "hero social-proof"` |

### Step 4: Stack Guidelines

```bash
python3 .windsurf/skills/ui-ux-pro-max/scripts/search.py "<keyword>" --stack <stack-name>
```

Available stacks: react, nextjs, vue, nuxtjs, svelte, astro, html-tailwind, shadcn, angular, laravel, react-native, flutter, swiftui, jetpack-compose, threejs

## Priority Rules (follow 1→10)

| Priority | Category | Impact |
|----------|----------|--------|
| 1 | Accessibility | CRITICAL — Contrast 4.5:1, alt text, keyboard nav, aria-labels |
| 2 | Touch & Interaction | CRITICAL — Min 44×44px, loading feedback, cursor-pointer |
| 3 | Performance | HIGH — WebP/AVIF, lazy loading, CLS < 0.1 |
| 4 | Style Selection | HIGH — Match product type, SVG icons (no emoji) |
| 5 | Layout & Responsive | HIGH — Mobile-first, viewport meta, no horizontal scroll |
| 6 | Typography & Color | MEDIUM — Base 16px, line-height 1.5, semantic tokens |
| 7 | Animation | MEDIUM — 150-300ms, transform/opacity only, reduced-motion |
| 8 | Forms & Feedback | MEDIUM — Visible labels, error near field, progressive disclosure |
| 9 | Navigation | HIGH — Bottom nav ≤5, predictable back, deep linking |
| 10 | Charts & Data | LOW — Legends, tooltips, accessible colors |

## Pre-Delivery Checklist

- [ ] No emojis as icons (use SVG: Heroicons/Lucide)
- [ ] cursor-pointer on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Text contrast 4.5:1 minimum (light and dark mode)
- [ ] Focus states visible for keyboard navigation
- [ ] prefers-reduced-motion respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] Touch targets ≥44×44px
- [ ] Safe area respected (mobile)
- [ ] All meaningful images/icons have alt text / aria-labels

## Additional Sub-Skills

Located in `.windsurf/skills/`:
- **design/** — Logo, CIP, slides, banners, icons, social photos
- **brand/** — Brand voice, visual identity, messaging frameworks
- **banner-design/** — Social media, ads, web, print banners
- **design-system/** — Design tokens, component specs, CSS variables
- **ui-styling/** — shadcn/ui, Tailwind CSS, canvas-based designs
- **slides/** — HTML presentations with Chart.js
