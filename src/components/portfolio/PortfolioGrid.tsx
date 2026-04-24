'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export interface PortfolioGridItem {
  slug: string
  title: string
  client: string
  category: string
  result: string
  featured: boolean
  technologies: string[]
  imageUrl?: string | null
  imageAlt?: string
}

const categories = [
  { value: 'all', label: 'All' },
  { value: 'infrastructure', label: 'Infrastructure' },
  { value: 'sysadmin', label: 'System Admin' },
  { value: 'cybersecurity', label: 'Cybersecurity' },
  { value: 'webdev', label: 'Web Development' },
  { value: 'cloud', label: 'Cloud' },
  { value: 'consulting', label: 'Consulting' },
]

interface Props {
  items: PortfolioGridItem[]
}

export function PortfolioGrid({ items }: Props) {
  const [active, setActive] = useState('all')

  const filtered =
    active === 'all'
      ? items
      : items.filter((p) => p.category === active)

  return (
    <>
      {/* Filter */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <Button
            key={cat.value}
            variant={active === cat.value ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActive(cat.value)}
            className="cursor-pointer"
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.slug}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Link
                href={`/portfolio/${item.slug}`}
                className="block group cursor-pointer"
              >
                <Card className="h-full overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
                  {/* Thumbnail */}
                  <div className="relative h-44 overflow-hidden bg-gradient-to-br from-blue-500/10 via-card to-cyan-500/5">
                    {item.imageUrl && (
                      <Image src={item.imageUrl} alt={item.imageAlt ?? item.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-60" sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                    {/* Badges over image */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs capitalize backdrop-blur-sm">
                        {categories.find((c) => c.value === item.category)?.label ?? item.category}
                      </Badge>
                      {item.featured && (
                        <Badge className="text-xs bg-accent text-accent-foreground backdrop-blur-sm">
                          Featured
                        </Badge>
                      )}
                    </div>
                  </div>
                  <CardHeader className="pt-4">
                    <CardTitle className="font-heading text-lg group-hover:text-primary transition-colors duration-200">
                      {item.title}
                    </CardTitle>
                    <CardDescription>{item.client}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      <span className="font-medium text-foreground">Result:</span>{' '}
                      {item.result}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-3">
                      {item.technologies.slice(0, 3).map((t) => (
                        <Badge key={t} variant="outline" className="text-xs">
                          {t}
                        </Badge>
                      ))}
                      {item.technologies.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{item.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  )
}
