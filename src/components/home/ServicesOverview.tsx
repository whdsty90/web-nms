import Link from 'next/link'
import Image from 'next/image'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { getPayload } from 'payload'
import config from '@payload-config'
import { getIcon } from '@/lib/icons'

const iconColors = [
  'text-cyan-400', 'text-emerald-400', 'text-rose-400',
  'text-violet-400', 'text-blue-400', 'text-amber-400',
]

interface ServiceItem {
  id: string
  slug: string
  title: string
  shortDescription: string
  icon: string
  imageUrl: string | null
  imageAlt: string
}

export async function ServicesOverview() {
  let services: ServiceItem[] = []
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({ collection: 'services', limit: 100, sort: 'title' })
    services = docs.map((s) => {
      const img = s.image && typeof s.image !== 'string' ? s.image as { url?: string; alt?: string } : null
      return {
        id: String(s.id),
        slug: s.slug as string,
        title: s.title as string,
        shortDescription: s.shortDescription as string,
        icon: s.icon as string,
        imageUrl: img?.url ?? null,
        imageAlt: img?.alt ?? (s.title as string),
      }
    })
  } catch {
    services = []
  }

  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Complete IT Solutions for Your Business"
          subtitle="We provide various professional IT services to support your business growth."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {services.map((service, i) => {
            const IconComponent = getIcon(service.icon)
            return (
              <Link key={service.slug} href={`/services/${service.slug}`} className="block group cursor-pointer">
                <div className="relative h-full rounded-2xl bg-card border border-border hover:border-white/10 transition-all duration-300 overflow-hidden">
                  {/* Image / placeholder */}
                  <div className="relative w-full aspect-[16/9] overflow-hidden">
                    {service.imageUrl ? (
                      <Image src={service.imageUrl} alt={service.imageAlt} fill className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white/5 to-transparent">
                        <IconComponent className={`h-20 w-20 opacity-10 ${iconColors[i % iconColors.length]}`} />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="relative px-6 pb-6 lg:px-8 lg:pb-8 -mt-8 z-10">
                    <div className="w-12 h-12 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200">
                      <IconComponent className={`h-6 w-6 ${iconColors[i % iconColors.length]}`} />
                    </div>
                    <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-gradient transition-all duration-200">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
