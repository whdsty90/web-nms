import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { SectionHeading } from '@/components/shared/SectionHeading'
import { portfolioItems, getPortfolioBySlug, categories } from '@/data/portfolio'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return portfolioItems.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const item = getPortfolioBySlug(params.slug)
  if (!item) return { title: 'Project Tidak Ditemukan' }
  return {
    title: item.title,
    description: `Case study: ${item.title} untuk ${item.client}. ${item.result}`,
  }
}

export default function PortfolioDetailPage({ params }: Props) {
  const item = getPortfolioBySlug(params.slug)
  if (!item) notFound()

  const categoryLabel =
    categories.find((c) => c.value === item.category)?.label ?? item.category

  return (
    <>
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4 lg:px-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors duration-200 mb-6 cursor-pointer"
          >
            <ArrowLeft className="mr-1 h-4 w-4" />
            Kembali ke Portfolio
          </Link>
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary" className="capitalize">
              {categoryLabel}
            </Badge>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
            {item.title}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Client: <span className="font-medium text-foreground">{item.client}</span>
          </p>
        </div>
      </section>

      {/* Case Study */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <div className="grid gap-8">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  Tantangan
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.challenge}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  Solusi
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.solution}
                </p>
              </CardContent>
            </Card>
            <Card className="border-accent/30 bg-accent/5">
              <CardContent className="pt-6">
                <h3 className="font-heading text-xl font-bold text-foreground mb-3">
                  Hasil
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.result}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Technologies */}
          <div className="mt-12">
            <SectionHeading
              title="Teknologi yang Digunakan"
              align="left"
            />
            <div className="flex flex-wrap gap-2">
              {item.technologies.map((tech) => (
                <Badge key={tech} variant="outline" className="text-sm px-3 py-1">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h3 className="font-heading text-2xl font-bold mb-4">
            Ingin Hasil Serupa?
          </h3>
          <p className="text-primary-foreground/70 mb-6 max-w-md mx-auto">
            Diskusikan project Anda dengan tim ahli kami.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground cursor-pointer"
          >
            <Link href="/contact">
              Konsultasi Gratis
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  )
}
