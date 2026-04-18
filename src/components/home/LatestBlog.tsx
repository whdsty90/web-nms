'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/SectionHeading'

const blogPosts = [
  {
    title: '5 Langkah Mengamankan Infrastruktur IT Perusahaan Anda',
    excerpt:
      'Pelajari langkah-langkah penting untuk melindungi infrastruktur IT perusahaan dari ancaman siber.',
    category: 'Cybersecurity',
    date: '2026-04-15',
    slug: '5-langkah-mengamankan-infrastruktur-it',
  },
  {
    title: 'Panduan Migrasi Cloud: AWS vs GCP vs Azure',
    excerpt:
      'Perbandingan lengkap tiga penyedia cloud terbesar untuk membantu Anda memilih yang tepat.',
    category: 'Cloud',
    date: '2026-04-10',
    slug: 'panduan-migrasi-cloud',
  },
  {
    title: 'Mengapa Website Cepat Penting untuk Bisnis Anda',
    excerpt:
      'Dampak kecepatan website terhadap konversi, SEO, dan pengalaman pengguna.',
    category: 'Web Development',
    date: '2026-04-05',
    slug: 'mengapa-website-cepat-penting',
  },
]

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function LatestBlog() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Blog"
          title="Artikel & Insight Terbaru"
          subtitle="Tips, panduan, dan berita terkini seputar dunia IT."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
            >
              <Link href={`/blog/${post.slug}`} className="block group cursor-pointer">
                <Card className="h-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {post.category}
                      </Badge>
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {formatDate(post.date)}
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
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" className="cursor-pointer">
            <Link href="/blog">
              Lihat Semua Artikel
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
