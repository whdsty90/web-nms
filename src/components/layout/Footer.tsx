import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'
import { getPayload } from 'payload'
import config from '@payload-config'

const serviceLinks = [
  { label: 'IT Infrastructure', href: '/services/it-infrastructure' },
  { label: 'System Admin', href: '/services/system-admin' },
  { label: 'Cybersecurity', href: '/services/cybersecurity' },
  { label: 'Web Development', href: '/services/web-development' },
  { label: 'Cloud Administration', href: '/services/cloud-administration' },
]

const quickLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export async function Footer() {
  let companyName = 'CV Netizen Media Solusindo'
  let phone = '+62 812-3456-7890'
  let email = 'info@netizenmedia.co.id'
  let address = 'Surabaya, East Java'
  let footerText = ''

  try {
    const payload = await getPayload({ config })
    const settings = await payload.findGlobal({ slug: 'site-settings' })
    if (settings.companyName) companyName = settings.companyName as string
    if (settings.phone) phone = settings.phone as string
    if (settings.email) email = settings.email as string
    if (settings.address) address = settings.address as string
    if (settings.footerText) footerText = settings.footerText as string
  } catch {
    // fallback to defaults
  }

  const copyright = footerText || `© ${new Date().getFullYear()} ${companyName}. All rights reserved.`

  return (
    <footer className="bg-card border-t border-white/5">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl font-bold mb-4">{companyName}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Professional IT consultant for infrastructure, security, and
              digital solution development for your business.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {serviceLinks.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-pointer">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>{address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0" />
                <span>{phone}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0" />
                <span>{email}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <p className="text-center text-sm text-muted-foreground">{copyright}</p>
        </div>
      </div>
    </footer>
  )
}
