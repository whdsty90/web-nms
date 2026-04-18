'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, Server, Code } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <p className="text-accent font-semibold text-sm uppercase tracking-wider mb-4">
              IT Consultant Terpercaya
            </p>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Solusi IT{' '}
              <span className="text-primary">Profesional</span> untuk
              Bisnis Anda
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg leading-relaxed">
              CV Netizen Media Solusindo menyediakan layanan infrastruktur,
              keamanan siber, pengembangan web, dan administrasi cloud untuk
              membantu bisnis Anda berkembang di era digital.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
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
              <Button asChild variant="outline" size="lg" className="cursor-pointer">
                <Link href="/services">Lihat Layanan</Link>
              </Button>
            </div>
          </motion.div>

          {/* Right: Visual element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl" />
              <div className="relative grid grid-cols-2 gap-6">
                <div className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200 border border-border">
                  <Server className="h-10 w-10 text-primary mb-4" />
                  <h3 className="font-heading font-semibold text-sm">Infrastructure</h3>
                  <p className="text-xs text-muted-foreground mt-1">Server, Network, CCTV</p>
                </div>
                <div className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200 border border-border mt-8">
                  <Shield className="h-10 w-10 text-accent mb-4" />
                  <h3 className="font-heading font-semibold text-sm">Cybersecurity</h3>
                  <p className="text-xs text-muted-foreground mt-1">Firewall, Audit, Protection</p>
                </div>
                <div className="bg-card rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-200 border border-border">
                  <Code className="h-10 w-10 text-secondary mb-4" />
                  <h3 className="font-heading font-semibold text-sm">Web Development</h3>
                  <p className="text-xs text-muted-foreground mt-1">Website, App, System</p>
                </div>
                <div className="bg-primary rounded-2xl p-6 shadow-md mt-8">
                  <p className="text-primary-foreground/70 text-xs">Dipercaya oleh</p>
                  <p className="font-heading text-3xl font-bold text-primary-foreground mt-1">50+</p>
                  <p className="text-primary-foreground/70 text-xs">Perusahaan</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
