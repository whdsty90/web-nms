import type { Metadata } from 'next'
import { MapPin, Phone, Mail, Clock, MessageCircle, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ContactForm } from '@/components/contact/ContactForm'
import { getPayload } from 'payload'
import config from '@payload-config'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact CV Netizen Media Solusindo for a free IT consultation. We are ready to help your business.',
}

const trustedLogos = ['Qapsule', 'Telkom', 'BCA Digital', 'Tokopedia', 'Gojek']

export default async function ContactPage() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || '6281234567890'
  const message = encodeURIComponent('Hello, I would like to consult about IT services.')

  let address = 'Jl. Contoh No. 123, Surabaya, East Java 60000'
  let phone = '+62 812-3456-7890'
  let email = 'info@netizenmedia.co.id'

  try {
    const payload = await getPayload({ config })
    const settings = await payload.findGlobal({ slug: 'site-settings' })
    if (settings.address) address = settings.address as string
    if (settings.phone) phone = settings.phone as string
    if (settings.email) email = settings.email as string
  } catch {
    // fallback to defaults
  }

  const contactInfo = [
    { icon: MapPin, label: 'Address', value: address },
    { icon: Phone, label: 'Phone', value: phone },
    { icon: Mail, label: 'Email', value: email },
    { icon: Clock, label: 'Business Hours', value: 'Monday - Friday, 08:00 - 17:00 WIB' },
  ]

  return (
    <>
      {/* Google Maps Section */}
      <section className="h-72 relative overflow-hidden border-b border-white/5">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.62835820083!2d112.60496235!3d-7.2574715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fbf8381ac47f%3A0x3202ebe0bb2d1b!2sSurabaya%2C%20East%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.7) brightness(0.85)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="NMS Office Location — Surabaya"
        />
        {/* Dark overlay for brand consistency */}
        <div className="absolute inset-0 bg-background/20 pointer-events-none" />
      </section>

      <section className="py-20 lg:py-28 relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 left-1/3 w-[500px] h-[300px] bg-blue-600/8 rounded-full blur-[120px]" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 max-w-6xl mx-auto">
            {/* Left - Text & info */}
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs text-blue-400 mb-6">
                <Zap className="h-3 w-3" />
                OUR CUSTOMER FEEDBACK
              </span>
              <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] tracking-tight mb-6">
                Get in touch,<br />
                let us know<br />
                how we help
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-md">
                Contact us for a free IT consultation or send an email to{' '}
                <a href={`mailto:${email}`} className="text-blue-400 hover:underline">
                  {email}
                </a>{' '}
                and we will respond promptly.
              </p>

              <div className="space-y-4 mb-10">
                {contactInfo.map((info) => (
                  <div key={info.label} className="flex items-center gap-3">
                    <info.icon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{info.value}</span>
                  </div>
                ))}
              </div>

              <p className="text-sm text-muted-foreground mb-4">Trusted by 500+ teams to empower people</p>
              <div className="flex flex-wrap items-center gap-6">
                {trustedLogos.map((name) => (
                  <span key={name} className="flex items-center gap-1.5 text-muted-foreground/50">
                    <span className="text-blue-400">◎</span>
                    <span className="font-heading font-semibold text-sm">{name}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right - Form card */}
            <div className="rounded-2xl p-8 lg:p-10 bg-card border border-white/8 card-glow">
              <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                Connect with us
              </h3>
              <p className="text-sm text-muted-foreground mb-8">
                Send a message and our team will contact you shortly.
              </p>
              <ContactForm />

              <div className="mt-6">
                <Button
                  asChild
                  className="w-full rounded-full bg-green-500 hover:bg-green-600 text-white cursor-pointer"
                >
                  <a
                    href={`https://wa.me/${waNumber}?text=${message}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="mr-2 h-4 w-4" />
                    Chat via WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
