import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getIcon } from '@/lib/icons'

const iconColors = [
  'text-cyan-400', 'text-emerald-400', 'text-rose-400',
  'text-violet-400', 'text-blue-400', 'text-amber-400',
]

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Professional IT services: Infrastructure, System Admin, Cybersecurity, Web Development, Cloud, Consulting.',
}

export default async function ServicesPage() {
  const payload = await getPayload({ config })
  const { docs: services } = await payload.find({
    collection: 'services',
    limit: 100,
    sort: 'title',
  })
  return (
    <>
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Our Services"
            title="Complete IT Solutions"
            subtitle="We provide various professional IT services to support your business growth."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {services.map((service, i) => {
              const IconComponent = getIcon(service.icon as string)
              return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="block group cursor-pointer"
              >
                <div className="relative h-full rounded-2xl bg-card border border-border hover:border-white/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                  {/* Icon hero area */}
                  <div className="relative w-full aspect-[16/9] flex items-center justify-center bg-gradient-to-br from-white/5 to-transparent">
                    <IconComponent className={`h-20 w-20 opacity-10 ${iconColors[i % iconColors.length]}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="relative px-6 pb-6 lg:px-8 lg:pb-8 -mt-8 z-10">
                    <div className="w-12 h-12 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                      <IconComponent className={`h-6 w-6 ${iconColors[i % iconColors.length]}`} />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {service.shortDescription}
                    </p>
                    <span className="inline-flex items-center text-sm text-blue-400 font-medium group-hover:gap-2 transition-all duration-200">
                      Learn more
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-2xl mx-auto p-10 lg:p-14 rounded-3xl bg-gradient-to-br from-blue-500/10 via-card to-cyan-500/5 border border-white/10">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-4">
              Need a Custom Solution?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              We are ready to help you design IT solutions tailored to your specific business needs.
            </p>
            <Button
              asChild
              className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 cursor-pointer"
            >
              <Link href="/contact">
                Free Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
