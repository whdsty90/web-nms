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

const iconColors = [
  'text-cyan-400', 'text-emerald-400', 'text-rose-400',
  'text-violet-400', 'text-blue-400', 'text-amber-400',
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              viewport={{ once: true }}
            >
              <Link href={service.href} className="block group cursor-pointer">
                <div className="h-full p-6 lg:p-8 rounded-2xl bg-card border border-border hover:border-white/10 hover:card-glow transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200">
                    <service.icon className={`h-6 w-6 ${iconColors[i]}`} />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-gradient transition-all duration-200">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
