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

| Token | Value | Purpose |
|-------|-------|---------|
| `--color-primary` | `#0F172A` | Navy — professional authority |
| `--color-on-primary` | `#FFFFFF` | Text on primary |
| `--color-secondary` | `#334155` | Slate — supporting text |
| `--color-accent` | `#0369A1` | Blue — CTA buttons, links |
| `--color-background` | `#F8FAFC` | Cool white — clean background |
| `--color-foreground` | `#020617` | Near-black — body text |
| `--color-muted` | `#E8ECF1` | Subtle backgrounds |
| `--color-border` | `#E2E8F0` | Card/section borders |
| `--color-destructive` | `#DC2626` | Error states |

### Style: Trust & Authority

- Clean, credential-focused design
- Certificates/badges displayed, expert credentials, case studies with metrics
- Performance: Excellent | Accessibility: WCAG AAA target
- Avoid: Playful design, hidden credentials, AI purple/pink gradients

### Typography

- **Heading:** Poppins (400–700)
- **Body:** Open Sans (300–700)
- **Scale:** 14 / 16 / 18 / 24 / 32 / 48px
- **Line height:** 1.5–1.75 for body

### Effects

- Badge hover effects, metric pulse animations
- Smooth stat reveal (counter animation)
- Page transitions via Framer Motion
- Duration: 150–300ms, ease-out for enter, ease-in for exit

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
- Color contrast 4.5:1 for text
- Focus states on all interactive elements
- Alt text on all images
- Keyboard navigable
- `prefers-reduced-motion` respected
- Semantic HTML (proper heading hierarchy, landmarks)

## Future Phases

| Phase | Features | Timeline |
|-------|----------|----------|
| Phase 1 | Company profile, services, portfolio, blog, contact, CMS | Current |
| Phase 2 | Client portal (login, project progress), ticketing system | Future |
| Phase 3 | Invoice/quotation generation, multi-language (ID + EN) | Future |

## Pre-Delivery Checklist

- [ ] No emojis as icons (use SVG: Lucide)
- [ ] cursor-pointer on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard nav
- [ ] prefers-reduced-motion respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] All images optimized (WebP/AVIF)
- [ ] Structured data validated
- [ ] Core Web Vitals all green
- [ ] Form validation working (frontend + backend)
- [ ] WhatsApp button functional
- [ ] CMS admin panel accessible and configured
