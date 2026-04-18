'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CTASection() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || '6281234567890'
  const message = encodeURIComponent(
    'Halo, saya ingin konsultasi tentang layanan IT.'
  )

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="font-heading text-3xl md:text-4xl font-bold">
            Siap Transformasi Digital?
          </h2>
          <p className="mt-4 text-primary-foreground/80 text-lg">
            Konsultasikan kebutuhan IT bisnis Anda dengan tim ahli kami.
            Gratis, tanpa komitmen.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground cursor-pointer"
            >
              <Link href="/contact">
                Hubungi Kami
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 cursor-pointer"
            >
              <a
                href={`https://wa.me/${waNumber}?text=${message}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Chat WhatsApp
              </a>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
