import type { Metadata } from 'next'
import Link from 'next/link'
import { Calendar } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { blogPosts, formatDate } from '@/data/blog'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Artikel, tips, dan insight seputar IT infrastructure, cybersecurity, cloud, dan web development.',
}

export default function BlogPage() {
  const featured = blogPosts.find((p) => p.featured)
  const rest = blogPosts.filter((p) => !p.featured)

  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Blog"
          title="Artikel & Insight"
          subtitle="Tips, panduan, dan berita terkini seputar dunia IT."
        />

        {/* Featured */}
        {featured && (
          <Link
            href={`/blog/${featured.slug}`}
            className="block group cursor-pointer mb-12"
          >
            <Card className="hover:shadow-lg transition-all duration-200 border-accent/20 bg-accent/5">
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className="bg-accent text-accent-foreground text-xs">
                    Featured
                  </Badge>
                  <Badge variant="secondary" className="text-xs">
                    {featured.category}
                  </Badge>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {formatDate(featured.publishedAt)}
                  </span>
                </div>
                <CardTitle className="font-heading text-2xl group-hover:text-primary transition-colors duration-200">
                  {featured.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {featured.excerpt}
                </CardDescription>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block group cursor-pointer"
            >
              <Card className="h-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {post.category}
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {formatDate(post.publishedAt)}
                    </span>
                  </div>
                  <CardTitle className="font-heading text-lg group-hover:text-primary transition-colors duration-200 line-clamp-2">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-3">
                    {post.excerpt}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
