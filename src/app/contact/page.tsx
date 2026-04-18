import type { Metadata } from 'next'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { ContactForm } from '@/components/contact/ContactForm'

export const metadata: Metadata = {
  title: 'Kontak',
  description:
    'Hubungi CV Netizen Media Solusindo untuk konsultasi IT gratis. Kami siap membantu bisnis Anda.',
}

const contactInfo = [
  {
    icon: MapPin,
    label: 'Alamat',
    value: 'Jl. Contoh No. 123, Surabaya, Jawa Timur 60000',
  },
  {
    icon: Phone,
    label: 'Telepon',
    value: '+62 812-3456-7890',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@netizenmedia.co.id',
  },
  {
    icon: Clock,
    label: 'Jam Operasional',
    value: 'Senin - Jumat, 08:00 - 17:00 WIB',
  },
]

export default function ContactPage() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || '6281234567890'
  const message = encodeURIComponent(
    'Halo, saya ingin konsultasi tentang layanan IT.'
  )

  return (
    <>
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            eyebrow="Kontak"
            title="Hubungi Kami"
            subtitle="Konsultasikan kebutuhan IT bisnis Anda. Gratis, tanpa komitmen."
          />

          <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Form */}
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-heading text-xl font-bold text-foreground mb-6">
                  Kirim Pesan
                </h3>
                <ContactForm />
              </CardContent>
            </Card>

            {/* Info */}
            <div className="space-y-6">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-heading text-xl font-bold text-foreground mb-6">
                    Informasi Kontak
                  </h3>
                  <div className="space-y-5">
                    {contactInfo.map((info) => (
                      <div key={info.label} className="flex items-start gap-4">
                        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
                          <info.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {info.label}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {info.value}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Button
                      asChild
                      className="w-full bg-green-500 hover:bg-green-600 text-white cursor-pointer"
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
                </CardContent>
              </Card>

              {/* Map */}
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-heading text-xl font-bold text-foreground mb-4">
                    Lokasi Kami
                  </h3>
                  <div className="aspect-video rounded-lg overflow-hidden bg-muted">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253840.65295063498!2d112.6378!3d-7.2756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fbf8381ac47f%3A0x3027a76e352be40!2sSurabaya!5e0!3m2!1sid!2sid!4v1"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Lokasi CV Netizen Media Solusindo"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
