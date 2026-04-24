'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'

const DEFAULT_STATS = [
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 200, suffix: '+', label: 'Projects Completed' },
  { value: 50, suffix: '+', label: 'Happy Clients' },
  { value: 99, suffix: '%', label: 'Uptime Guarantee' },
]

export interface WhyChooseUsProps {
  heading?: string
  subtitle?: string
  stats?: { value: number; suffix: string; label: string }[]
}

export function WhyChooseUs({
  heading = 'The IT Partner You Need',
  subtitle = 'Our experience and dedication guarantee the best quality service for your business.',
  stats = DEFAULT_STATS,
}: WhyChooseUsProps) {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent" />
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <SectionHeading
          eyebrow="Why Us"
          title={heading}
          subtitle={subtitle}
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
              className="text-center p-6 lg:p-8 rounded-2xl bg-card border border-border"
            >
              <p className="font-heading text-4xl md:text-5xl font-bold text-gradient">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
