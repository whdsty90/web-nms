import type { Metadata } from 'next'
import { poppins, openSans } from '@/lib/fonts'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'
import { SkipToContent } from '@/components/layout/SkipToContent'
import { OrganizationJsonLd, LocalBusinessJsonLd } from '@/components/shared/JsonLd'
import { GoogleAnalytics } from '@/components/shared/GoogleAnalytics'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'CV Netizen Media Solusindo - IT Consultant',
    template: '%s | CV Netizen Media Solusindo',
  },
  description:
    'Konsultan IT profesional: Infrastructure, System Admin, Cybersecurity, Web Development, Cloud Administration.',
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
  ),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${poppins.variable} ${openSans.variable}`}>
      <body className="font-sans antialiased">
        <GoogleAnalytics />
        <OrganizationJsonLd />
        <LocalBusinessJsonLd />
        <SkipToContent />
        <Navbar />
        <main id="main-content" className="min-h-screen pt-20">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
