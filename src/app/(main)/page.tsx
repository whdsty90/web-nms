import { HeroSection } from '@/components/home/HeroSection'
import type { HeroSectionProps } from '@/components/home/HeroSection'
import { TrustedBySection } from '@/components/home/TrustedBySection'
import type { TrustedBySectionProps } from '@/components/home/TrustedBySection'
import { ServicesOverview } from '@/components/home/ServicesOverview'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import type { WhyChooseUsProps } from '@/components/home/WhyChooseUs'
import { FeaturedPortfolio } from '@/components/home/FeaturedPortfolio'
import type { FeaturedPortfolioItem } from '@/components/home/FeaturedPortfolio'
import { TestimonialsSection } from '@/components/home/TestimonialsSection'
import type { TestimonialItem } from '@/components/home/TestimonialsSection'
import { CTASection } from '@/components/home/CTASection'
import type { CTASectionProps } from '@/components/home/CTASection'
import { LatestBlog } from '@/components/home/LatestBlog'
import type { LatestBlogPost } from '@/components/home/LatestBlog'
import { getPayload } from 'payload'
import config from '@payload-config'

const categoryLabels: Record<string, string> = {
  infrastructure: 'Infrastructure',
  sysadmin: 'System Admin',
  cybersecurity: 'Cybersecurity',
  webdev: 'Web Development',
  cloud: 'Cloud',
  consulting: 'Consulting',
}

export default async function Home() {
  let portfolioItems: FeaturedPortfolioItem[] = []
  let blogPosts: LatestBlogPost[] = []
  let testimonials: TestimonialItem[] | undefined
  let heroProps: HeroSectionProps = {}
  let whyProps: WhyChooseUsProps = {}
  let trustedProps: TrustedBySectionProps = {}
  let ctaProps: CTASectionProps = {}

  try {
    const payload = await getPayload({ config })
    const [
      { docs: portfolio },
      { docs: blog },
      heroGlobal,
      statsGlobal,
      trustedGlobal,
      ctaGlobal,
      { docs: testimonialDocs },
    ] = await Promise.all([
      payload.find({ collection: 'portfolio', where: { featured: { equals: true } }, limit: 3 }),
      payload.find({ collection: 'blog-posts', limit: 3, sort: '-publishedAt' }),
      payload.findGlobal({ slug: 'hero-content' }).catch(() => null),
      payload.findGlobal({ slug: 'company-stats' }).catch(() => null),
      payload.findGlobal({ slug: 'trusted-by' }).catch(() => null),
      payload.findGlobal({ slug: 'cta-content' }).catch(() => null),
      payload.find({ collection: 'testimonials', limit: 20, sort: 'order' }),
    ])

    if (testimonialDocs.length > 0) {
      testimonials = testimonialDocs.map((t) => ({
        quote: t.quote as string,
        name: t.name as string,
        title: t.title as string,
        company: t.company as string,
        rating: Number(t.rating ?? 5),
      }))
    }

    portfolioItems = portfolio.map((p) => ({
      slug: p.slug as string,
      title: p.title as string,
      client: p.client as string,
      category: categoryLabels[p.category as string] ?? (p.category as string),
      result: p.result as string,
    }))

    blogPosts = blog.map((p) => ({
      slug: p.slug as string,
      title: p.title as string,
      excerpt: p.excerpt as string,
      category: p.category as string,
      publishedAt: (p.publishedAt ?? p.createdAt) as string,
    }))

    if (heroGlobal) {
      const heroImgs = heroGlobal.images as { image: { url?: string; alt?: string } | string }[] | undefined
      heroProps = {
        tagline: heroGlobal.tagline as string | undefined,
        headline: heroGlobal.headline as string | undefined,
        subheadline: heroGlobal.subheadline as string | undefined,
        primaryCTA: heroGlobal.primaryCTA as { text: string; url: string } | undefined,
        secondaryCTA: heroGlobal.secondaryCTA as { text: string; url: string } | undefined,
        featurePills: (heroGlobal.featurePills as { text: string }[] | undefined)?.map((p) => p.text),
        stats: (heroGlobal.stats as { value: string; label: string }[] | undefined),
        images: (() => {
          const mapped = heroImgs
            ?.map((item) => {
              const img = item.image && typeof item.image !== 'string' ? item.image as { url?: string; alt?: string } : null
              return img?.url ? { src: img.url, alt: img.alt ?? '' } : null
            })
            .filter((x): x is { src: string; alt: string } => x !== null)
          return mapped && mapped.length > 0 ? mapped : undefined
        })(),
      }
    }

    if (statsGlobal) {
      whyProps = {
        heading: statsGlobal.heading as string | undefined,
        subtitle: statsGlobal.subtitle as string | undefined,
        stats: (statsGlobal.stats as { value: number; suffix: string; label: string }[] | undefined),
      }
    }

    if (trustedGlobal) {
      const companies = trustedGlobal.companies as { name: string; logo?: { url?: string } | string }[] | undefined
      trustedProps = {
        heading: trustedGlobal.heading as string | undefined,
        clients: companies?.map((c) => ({
          name: c.name,
          logoUrl: c.logo && typeof c.logo !== 'string' ? (c.logo as { url?: string }).url ?? null : null,
        })),
      }
    }

    if (ctaGlobal) {
      ctaProps = {
        title: ctaGlobal.title as string | undefined,
        subtitle: ctaGlobal.subtitle as string | undefined,
        primaryButton: ctaGlobal.primaryButton as { text: string; url: string } | undefined,
        secondaryButton: ctaGlobal.secondaryButton as { text: string; url: string } | undefined,
      }
    }
  } catch {
    portfolioItems = []
    blogPosts = []
  }

  return (
    <>
      <HeroSection {...heroProps} />
      <TrustedBySection {...trustedProps} />
      <ServicesOverview />
      <WhyChooseUs {...whyProps} />
      <FeaturedPortfolio items={portfolioItems} />
      <TestimonialsSection testimonials={testimonials} />
      <CTASection {...ctaProps} />
      <LatestBlog posts={blogPosts} />
    </>
  )
}
