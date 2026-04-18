import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar, User } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { blogPosts, getBlogBySlug, formatDate } from '@/data/blog'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getBlogBySlug(params.slug)
  if (!post) return { title: 'Artikel Tidak Ditemukan' }
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export default function BlogDetailPage({ params }: Props) {
  const post = getBlogBySlug(params.slug)
  if (!post) notFound()

  return (
    <article className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        {/* Back link */}
        <Link
          href="/blog"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors duration-200 mb-8 cursor-pointer"
        >
          <ArrowLeft className="mr-1 h-4 w-4" />
          Kembali ke Blog
        </Link>

        {/* Header */}
        <header className="mb-12">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge variant="secondary">{post.category}</Badge>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              {formatDate(post.publishedAt)}
            </span>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <User className="h-4 w-4" />
              {post.author}
            </span>
          </div>
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            {post.excerpt}
          </p>
        </header>

        {/* Content */}
        <div className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary prose-li:text-muted-foreground">
          {post.content.split('\n\n').map((block, i) => {
            if (block.startsWith('## ')) {
              return (
                <h2 key={i} className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">
                  {block.replace('## ', '')}
                </h2>
              )
            }
            if (block.startsWith('- ')) {
              const items = block.split('\n').filter((l) => l.startsWith('- '))
              return (
                <ul key={i} className="list-disc pl-6 space-y-2 text-muted-foreground">
                  {items.map((item, j) => (
                    <li key={j}>{item.replace('- ', '')}</li>
                  ))}
                </ul>
              )
            }
            if (block.match(/^\d\./)) {
              const items = block.split('\n').filter((l) => l.match(/^\d/))
              return (
                <ol key={i} className="list-decimal pl-6 space-y-2 text-muted-foreground">
                  {items.map((item, j) => (
                    <li key={j}>{item.replace(/^\d+\.\s*/, '')}</li>
                  ))}
                </ol>
              )
            }
            return (
              <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                {block}
              </p>
            )
          })}
        </div>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground mb-3">Tags:</p>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}
