interface JsonLdProps {
  data: Record<string, unknown>
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'CV Netizen Media Solusindo',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/logo.png`,
    description:
      'Professional IT Consultant: Infrastructure, System Admin, Cybersecurity, Web Development, Cloud Administration.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Contoh No. 123',
      addressLocality: 'Surabaya',
      addressRegion: 'Jawa Timur',
      postalCode: '60000',
      addressCountry: 'ID',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+62-812-3456-7890',
      contactType: 'customer service',
      availableLanguage: ['Indonesian', 'English'],
    },
    sameAs: [],
  }

  return <JsonLd data={data} />
}

export function LocalBusinessJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'CV Netizen Media Solusindo',
    description: 'Professional IT Consultant in Surabaya',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    telephone: '+62-812-3456-7890',
    email: 'info@netizenmedia.co.id',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Jl. Contoh No. 123',
      addressLocality: 'Surabaya',
      addressRegion: 'Jawa Timur',
      postalCode: '60000',
      addressCountry: 'ID',
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00',
    },
    priceRange: '$$',
  }

  return <JsonLd data={data} />
}
