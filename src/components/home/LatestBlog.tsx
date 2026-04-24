'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/SectionHeading'

export interface LatestBlogPost {
  slug: string
  title: string
  excerpt: string
  category: string
  publishedAt: string
}

interface Props {
  posts: LatestBlogPost[]
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function LatestBlog({ posts }: Props) {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Blog"
          title="Latest Articles & Insights"
          subtitle="Tips, guides, and the latest news from the world of IT."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {posts.map((post: LatestBlogPost, i: number) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
            >
              <Link href={`/blog/${post.slug}`} className="block group cursor-pointer">
                <div className="h-full rounded-2xl p-6 lg:p-8 bg-card border border-border hover:border-white/10 transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-2 mb-4">
                    <Badge variant="secondary" className="text-xs bg-white/10 border-0">
                      {post.category}
                    </Badge>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {formatDate(post.publishedAt)}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-3 group-hover:text-gradient transition-all duration-200 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" className="rounded-full border-white/10 hover:bg-white/5 px-6 cursor-pointer">
            <Link href="/blog">
              View All Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
