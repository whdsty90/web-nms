'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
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
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=340&fit=crop',
    color: 'from-blue-500/20 to-blue-600/5 border-blue-500/10',
  },
  {
    title: 'Sistem Keamanan Jaringan',
    client: 'Bank Digital Nusantara',
    category: 'Cybersecurity',
    result: 'Zero breach dalam 2 tahun setelah implementasi',
    slug: 'sistem-keamanan-jaringan',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&h=340&fit=crop',
    color: 'from-emerald-500/20 to-emerald-600/5 border-emerald-500/10',
  },
  {
    title: 'Platform E-Commerce Custom',
    client: 'Retail Mart Indonesia',
    category: 'Web Development',
    result: 'Peningkatan konversi 65% dan load time < 2 detik',
    slug: 'platform-ecommerce-custom',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=340&fit=crop',
    color: 'from-violet-500/20 to-violet-600/5 border-violet-500/10',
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {portfolioItems.map((item, i) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
            >
              <Link href={`/portfolio/${item.slug}`} className="block group cursor-pointer">
                <div className={`h-full rounded-2xl p-6 lg:p-8 bg-gradient-to-br ${item.color} border transition-all duration-300 hover:-translate-y-1`}>
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={600}
                    height={340}
                    className="rounded-xl w-full h-44 object-cover mb-5"
                  />
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="secondary" className="text-xs bg-white/10 border-0">
                      {item.category}
                    </Badge>
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-1 group-hover:text-gradient transition-all duration-200">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{item.client}</p>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">Hasil:</span>{' '}
                    {item.result}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button asChild variant="outline" className="rounded-full border-white/10 hover:bg-white/5 px-6 cursor-pointer">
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
