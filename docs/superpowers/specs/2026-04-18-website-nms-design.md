# CV Netizen Media Solusindo — Website Design Spec

## Overview

Company profile website for **CV Netizen Media Solusindo**, an IT consulting firm offering infrastructure, sysadmin, cybersecurity, web development, and cloud administration services. The website must balance **professional credibility** with **active lead generation**.

## Goals

1. **Credibility** — Establish trust through portfolio, testimonials, team showcase, and certifications
2. **Lead generation** — Convert visitors into consultation requests via strategic CTAs, contact forms, and WhatsApp integration
3. **SEO** — Rank for IT consulting-related keywords in Indonesia
4. **Extensibility** — Support future features: client portal, ticketing system, invoicing

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Framework | Next.js 14+ (App Router, TypeScript) |
| CMS | Payload CMS 3.x (self-hosted, TypeScript-native) |
| UI Library | Tailwind CSS + shadcn/ui |
| Icons | Lucide Icons (SVG) |
| Fonts | Poppins (heading) + Open Sans (body) |
| Database | PostgreSQL |
| Animation | Framer Motion |
| Form Handling | React Hook Form + Zod validation |
| Email | Resend (primary, API-based) with Nodemailer fallback |
| Deployment | Vercel (frontend) + VPS Docker (Payload CMS + PostgreSQL) |

## Design System

> **Source of Truth:** `design-system/cv-netizen-media-solusindo/MASTER.md`
> **Per-page overrides:** `design-system/cv-netizen-media-solusindo/pages/[page].md`

### Color Palette

| Token | Value | Purpose |
|-------|-------|---------||
| `--color-primary` | `#1E3A8A` | Navy — professional authority |
| `--color-on-primary` | `#FFFFFF` | Text on primary |
| `--color-secondary` | `#1E40AF` | Blue — supporting elements |
| `--color-accent` | `#B45309` | Gold/amber — CTA buttons, trust accents |
| `--color-background` | `#F8FAFC` | Cool white — clean background |
| `--color-foreground` | `#0F172A` | Near-black — body text |
| `--color-muted` | `#E9EEF5` | Subtle backgrounds |
| `--color-border` | `#CBD5E1` | Card/section borders |
| `--color-destructive` | `#DC2626` | Error states |
| `--color-ring` | `#1E3A8A` | Focus ring color |

**Color Notes:** Authority navy + trust gold. Navy conveys professionalism, gold CTA conveys premium trust.

### Style: Trust & Authority

- Clean, credential-focused design
- Certificates/badges displayed, expert credentials, case studies with metrics
- Security badges, industry recognition, before/after comparisons
- Performance: Excellent | Accessibility: WCAG AAA target
- **Avoid:** Playful design, hidden credentials, AI purple/pink gradients, emojis as icons

### Typography

- **Heading:** Poppins (400–700) — modern, professional
- **Body:** Open Sans (300–700) — clean, approachable
- **Scale:** 14 / 16 / 18 / 24 / 32 / 48px
- **Line height:** 1.5–1.75 for body
- **Weight hierarchy:** Bold headings (600–700), Regular body (400), Medium labels (500)
- **Google Fonts:** `@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap')`

### Spacing System (8dp base)

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 4px / 0.25rem | Tight gaps |
| `--space-sm` | 8px / 0.5rem | Icon gaps, inline spacing |
| `--space-md` | 16px / 1rem | Standard padding |
| `--space-lg` | 24px / 1.5rem | Section padding |
| `--space-xl` | 32px / 2rem | Large gaps |
| `--space-2xl` | 48px / 3rem | Section margins |
| `--space-3xl` | 64px / 4rem | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

### Component Specs

**Primary Button (CTA):**
- Background: `#B45309` (gold/amber), text: white
- Padding: 12px 24px, border-radius: 8px, font-weight: 600
- Hover: opacity 0.9, translateY(-1px), transition 200ms ease
- Loading state: disabled + spinner, prevent double-click

**Secondary Button:**
- Background: transparent, border: 2px solid `#1E3A8A`
- Same padding/radius/transition as primary

**Cards:**
- Background: `#F8FAFC`, border-radius: 12px, padding: 24px
- Shadow: `--shadow-md`, hover: `--shadow-lg` + translateY(-2px)
- Use shadcn/ui compound pattern: `<Card><CardHeader><CardTitle>`

**Inputs:**
- Padding: 12px 16px, border: 1px solid `#E2E8F0`, radius: 8px
- Focus: border-color `#1E3A8A` + 3px focus ring
- Min height: 48px (touch-friendly)

### Effects & Animation

- Badge hover effects, metric pulse animations
- Smooth stat reveal (counter animation on scroll)
- Page transitions via Framer Motion
- Duration: 150–300ms micro-interactions, ≤400ms complex transitions
- Easing: ease-out for enter, ease-in for exit
- Exit animations 60–70% of enter duration
- **Must respect** `prefers-reduced-motion`
- Stagger list items by 30–50ms per item
- No blocking animations — UI stays interactive

### shadcn/ui Guidelines

- Use CSS variables for colors in `:root` and `.dark` (never hardcode hex in components)
- Use `bg-primary text-primary-foreground` pattern (not `bg-blue-500`)
- Prefer compound components (`Card + CardHeader + CardContent`)
- Support dark mode via `.dark` class styles

### Next.js Specific Guidelines

- Use App Router (`app/` directory, not `pages/`)
- Server Components by default — only add `'use client'` when needed (interactivity)
- Use `next/image` for all images (never raw `<img>` tags)
- `font-display: swap` via `next/font` to avoid FOIT

## Sitemap

```
/                     → Home (Landing Page)
/about                → Tentang Perusahaan
/services             → Layanan Overview
/services/[slug]      → Detail Layanan (dynamic from CMS)
/portfolio            → Portfolio / Case Studies
/portfolio/[slug]     → Detail Project (dynamic from CMS)
/blog                 → Blog / Artikel
/blog/[slug]          → Detail Artikel (dynamic from CMS)
/contact              → Kontak & Konsultasi
/admin                → Payload CMS Admin Panel
```

## Page Designs

### Home (/)

| Section | Content | Purpose |
|---------|---------|---------|
| Hero | Headline + tagline + CTA "Konsultasi Gratis" + hero image/illustration | First impression, direct action |
| Trusted By | Client logos row | Trust signal |
| Services Overview | 5-6 cards: icon + title + short desc + link | Quick navigation to services |
| Why Choose Us | 3-4 value propositions with animated counters (years, projects, clients) | Differentiation |
| Featured Portfolio | 3 best case studies: thumbnail + challenge + result | Social proof |
| Testimonials | Slider: quote + name + title + company | Trust building |
| CTA Section | "Siap Transformasi Digital?" + consultation form / WhatsApp button | Lead capture |
| Latest Blog | 3 recent articles with thumbnail | SEO + authority |
| Footer | Logo, nav links, contact info, social media, copyright | Navigation + info |

### About (/about)

| Section | Content |
|---------|---------|
| Company Story | Brief history, founding year, mission |
| Vision & Mission | Company vision and mission statements |
| Core Values | 3-4 values with icons |
| Team | Photo + name + role + short bio per member |
| Certifications | Certificates, partnerships, awards |

### Services (/services)

| Section | Content |
|---------|---------|
| Header | "Layanan Kami" + subtitle |
| Service Grid | Cards for each service: IT Infrastructure, System Admin, Cybersecurity, Web Development, Cloud Administration, IT Consulting |
| Per Card | Icon + title + description + "Selengkapnya" link |
| CTA | "Butuh solusi custom?" + consultation |

### Service Detail (/services/[slug])

| Section | Content |
|---------|---------|
| Hero | Service title + description |
| Features | What's included (list/grid) |
| Process | Work process timeline/stepper |
| Related Portfolio | Projects related to this service |
| CTA | Service-specific consultation form |

### Portfolio (/portfolio)

| Section | Content |
|---------|---------|
| Filter | By service category (infra, webdev, cloud, etc.) |
| Project Grid | Thumbnail + title + category + client |
| Detail Page | Challenge → Solution → Result + technologies used |

### Blog (/blog)

| Section | Content |
|---------|---------|
| Featured Article | Highlighted post |
| Article Grid | Thumbnail + title + excerpt + date |
| Categories | Filter by tag/category |
| Pagination | Numbered pages |

### Contact (/contact)

| Section | Content |
|---------|---------|
| Contact Form | Name, email, phone, message, service type (dropdown) |
| Company Info | Address, phone, email, operating hours |
| Map | Google Maps embed |
| WhatsApp | Floating button (visible on all pages) |

## CMS Collections (Payload CMS)

| Collection | Fields | Notes |
|------------|--------|-------|
| Pages | title, slug, content (rich text), meta | Static pages (Home, About, Contact) |
| Services | title, slug, icon, description, features, process, meta | Service listings |
| Portfolio | title, slug, client, category, challenge, solution, result, technologies, images, meta | Case studies |
| Blog Posts | title, slug, excerpt, content, category, tags, author, publishedAt, featured, meta | Articles |
| Testimonials | name, title, company, quote, avatar, rating | Client reviews |
| Team Members | name, role, bio, photo, order | Team display |
| Site Settings (Global) | logo, companyName, phone, email, address, socialLinks, footerText | Global config |
| Media | upload, alt, caption | Image/file management |

## SEO Strategy

| Feature | Implementation |
|---------|---------------|
| SSR | All pages server-side rendered |
| Metadata API | Dynamic meta title, description, OG image per page |
| Sitemap.xml | Auto-generated from all pages, blog, portfolio |
| robots.txt | Configured for crawling |
| Structured Data | JSON-LD: Organization, LocalBusiness, BreadcrumbList, Article |
| Canonical URLs | Prevent duplicate content |
| Image Optimization | Next.js Image: WebP/AVIF, lazy loading, responsive |
| Core Web Vitals | Target: LCP < 2.5s, FID < 100ms, CLS < 0.1 |

## Lead Generation Features

| Feature | Detail |
|---------|--------|
| Contact Form | Multi-field with Zod validation, sends email + saves to DB |
| WhatsApp Floating Button | Always visible, direct chat link |
| Strategic CTAs | Hero, after content, before footer on every page |
| Newsletter | Optional email collection for blog updates |
| Analytics | Google Analytics 4 + Google Search Console |

## Performance & Security

| Feature | Detail |
|---------|--------|
| ISR | Incremental Static Regeneration — cached pages, rebuild on CMS update |
| CDN | Vercel Edge Network |
| HTTPS | Auto SSL via Vercel |
| Rate Limiting | On form submissions to prevent spam |
| CSRF | Built-in Payload CMS protection |
| Input Sanitization | Zod validation on frontend + backend |

## Responsive Breakpoints

| Breakpoint | Width | Target |
|------------|-------|--------|
| Mobile | 375px | Small phones |
| Tablet | 768px | iPad, tablets |
| Desktop | 1024px | Laptops |
| Wide | 1440px | Large monitors |

## Accessibility

- WCAG AA minimum, AAA target
- Color contrast 4.5:1 for normal text, 3:1 for large text
- Focus states (2–4px ring) on all interactive elements
- Alt text on all meaningful images
- Keyboard navigable — tab order matches visual order
- `prefers-reduced-motion` respected
- Semantic HTML (proper h1→h6 hierarchy, no level skip, landmarks)
- Skip-to-main-content link for keyboard users
- `aria-label` on icon-only buttons
- Form fields with visible labels (not placeholder-only)
- Error messages use `aria-live` region for screen readers
- Touch targets ≥ 44×44px
- Sticky nav must not obscure content (compensate with padding-top)

## Future Phases

| Phase | Features | Timeline |
|-------|----------|----------|
| Phase 1 | Company profile, services, portfolio, blog, contact, CMS | Current |
| Phase 2 | Client portal (login, project progress), ticketing system | Future |
| Phase 3 | Invoice/quotation generation, multi-language (ID + EN) | Future |

## Anti-Patterns (Do NOT Use)

- Emojis as icons — use SVG icons (Lucide)
- Missing `cursor-pointer` on clickable elements
- Layout-shifting hover transforms that move surrounding content
- Low contrast text (< 4.5:1 ratio)
- Instant state changes — always use transitions (150–300ms)
- Invisible focus states
- Raw `<img>` tags — use `next/image`
- `'use client'` on static/server-renderable content
- Hardcoded hex values in components — use CSS variables
- Placeholder-only form labels
- Continuous decorative animations (only for loading indicators)
- Nested scroll regions that interfere with main scroll

## Pre-Delivery Checklist

### Visual Quality
- [ ] No emojis as icons (use SVG: Lucide)
- [ ] All icons from consistent Lucide icon set
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Pressed-state visuals don't shift layout
- [ ] Semantic color tokens used (no ad-hoc hardcoded colors)

### Accessibility
- [ ] Text contrast 4.5:1 minimum (light and dark mode)
- [ ] Focus states visible for keyboard navigation
- [ ] Skip-to-main-content link present
- [ ] `aria-label` on icon-only buttons
- [ ] Heading hierarchy sequential (h1→h6)
- [ ] Form fields have visible labels + error messages near field
- [ ] Touch targets ≥ 44×44px

### Performance
- [ ] All images via `next/image` (WebP/AVIF, lazy loading)
- [ ] Server Components by default (`'use client'` only when needed)
- [ ] `font-display: swap` via `next/font`
- [ ] Core Web Vitals: LCP < 2.5s, FID < 100ms, CLS < 0.1
- [ ] Loading states: skeleton/spinner for operations > 300ms
- [ ] Form buttons disabled during async + show spinner

### Responsive
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No horizontal scroll on mobile
- [ ] Sticky nav compensated with padding-top
- [ ] `prefers-reduced-motion` respected

### Functionality
- [ ] Form validation working (frontend Zod + backend)
- [ ] WhatsApp floating button functional
- [ ] CMS admin panel accessible and configured
- [ ] Structured data (JSON-LD) validated
- [ ] Sitemap.xml and robots.txt generated
- [ ] Analytics (GA4) integrated
