'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export interface CTASectionProps {
  title?: string
  subtitle?: string
  primaryButton?: { text: string; url: string }
  secondaryButton?: { text: string; url: string }
}

export function CTASection({
  title = 'Ready for Digital Transformation?',
  subtitle = 'Consult your business IT needs with our expert team. Free, no commitment.',
  primaryButton = { text: 'Contact Us', url: '/contact' },
  secondaryButton,
}: CTASectionProps) {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || '6281234567890'
  const message = encodeURIComponent('Hello, I would like to consult about IT services.')

  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto p-10 lg:p-16 rounded-3xl bg-gradient-to-br from-blue-500/10 via-card to-cyan-500/10 border border-white/10"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            <span className="text-gradient">{title}</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">{subtitle}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 cursor-pointer">
              <Link href={primaryButton.url}>
                {primaryButton.text}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            {secondaryButton ? (
              <Button asChild size="lg" variant="outline" className="rounded-full border-white/10 hover:bg-white/5 cursor-pointer">
                <Link href={secondaryButton.url}>{secondaryButton.text}</Link>
              </Button>
            ) : (
              <Button asChild size="lg" variant="outline" className="rounded-full border-white/10 hover:bg-white/5 cursor-pointer">
                <a href={`https://wa.me/${waNumber}?text=${message}`} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" />
                  Chat WhatsApp
                </a>
              </Button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
