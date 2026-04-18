import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { services } from '@/data/services'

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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="block group cursor-pointer"
              >
                <Card className="h-full hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 border-border">
                  <CardHeader>
                    <service.icon className="h-10 w-10 text-primary mb-3 group-hover:text-accent transition-colors duration-200" />
                    <CardTitle className="font-heading text-lg">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {service.shortDescription}
                    </CardDescription>
                    <span className="inline-flex items-center text-sm text-primary font-medium mt-3 group-hover:text-accent transition-colors duration-200">
                      Selengkapnya
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </span>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
            Butuh Solusi Custom?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Kami siap membantu Anda merancang solusi IT yang sesuai dengan kebutuhan spesifik bisnis Anda.
          </p>
          <Button
            asChild
            className="bg-accent hover:bg-accent/90 text-accent-foreground cursor-pointer"
          >
            <Link href="/contact">Konsultasi Gratis</Link>
          </Button>
        </div>
      </section>
    </>
  )
}
