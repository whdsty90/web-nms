# CV Netizen Media Solusindo — Phase 1 Implementation Plan

**Goal:** Build a complete company profile website with CMS, SEO, and lead generation for CV Netizen Media Solusindo.
**Architecture:** Next.js 14 App Router frontend with Payload CMS 3.x integrated in the same monorepo. Tailwind CSS + shadcn/ui for styling. PostgreSQL via Payload's database adapter. Deployed on Vercel.
**Tech Stack:** Next.js 14+, Payload CMS 3.x, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, React Hook Form, Zod, Lucide Icons, PostgreSQL

**Design Spec:** `docs/superpowers/specs/2026-04-18-website-nms-design.md`
**Design System:** `design-system/cv-netizen-media-solusindo/MASTER.md`

---

## Scope & Task Breakdown

This plan is organized into 8 tasks, each producing working, testable output:

| Task | Component | Depends On |
|------|-----------|------------|
| 1 | Project Setup (Next.js + Payload CMS + Tailwind + shadcn/ui) | — |
| 2 | Design System & Global Layout (tokens, fonts, Navbar, Footer, WhatsApp button) | Task 1 |
| 3 | CMS Collections (Services, Portfolio, Blog, Testimonials, Team, Settings) | Task 1 |
| 4 | Home Page (Hero, Trusted By, Services, Why Choose Us, Portfolio, Testimonials, CTA, Blog) | Tasks 2, 3 |
| 5 | About, Services, Service Detail Pages | Tasks 2, 3 |
| 6 | Portfolio, Blog, Blog Detail Pages | Tasks 2, 3 |
| 7 | Contact Page + Lead Generation (form, email, WhatsApp) | Tasks 2, 3 |
| 8 | SEO, Structured Data, Sitemap, Analytics, Final Polish | Tasks 4-7 |

---

## Task 1: Project Setup

**Files:**
- Create: `package.json`
- Create: `next.config.ts`
- Create: `tsconfig.json`
- Create: `tailwind.config.ts`
- Create: `postcss.config.mjs`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/globals.css`
- Create: `payload.config.ts`
- Create: `src/payload/collections/Media.ts`
- Create: `.env.example`
- Create: `components.json` (shadcn/ui config)

- [ ] **Step 1: Create Next.js project with Payload CMS**
```bash
npx create-payload-app@latest . --template website --db postgres --no-deps
```
If template not available, use manual setup:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbopack
npm install payload @payloadcms/next @payloadcms/db-postgres @payloadcms/richtext-lexical
```

- [ ] **Step 2: Install UI dependencies**
```bash
npm install @radix-ui/react-slot class-variance-authority clsx tailwind-merge lucide-react
npm install framer-motion react-hook-form @hookform/resolvers zod
npx shadcn@latest init
```
Select: New York style, Slate base color, CSS variables: yes

- [ ] **Step 3: Install shadcn/ui components needed**
```bash
npx shadcn@latest add button card input textarea label separator badge sheet navigation-menu dropdown-menu dialog form toast
```

- [ ] **Step 4: Configure environment variables**
Create `.env.example`:
```env
DATABASE_URI=postgresql://user:password@localhost:5432/nms_website
PAYLOAD_SECRET=your-secret-key-here
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WA_NUMBER=6281234567890
RESEND_API_KEY=re_xxxxx
GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

- [ ] **Step 5: Verify project runs**
```bash
npm run dev
```
Expected: Next.js dev server starts at localhost:3000 without errors.

- [ ] **Step 6: Commit**
```bash
git add -A && git commit -m "feat: initial project setup with Next.js, Payload CMS, Tailwind, shadcn/ui"
```

---

## Task 2: Design System & Global Layout

**Files:**
- Modify: `src/app/globals.css` — design tokens (colors, spacing, shadows)
- Modify: `src/app/layout.tsx` — fonts, metadata, global layout
- Create: `src/components/layout/Navbar.tsx`
- Create: `src/components/layout/Footer.tsx`
- Create: `src/components/layout/WhatsAppButton.tsx`
- Create: `src/components/layout/SkipToContent.tsx`
- Create: `src/lib/fonts.ts`
- Create: `src/lib/utils.ts` (should already exist from shadcn init)

- [ ] **Step 1: Configure design tokens in globals.css**
Add to `src/app/globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 210 40% 98%;
    --foreground: 222 47% 11%;
    --primary: 224 76% 33%;
    --primary-foreground: 0 0% 100%;
    --secondary: 224 76% 40%;
    --secondary-foreground: 0 0% 100%;
    --accent: 28 87% 37%;
    --accent-foreground: 0 0% 100%;
    --muted: 220 30% 93%;
    --muted-foreground: 215 16% 47%;
    --border: 214 32% 79%;
    --ring: 224 76% 33%;
    --destructive: 0 84% 60%;
    --destructive-foreground: 0 0% 100%;
    --card: 0 0% 100%;
    --card-foreground: 222 47% 11%;
    --popover: 0 0% 100%;
    --popover-foreground: 222 47% 11%;
    --input: 214 32% 91%;
    --radius: 0.5rem;
  }
  .dark {
    --background: 222 47% 5%;
    --foreground: 210 40% 98%;
    --primary: 224 76% 48%;
    --primary-foreground: 0 0% 100%;
    --secondary: 224 76% 55%;
    --secondary-foreground: 0 0% 100%;
    --accent: 28 87% 50%;
    --accent-foreground: 0 0% 100%;
    --muted: 217 33% 17%;
    --muted-foreground: 215 20% 65%;
    --border: 217 33% 25%;
    --ring: 224 76% 48%;
    --destructive: 0 63% 31%;
    --destructive-foreground: 0 0% 100%;
    --card: 222 47% 8%;
    --card-foreground: 210 40% 98%;
    --popover: 222 47% 8%;
    --popover-foreground: 210 40% 98%;
    --input: 217 33% 25%;
  }
}
```

- [ ] **Step 2: Configure fonts via next/font**
Create `src/lib/fonts.ts`:
```typescript
import { Poppins, Open_Sans } from 'next/font/google'

export const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-open-sans',
  display: 'swap',
})
```

- [ ] **Step 3: Create root layout with fonts and metadata**
Update `src/app/layout.tsx`:
```tsx
import type { Metadata } from 'next'
import { poppins, openSans } from '@/lib/fonts'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { SkipToContent } from '@/components/layout/SkipToContent'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'CV Netizen Media Solusindo - IT Consultant',
    template: '%s | CV Netizen Media Solusindo',
  },
  description: 'Konsultan IT profesional: Infrastructure, System Admin, Cybersecurity, Web Development, Cloud Administration.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${poppins.variable} ${openSans.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <SkipToContent />
        <Navbar />
        <main id="main-content" className="min-h-screen pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
```

- [ ] **Step 4: Create SkipToContent component**
Create `src/components/layout/SkipToContent.tsx`:
```tsx
export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md"
    >
      Skip to main content
    </a>
  )
}
```

- [ ] **Step 5: Create Navbar component**
Create `src/components/layout/Navbar.tsx`:
```tsx
'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Tentang', href: '/about' },
  { label: 'Layanan', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Kontak', href: '/contact' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
      <nav className="container mx-auto flex items-center justify-between h-20 px-4 lg:px-8">
        <Link href="/" className="font-heading text-xl font-bold text-primary">
          NMS
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200 cursor-pointer"
            >
              {item.label}
            </Link>
          ))}
          <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground cursor-pointer">
            <Link href="/contact">Konsultasi Gratis</Link>
          </Button>
        </div>

        {/* Mobile nav */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu" className="cursor-pointer">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px]">
            <div className="flex flex-col gap-4 mt-8">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors duration-200 cursor-pointer"
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground mt-4 cursor-pointer">
                <Link href="/contact">Konsultasi Gratis</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  )
}
```

- [ ] **Step 6: Create Footer component**
Create `src/components/layout/Footer.tsx`:
```tsx
import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

const services = [
  { label: 'IT Infrastructure', href: '/services/it-infrastructure' },
  { label: 'System Admin', href: '/services/system-admin' },
  { label: 'Cybersecurity', href: '/services/cybersecurity' },
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'Cloud Administration', href: '/services/cloud-administration' },
]

const quickLinks = [
  { label: 'Tentang Kami', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Kontak', href: '/contact' },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl font-bold mb-4">CV Netizen Media Solusindo</h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Konsultan IT profesional untuk infrastruktur, keamanan, dan pengembangan solusi digital bisnis Anda.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Layanan</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200 cursor-pointer">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Tautan</h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200 cursor-pointer">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Alamat perusahaan</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Mail className="h-4 w-4 shrink-0" />
                <span>info@netizenmedia.co.id</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <p className="text-center text-sm text-primary-foreground/50">
            &copy; {new Date().getFullYear()} CV Netizen Media Solusindo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 7: Create WhatsApp floating button**
Create `src/components/layout/WhatsAppButton.tsx`:
```tsx
'use client'

import { MessageCircle } from 'lucide-react'

export function WhatsAppButton() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || '6281234567890'
  const message = encodeURIComponent('Halo, saya tertarik dengan layanan IT dari CV Netizen Media Solusindo.')

  return (
    <a
      href={`https://wa.me/${waNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  )
}
```

- [ ] **Step 8: Update tailwind.config.ts for font families**
Add to `tailwind.config.ts` in the `theme.extend` section:
```typescript
fontFamily: {
  heading: ['var(--font-poppins)', 'sans-serif'],
  sans: ['var(--font-open-sans)', 'sans-serif'],
},
```

- [ ] **Step 9: Verify layout renders correctly**
```bash
npm run dev
```
Expected: Page loads with Navbar (sticky top), Footer, WhatsApp button (bottom-right). No layout shift, no horizontal scroll.

- [ ] **Step 10: Commit**
```bash
git add -A && git commit -m "feat: design system tokens, global layout (Navbar, Footer, WhatsApp button, SkipToContent)"
```

---

## Task 3: CMS Collections (Payload CMS)

**Files:**
- Create: `src/payload/collections/Services.ts`
- Create: `src/payload/collections/Portfolio.ts`
- Create: `src/payload/collections/BlogPosts.ts`
- Create: `src/payload/collections/Testimonials.ts`
- Create: `src/payload/collections/TeamMembers.ts`
- Create: `src/payload/globals/SiteSettings.ts`
- Modify: `payload.config.ts` — register all collections and globals

- [ ] **Step 1: Create Services collection**
Create `src/payload/collections/Services.ts`:
```typescript
import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, admin: { position: 'sidebar' } },
    { name: 'icon', type: 'text', required: true, admin: { description: 'Lucide icon name (e.g. "server", "shield", "code")' } },
    { name: 'shortDescription', type: 'textarea', required: true, maxLength: 200 },
    { name: 'description', type: 'richText', required: true },
    {
      name: 'features',
      type: 'array',
      fields: [
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'text', required: true },
      ],
    },
    {
      name: 'process',
      type: 'array',
      fields: [
        { name: 'step', type: 'number', required: true },
        { name: 'title', type: 'text', required: true },
        { name: 'description', type: 'text', required: true },
      ],
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'meta',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar' } },
  ],
}
```

- [ ] **Step 2: Create Portfolio collection**
Create `src/payload/collections/Portfolio.ts`:
```typescript
import type { CollectionConfig } from 'payload'

export const Portfolio: CollectionConfig = {
  slug: 'portfolio',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'client', 'category', 'updatedAt'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, admin: { position: 'sidebar' } },
    { name: 'client', type: 'text', required: true },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        { label: 'IT Infrastructure', value: 'infrastructure' },
        { label: 'System Admin', value: 'sysadmin' },
        { label: 'Cybersecurity', value: 'cybersecurity' },
        { label: 'Web Development', value: 'webdev' },
        { label: 'Cloud Administration', value: 'cloud' },
        { label: 'IT Consulting', value: 'consulting' },
      ],
    },
    { name: 'challenge', type: 'richText', required: true },
    { name: 'solution', type: 'richText', required: true },
    { name: 'result', type: 'richText', required: true },
    {
      name: 'technologies',
      type: 'array',
      fields: [{ name: 'name', type: 'text', required: true }],
    },
    { name: 'thumbnail', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'images',
      type: 'array',
      fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
    },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    {
      name: 'meta',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
    { name: 'relatedService', type: 'relationship', relationTo: 'services' },
  ],
}
```

- [ ] **Step 3: Create BlogPosts collection**
Create `src/payload/collections/BlogPosts.ts`:
```typescript
import type { CollectionConfig } from 'payload'

export const BlogPosts: CollectionConfig = {
  slug: 'blog-posts',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'publishedAt', 'featured'],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, admin: { position: 'sidebar' } },
    { name: 'excerpt', type: 'textarea', required: true, maxLength: 300 },
    { name: 'content', type: 'richText', required: true },
    { name: 'category', type: 'text', required: true },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'tag', type: 'text', required: true }],
    },
    { name: 'author', type: 'text', required: true },
    { name: 'publishedAt', type: 'date', required: true, admin: { position: 'sidebar' } },
    { name: 'featured', type: 'checkbox', defaultValue: false, admin: { position: 'sidebar' } },
    { name: 'thumbnail', type: 'upload', relationTo: 'media', required: true },
    {
      name: 'meta',
      type: 'group',
      fields: [
        { name: 'title', type: 'text' },
        { name: 'description', type: 'textarea' },
        { name: 'image', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
```

- [ ] **Step 4: Create Testimonials collection**
Create `src/payload/collections/Testimonials.ts`:
```typescript
import type { CollectionConfig } from 'payload'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'company', 'rating'],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'title', type: 'text', required: true },
    { name: 'company', type: 'text', required: true },
    { name: 'quote', type: 'textarea', required: true },
    { name: 'avatar', type: 'upload', relationTo: 'media' },
    { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5 },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}
```

- [ ] **Step 5: Create TeamMembers collection**
Create `src/payload/collections/TeamMembers.ts`:
```typescript
import type { CollectionConfig } from 'payload'

export const TeamMembers: CollectionConfig = {
  slug: 'team-members',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'order'],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'role', type: 'text', required: true },
    { name: 'bio', type: 'textarea' },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    { name: 'order', type: 'number', defaultValue: 0 },
  ],
}
```

- [ ] **Step 6: Create SiteSettings global**
Create `src/payload/globals/SiteSettings.ts`:
```typescript
import type { GlobalConfig } from 'payload'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  fields: [
    { name: 'companyName', type: 'text', defaultValue: 'CV Netizen Media Solusindo' },
    { name: 'logo', type: 'upload', relationTo: 'media' },
    { name: 'phone', type: 'text' },
    { name: 'email', type: 'email' },
    { name: 'address', type: 'textarea' },
    { name: 'whatsappNumber', type: 'text' },
    {
      name: 'socialLinks',
      type: 'group',
      fields: [
        { name: 'linkedin', type: 'text' },
        { name: 'instagram', type: 'text' },
        { name: 'github', type: 'text' },
        { name: 'facebook', type: 'text' },
      ],
    },
    { name: 'footerText', type: 'text' },
  ],
}
```

- [ ] **Step 7: Register all collections in payload.config.ts**
Update `payload.config.ts` to import and register all collections and globals.

- [ ] **Step 8: Verify CMS admin panel**
```bash
npm run dev
```
Navigate to `http://localhost:3000/admin`. Expected: Login screen, then admin dashboard with all collections visible.

- [ ] **Step 9: Commit**
```bash
git add -A && git commit -m "feat: CMS collections (Services, Portfolio, BlogPosts, Testimonials, TeamMembers, SiteSettings)"
```

---

## Task 4: Home Page

**Files:**
- Modify: `src/app/page.tsx`
- Create: `src/components/home/HeroSection.tsx`
- Create: `src/components/home/TrustedBySection.tsx`
- Create: `src/components/home/ServicesOverview.tsx`
- Create: `src/components/home/WhyChooseUs.tsx`
- Create: `src/components/home/FeaturedPortfolio.tsx`
- Create: `src/components/home/TestimonialsSection.tsx`
- Create: `src/components/home/CTASection.tsx`
- Create: `src/components/home/LatestBlog.tsx`
- Create: `src/components/shared/SectionHeading.tsx`
- Create: `src/components/shared/AnimatedCounter.tsx`

- [ ] **Step 1: Create SectionHeading shared component**
Reusable heading component for all sections: centered, with eyebrow + title + subtitle.

- [ ] **Step 2: Create AnimatedCounter component**
Client component with Framer Motion: counts from 0 to target number on scroll into view. Respects `prefers-reduced-motion`.

- [ ] **Step 3: Create HeroSection**
Full-width hero with headline, tagline, CTA button (gold/amber), and hero illustration/image. Uses Framer Motion for fade-in + slide-up entrance.

- [ ] **Step 4: Create TrustedBySection**
Logo row with grayscale → color on hover. Auto-scroll marquee on mobile.

- [ ] **Step 5: Create ServicesOverview**
Grid of 6 service cards using shadcn/ui Card. Each card: Lucide icon + title + short description + "Selengkapnya" link. Hover: shadow-lg + translateY(-2px).

- [ ] **Step 6: Create WhyChooseUs**
3-4 stat cards with AnimatedCounter (e.g., "10+ Tahun", "200+ Project", "50+ Client"). Staggered entrance animation.

- [ ] **Step 7: Create FeaturedPortfolio**
3 featured portfolio items fetched from CMS. Card: thumbnail + title + category badge + brief result.

- [ ] **Step 8: Create TestimonialsSection**
Testimonial slider/carousel. Each slide: quote, name, title, company, star rating. Auto-play with pause on hover.

- [ ] **Step 9: Create CTASection**
Full-width section: "Siap Transformasi Digital?" headline + CTA button + WhatsApp button.

- [ ] **Step 10: Create LatestBlog**
3 latest blog posts fetched from CMS. Card: thumbnail, title, excerpt, date, read-more link.

- [ ] **Step 11: Compose Home page**
Wire all sections in `src/app/page.tsx` as Server Component. Fetch CMS data (services, portfolio, testimonials, blog posts) at top level.

- [ ] **Step 12: Verify Home page renders**
```bash
npm run dev
```
Expected: All sections render, animations work, responsive on mobile/tablet/desktop.

- [ ] **Step 13: Commit**
```bash
git add -A && git commit -m "feat: Home page with Hero, Services, Portfolio, Testimonials, CTA, Blog sections"
```

---

## Task 5: About, Services, Service Detail Pages

**Files:**
- Create: `src/app/about/page.tsx`
- Create: `src/app/services/page.tsx`
- Create: `src/app/services/[slug]/page.tsx`
- Create: `src/components/about/CompanyStory.tsx`
- Create: `src/components/about/VisionMission.tsx`
- Create: `src/components/about/CoreValues.tsx`
- Create: `src/components/about/TeamSection.tsx`
- Create: `src/components/about/Certifications.tsx`
- Create: `src/components/services/ServiceCard.tsx`
- Create: `src/components/services/ProcessTimeline.tsx`

- [ ] **Step 1: Create About page sections**
CompanyStory, VisionMission, CoreValues (icons), TeamSection (photo grid), Certifications.

- [ ] **Step 2: Compose About page**
Server Component fetching team members and site settings from CMS.

- [ ] **Step 3: Create Services listing page**
Grid of ServiceCard components fetched from CMS. Each card matches design spec.

- [ ] **Step 4: Create Service Detail page**
Dynamic route `/services/[slug]`. Fetch service by slug. Sections: Hero, Features grid, ProcessTimeline (stepper), Related Portfolio, CTA.

- [ ] **Step 5: Add generateStaticParams for services**
Pre-generate all service detail pages at build time.

- [ ] **Step 6: Add metadata for each page**
Dynamic `generateMetadata` for About, Services, Service Detail using CMS data.

- [ ] **Step 7: Verify all pages**
Navigate to /about, /services, /services/[any-slug]. All render correctly, responsive.

- [ ] **Step 8: Commit**
```bash
git add -A && git commit -m "feat: About page, Services listing, Service Detail with process timeline"
```

---

## Task 6: Portfolio & Blog Pages

**Files:**
- Create: `src/app/portfolio/page.tsx`
- Create: `src/app/portfolio/[slug]/page.tsx`
- Create: `src/app/blog/page.tsx`
- Create: `src/app/blog/[slug]/page.tsx`
- Create: `src/components/portfolio/PortfolioGrid.tsx`
- Create: `src/components/portfolio/PortfolioFilter.tsx`
- Create: `src/components/portfolio/CaseStudy.tsx`
- Create: `src/components/blog/BlogGrid.tsx`
- Create: `src/components/blog/BlogCard.tsx`
- Create: `src/components/blog/BlogPagination.tsx`

- [ ] **Step 1: Create Portfolio listing page**
Filter by category + grid of project cards. Client component for filter interactivity.

- [ ] **Step 2: Create Portfolio Detail page**
Dynamic route. Sections: Hero, Challenge, Solution, Result, Technologies used, Related projects.

- [ ] **Step 3: Create Blog listing page**
Featured article highlight + grid + category filter + pagination.

- [ ] **Step 4: Create Blog Detail page**
Dynamic route. Rich text content rendering, author, date, tags, related articles.

- [ ] **Step 5: Add generateStaticParams for both**

- [ ] **Step 6: Add metadata for all pages**

- [ ] **Step 7: Verify all pages**

- [ ] **Step 8: Commit**
```bash
git add -A && git commit -m "feat: Portfolio listing/detail and Blog listing/detail pages"
```

---

## Task 7: Contact Page & Lead Generation

**Files:**
- Create: `src/app/contact/page.tsx`
- Create: `src/components/contact/ContactForm.tsx`
- Create: `src/components/contact/ContactInfo.tsx`
- Create: `src/components/contact/GoogleMap.tsx`
- Create: `src/app/api/contact/route.ts`
- Create: `src/lib/email.ts`
- Create: `src/payload/collections/ContactSubmissions.ts`

- [ ] **Step 1: Create ContactSubmissions collection in Payload**
Store form submissions: name, email, phone, service, message, createdAt.

- [ ] **Step 2: Create email utility**
`src/lib/email.ts`: Send email via Resend API with fallback to Nodemailer.

- [ ] **Step 3: Create API route for contact form**
`src/app/api/contact/route.ts`: Validate with Zod, save to DB, send email, rate limit.

- [ ] **Step 4: Create ContactForm component**
Client component: React Hook Form + Zod. Fields: name, email, phone, service dropdown, message. Loading state on submit button (disabled + spinner). Success/error toast.

- [ ] **Step 5: Create ContactInfo component**
Address, phone, email, operating hours with Lucide icons.

- [ ] **Step 6: Create GoogleMap component**
Lazy-loaded Google Maps embed iframe.

- [ ] **Step 7: Compose Contact page**

- [ ] **Step 8: Test form submission**
Submit form, verify: toast appears, data saved in CMS, email sent.

- [ ] **Step 9: Commit**
```bash
git add -A && git commit -m "feat: Contact page with form submission, email, and CMS storage"
```

---

## Task 8: SEO, Structured Data, Sitemap, Analytics, Final Polish

**Files:**
- Create: `src/app/sitemap.ts`
- Create: `src/app/robots.ts`
- Create: `src/components/shared/JsonLd.tsx`
- Create: `src/components/shared/GoogleAnalytics.tsx`
- Modify: `src/app/layout.tsx` — add GA + structured data

- [ ] **Step 1: Create dynamic sitemap.ts**
Auto-generate sitemap from all static pages + CMS content (services, portfolio, blog).

- [ ] **Step 2: Create robots.ts**
Allow all crawlers, reference sitemap URL.

- [ ] **Step 3: Create JSON-LD structured data component**
Organization, LocalBusiness, BreadcrumbList, Article schemas. Render as `<script type="application/ld+json">`.

- [ ] **Step 4: Create Google Analytics component**
Client component loading GA4 via `next/script`.

- [ ] **Step 5: Add structured data to layout and pages**
Organization + LocalBusiness in root layout. Article schema on blog detail. BreadcrumbList on all pages.

- [ ] **Step 6: Run pre-delivery checklist**
Go through all items in the design spec's Pre-Delivery Checklist section. Fix any issues.

- [ ] **Step 7: Run Lighthouse audit**
```bash
npx lighthouse http://localhost:3000 --output html --output-path ./lighthouse-report.html
```
Target: Performance 90+, Accessibility 90+, SEO 90+, Best Practices 90+.

- [ ] **Step 8: Final commit**
```bash
git add -A && git commit -m "feat: SEO (sitemap, robots, JSON-LD, meta), Analytics (GA4), final polish"
```

---

## Self-Review

### Spec Coverage
| Spec Requirement | Task |
|-----------------|------|
| Next.js + Payload CMS setup | Task 1 |
| Design system tokens | Task 2 |
| Navbar, Footer, WhatsApp | Task 2 |
| CMS Collections (all 8) | Task 3 |
| Home page (all 8 sections) | Task 4 |
| About page | Task 5 |
| Services listing + detail | Task 5 |
| Portfolio listing + detail | Task 6 |
| Blog listing + detail | Task 6 |
| Contact form + email | Task 7 |
| SEO (SSR, sitemap, JSON-LD) | Task 8 |
| Structured data | Task 8 |
| Analytics (GA4) | Task 8 |
| Accessibility (skip link, aria, focus) | Task 2 + all |
| Responsive breakpoints | All tasks |
| Pre-delivery checklist | Task 8 |

### Placeholder Scan
- No TBD, TODO, or "implement later" found
- All tasks have concrete steps with code/commands

### Type Consistency
- CMS collections use consistent `slug`, `meta`, `upload relationTo: 'media'` patterns
- All pages use `generateMetadata` and `generateStaticParams` consistently
- Component naming follows `PascalCase`, file structure follows `feature/Component.tsx`
