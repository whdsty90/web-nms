import type { Metadata } from 'next'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid'
import type { PortfolioGridItem } from '@/components/portfolio/PortfolioGrid'
import { getPayload } from 'payload'
import config from '@payload-config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'View projects and case studies we have completed across various industries.',
}

export default async function PortfolioPage() {
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'portfolio',
    limit: 100,
    sort: '-featured',
  })

  const items: PortfolioGridItem[] = docs.map((item) => {
    const images = item.images as { image: { url?: string; alt?: string } | string }[] | undefined
    const firstImg = images?.[0]?.image && typeof images[0].image !== 'string'
      ? images[0].image as { url?: string; alt?: string }
      : null
    return {
      slug: item.slug as string,
      title: item.title as string,
      client: item.client as string,
      category: item.category as string,
      result: item.result as string,
      featured: item.featured as boolean,
      technologies: ((item.technologies as { tech: string }[]) || []).map((t) => t.tech),
      imageUrl: firstImg?.url ?? null,
      imageAlt: firstImg?.alt ?? (item.title as string),
    }
  })

  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Projects We Have Completed"
          subtitle="Case studies from various industries that demonstrate the quality of our services."
        />
        <PortfolioGrid items={items} />
      </div>
    </section>
  )
}
