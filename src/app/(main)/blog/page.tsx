import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getPayload } from 'payload'
import config from '@payload-config'
import { BlogCategoryFilter } from '@/components/blog/BlogCategoryFilter'
import { BlogNewsletter } from '@/components/blog/BlogNewsletter'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Articles, tips, and insights about IT infrastructure, cybersecurity, cloud, and web development.',
}

const blogCategories = ['All', 'Cybersecurity', 'Cloud', 'Web Development', 'System Admin', 'Infrastructure']

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    day: 'numeric', month: 'long', year: 'numeric',
  })
}

function timeAgo(dateStr: string) {
  const now = new Date()
  const date = new Date(dateStr)
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return '1 day ago'
  if (diffDays < 30) return `${diffDays} days ago`
  return formatDate(dateStr)
}

export default async function BlogPage() {
  const payload = await getPayload({ config })
  const { docs: blogPosts } = await payload.find({
    collection: 'blog-posts',
    limit: 100,
    sort: '-publishedAt',
  })
  const featured = blogPosts.find((p) => p.featured)
  const rest = blogPosts.filter((p) => !p.featured)

  return (
    <>
      {/* Hero Header */}
      <section className="pt-20 lg:pt-28 pb-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                News, insights and<br />more
              </h1>
              <p className="mt-4 text-muted-foreground text-lg max-w-md">
                Genuine feedback from those who know us best.
              </p>
            </div>
            <BlogCategoryFilter categories={blogCategories} />
          </div>
        </div>
      </section>

      {/* Featured Grid — Exsit Style */}
      <section className="pb-20 lg:pb-28">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Large featured card (left) */}
            {featured && (
              <Link
                href={`/blog/${featured.slug}`}
                className="block group cursor-pointer"
              >
                <div className="relative h-full rounded-2xl overflow-hidden bg-card border border-border hover:border-white/10 transition-all duration-300">
                  <div className="relative w-full aspect-[4/3] overflow-hidden">
                    {featured.coverImage && typeof featured.coverImage !== 'string' ? (
                      <Image src={(featured.coverImage as { url: string }).url} alt={(featured.coverImage as { alt?: string }).alt ?? featured.title as string} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-card to-cyan-500/5 flex items-center justify-center"><span className="text-6xl opacity-20">📰</span></div>
                    )}
                  </div>
                  <div className="p-6 lg:p-8">
                    <p className="text-sm text-muted-foreground mb-3">
                      {timeAgo(featured.publishedAt as string)} • {featured.readTime} min read
                    </p>
                    <h2 className="font-heading text-xl lg:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-200">
                      {featured.title}
                    </h2>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-5">
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
                        {(featured.author as string).charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{featured.author as string}</p>
                        <p className="text-xs text-muted-foreground">{featured.authorRole as string}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            )}

            {/* 3 small horizontal cards (right) */}
            <div className="flex flex-col gap-5">
              {rest.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block group cursor-pointer"
                >
                  <div className="flex gap-4 rounded-2xl bg-card border border-border hover:border-white/10 transition-all duration-300 overflow-hidden h-full">
                    <div className="relative w-36 md:w-44 shrink-0 overflow-hidden">
                      {post.coverImage && typeof post.coverImage !== 'string' ? (
                        <Image src={(post.coverImage as { url: string }).url} alt={(post.coverImage as { alt?: string }).alt ?? post.title as string} fill className="object-cover" sizes="180px" />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/5 flex items-center justify-center"><span className="text-3xl opacity-20">📰</span></div>
                      )}
                    </div>
                    <div className="py-4 pr-4 flex flex-col justify-center">
                      <p className="text-xs text-muted-foreground mb-2">
                        {timeAgo(post.publishedAt as string)} • {post.readTime} min read
                      </p>
                      <h3 className="font-heading text-sm lg:text-base font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200">
                        {post.title}
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section Heading */}
      <section className="pb-8">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            Catch up on our newest<br />blog and articles
          </h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-lg mx-auto">
            Balanced you — and works tirelessly to help you get there.
          </p>
        </div>
      </section>

      {/* Article List + Newsletter */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Articles */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              {blogPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="block group cursor-pointer"
                >
                  <div className="flex gap-5 items-start">
                    <div className="relative w-44 md:w-56 aspect-[3/2] shrink-0 rounded-xl overflow-hidden">
                      {post.coverImage && typeof post.coverImage !== 'string' ? (
                        <Image src={(post.coverImage as { url: string }).url} alt={(post.coverImage as { alt?: string }).alt ?? post.title as string} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="240px" />
                      ) : (
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/5 flex items-center justify-center"><span className="text-3xl opacity-20">📰</span></div>
                      )}
                    </div>
                    <div className="flex flex-col justify-center py-1">
                      <p className="text-xs text-muted-foreground mb-2">
                        {timeAgo(post.publishedAt as string)} • {post.readTime} min read
                      </p>
                      <h3 className="font-heading text-base lg:text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200">
                        {post.title as string}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 hidden md:block">
                        {post.excerpt as string}
                      </p>
                      <div className="flex items-center gap-2 mt-3">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-[10px] font-bold">
                          {(post.author as string).charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-medium text-foreground">{post.author as string}</p>
                          <p className="text-[10px] text-muted-foreground">{post.authorRole as string}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Newsletter Card */}
            <div className="lg:col-span-2">
              <BlogNewsletter />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
