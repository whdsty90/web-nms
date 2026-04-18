import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

const services = [
  { label: 'IT Infrastructure', href: '/services/it-infrastructure' },
  { label: 'System Admin', href: '/services/system-admin' },
  { label: 'Cybersecurity', href: '/services/cybersecurity' },
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'Cloud Administration', href: '/services/cloud-administration' },
]

const quickLinks = [
  { label: 'Tentang Kami', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Kontak', href: '/contact' },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl font-bold mb-4">
              CV Netizen Media Solusindo
            </h3>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Konsultan IT profesional untuk infrastruktur, keamanan, dan
              pengembangan solusi digital bisnis Anda.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Layanan</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200 cursor-pointer"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Tautan</h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors duration-200 cursor-pointer"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-primary-foreground/70">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>Alamat perusahaan</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-primary-foreground/70">
                <Mail className="h-4 w-4 shrink-0" />
                <span>info@netizenmedia.co.id</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <p className="text-center text-sm text-primary-foreground/50">
            &copy; {new Date().getFullYear()} CV Netizen Media Solusindo. All
            rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
