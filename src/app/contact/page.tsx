import type { Metadata } from 'next'
import { MapPin, Phone, Mail, Clock, MessageCircle, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ContactForm } from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: 'Kontak',
  description:
    'Hubungi CV Netizen Media Solusindo untuk konsultasi IT gratis. Kami siap membantu bisnis Anda.',
}

const contactInfo = [
  { icon: MapPin, label: 'Alamat', value: 'Jl. Contoh No. 123, Surabaya, Jawa Timur 60000' },
  { icon: Phone, label: 'Telepon', value: '+62 812-3456-7890' },
  { icon: Mail, label: 'Email', value: 'info@netizenmedia.co.id' },
  { icon: Clock, label: 'Jam Operasional', value: 'Senin - Jumat, 08:00 - 17:00 WIB' },
]

const trustedLogos = ['Qapsule', 'Telkom', 'BCA Digital', 'Tokopedia', 'Gojek']

export default function ContactPage() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || '6281234567890'
  const message = encodeURIComponent(
    'Halo, saya ingin konsultasi tentang layanan IT.'
  )

  return (
    <>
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
                Hubungi kami untuk konsultasi IT gratis atau kirim email ke{' '}
                <a href="mailto:info@netizenmedia.co.id" className="text-blue-400 hover:underline">
                  info@netizenmedia.co.id
                </a>{' '}
                dan kami akan segera merespons.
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
                Kirim pesan dan tim kami akan segera menghubungi Anda.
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
