'use client'

import { motion } from 'framer-motion'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { AnimatedCounter } from '@/components/shared/AnimatedCounter'

const stats = [
  { value: 10, suffix: '+', label: 'Tahun Pengalaman' },
  { value: 200, suffix: '+', label: 'Project Selesai' },
  { value: 50, suffix: '+', label: 'Client Puas' },
  { value: 99, suffix: '%', label: 'Uptime Guarantee' },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Mengapa Kami"
          title="Partner IT yang Anda Butuhkan"
          subtitle="Pengalaman dan dedikasi kami menjadi jaminan kualitas layanan terbaik untuk bisnis Anda."
          className="text-primary-foreground [&_p]:text-primary-foreground/70 [&_h2]:text-primary-foreground"
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="font-heading text-4xl md:text-5xl font-bold text-accent">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-primary-foreground/70">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
