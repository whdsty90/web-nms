'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/SectionHeading'

const cardColors = [
  'from-blue-500/20 to-blue-600/5 border-blue-500/10',
  'from-emerald-500/20 to-emerald-600/5 border-emerald-500/10',
  'from-violet-500/20 to-violet-600/5 border-violet-500/10',
]

export interface FeaturedPortfolioItem {
  slug: string
  title: string
  client: string
  category: string
  result: string
}

interface Props {
  items: FeaturedPortfolioItem[]
}

export function FeaturedPortfolio({ items }: Props) {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Projects We Have Completed"
          subtitle="See how we help businesses achieve their goals through IT solutions."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
          {items.map((item, i) => (
            <motion.div
              key={item.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
            >
              <Link href={`/portfolio/${item.slug}`} className="block group cursor-pointer">
                <div className={`h-full rounded-2xl p-6 lg:p-8 bg-gradient-to-br ${cardColors[i % cardColors.length]} border transition-all duration-300 hover:-translate-y-1`}>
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
                    <span className="font-medium text-foreground">Result:</span>{' '}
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
              View All Portfolio
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
