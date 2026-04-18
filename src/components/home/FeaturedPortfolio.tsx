'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/SectionHeading'

const portfolioItems = [
  {
    title: 'Migrasi Cloud Enterprise',
    client: 'PT Global Teknologi',
    category: 'Cloud',
    result: 'Penghematan biaya infrastruktur 40% dan uptime 99.9%',
    slug: 'migrasi-cloud-enterprise',
  },
  {
    title: 'Sistem Keamanan Jaringan',
    client: 'Bank Digital Nusantara',
    category: 'Cybersecurity',
    result: 'Zero breach dalam 2 tahun setelah implementasi',
    slug: 'sistem-keamanan-jaringan',
  },
  {
    title: 'Platform E-Commerce Custom',
    client: 'Retail Mart Indonesia',
    category: 'Web Development',
    result: 'Peningkatan konversi 65% dan load time < 2 detik',
    slug: 'platform-ecommerce-custom',
  },
]

export function FeaturedPortfolio() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Project yang Telah Kami Selesaikan"
          subtitle="Lihat bagaimana kami membantu bisnis mencapai tujuan mereka melalui solusi IT."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolioItems.map((item, i) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
            >
              <Link href={`/portfolio/${item.slug}`} className="block group cursor-pointer">
                <Card className="h-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {item.category}
                      </Badge>
                    </div>
                    <CardTitle className="font-heading text-lg group-hover:text-primary transition-colors duration-200">
                      {item.title}
                    </CardTitle>
                    <CardDescription>{item.client}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">Hasil:</span>{' '}
                      {item.result}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" className="cursor-pointer">
            <Link href="/portfolio">
              Lihat Semua Portfolio
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
