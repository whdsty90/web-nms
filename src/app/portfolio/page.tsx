import type { Metadata } from 'next'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { PortfolioGrid } from '@/components/portfolio/PortfolioGrid'

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Lihat project dan case study yang telah kami selesaikan untuk berbagai industri.',
}

export default function PortfolioPage() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Project yang Telah Kami Selesaikan"
          subtitle="Case study dari berbagai industri yang membuktikan kualitas layanan kami."
        />
        <PortfolioGrid />
      </div>
    </section>
  )
}
