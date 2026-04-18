'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Server, ShieldCheck, Code, Cloud, Monitor, Headphones } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { SectionHeading } from '@/components/shared/SectionHeading'

const services = [
  {
    icon: Server,
    title: 'IT Infrastructure',
    description: 'Setup jaringan, server, CCTV, dan infrastruktur IT enterprise.',
    href: '/services/it-infrastructure',
  },
  {
    icon: Monitor,
    title: 'System Admin',
    description: 'Manajemen server, monitoring, maintenance, dan optimasi sistem.',
    href: '/services/system-admin',
  },
  {
    icon: ShieldCheck,
    title: 'Cybersecurity',
    description: 'Audit keamanan, firewall, penetration testing, dan proteksi data.',
    href: '/services/cybersecurity',
  },
  {
    icon: Code,
    title: 'Web Development',
    description: 'Pembuatan website, aplikasi web, dan sistem informasi custom.',
    href: '/services/web-development',
  },
  {
    icon: Cloud,
    title: 'Cloud Administration',
    description: 'Migrasi cloud, manajemen AWS/GCP/Azure, dan DevOps.',
    href: '/services/cloud-administration',
  },
  {
    icon: Headphones,
    title: 'IT Consulting',
    description: 'Konsultasi strategi IT, transformasi digital, dan perencanaan.',
    href: '/services/it-consulting',
  },
]

export function ServicesOverview() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Layanan Kami"
          title="Solusi IT Lengkap untuk Bisnis Anda"
          subtitle="Kami menyediakan berbagai layanan IT profesional untuk mendukung pertumbuhan bisnis Anda."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              viewport={{ once: true }}
            >
              <Link href={service.href} className="block group cursor-pointer">
                <Card className="h-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 border-border">
                  <CardHeader>
                    <service.icon className="h-10 w-10 text-primary mb-3 group-hover:text-accent transition-colors duration-200" />
                    <CardTitle className="font-heading text-lg">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
