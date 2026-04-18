import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { services } from '@/data/services'

const iconColors = [
  'text-cyan-400', 'text-emerald-400', 'text-rose-400',
  'text-violet-400', 'text-blue-400', 'text-amber-400',
]

export const metadata: Metadata = {
  title: 'Layanan',
  description:
    'Layanan IT profesional: Infrastructure, System Admin, Cybersecurity, Web Development, Cloud, Consulting.',
}

export default function ServicesPage() {
  return (
    <>
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Layanan Kami"
            title="Solusi IT Lengkap"
            subtitle="Kami menyediakan berbagai layanan IT profesional untuk mendukung pertumbuhan bisnis Anda."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {services.map((service, i) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="block group cursor-pointer"
              >
                <div className="h-full p-6 lg:p-8 rounded-2xl bg-card border border-border hover:border-white/10 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200">
                    <service.icon className={`h-6 w-6 ${iconColors[i % iconColors.length]}`} />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {service.shortDescription}
                  </p>
                  <span className="inline-flex items-center text-sm text-blue-400 font-medium group-hover:gap-2 transition-all duration-200">
                    Selengkapnya
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto p-10 lg:p-14 rounded-3xl bg-gradient-to-br from-blue-500/10 via-card to-cyan-500/5 border border-white/10">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Butuh Solusi Custom?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Kami siap membantu Anda merancang solusi IT yang sesuai dengan kebutuhan spesifik bisnis Anda.
            </p>
            <Button
              asChild
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 cursor-pointer"
            >
              <Link href="/contact">
                Konsultasi Gratis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
