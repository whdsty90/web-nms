import type { MetadataRoute } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/portfolio`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ]

  try {
    const payload = await getPayload({ config })
    const [{ docs: services }, { docs: portfolio }, { docs: blogPosts }] = await Promise.all([
      payload.find({ collection: 'services', limit: 100 }),
      payload.find({ collection: 'portfolio', limit: 100 }),
      payload.find({ collection: 'blog-posts', limit: 100 }),
    ])

    const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
      url: `${baseUrl}/services/${s.slug}`,
      lastModified: new Date(s.updatedAt as string),
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

    const portfolioPages: MetadataRoute.Sitemap = portfolio.map((p) => ({
      url: `${baseUrl}/portfolio/${p.slug}`,
      lastModified: new Date(p.updatedAt as string),
      changeFrequency: 'monthly',
      priority: 0.6,
    }))

    const blogPages: MetadataRoute.Sitemap = blogPosts.map((p) => ({
      url: `${baseUrl}/blog/${p.slug}`,
      lastModified: new Date((p.publishedAt ?? p.updatedAt) as string),
      changeFrequency: 'yearly',
      priority: 0.6,
    }))

    return [...staticPages, ...servicePages, ...portfolioPages, ...blogPages]
  } catch {
    return staticPages
  }
}
