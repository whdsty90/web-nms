'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

function GeoShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="100,10 180,60 180,140 100,190 20,140 20,60" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="rgba(255,255,255,0.02)" />
      <polygon points="100,30 160,65 160,135 100,170 40,135 40,65" stroke="rgba(255,255,255,0.04)" strokeWidth="1" fill="transparent" />
    </svg>
  )
}

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Ambient blue glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/8 rounded-full blur-[120px]" />

      {/* Floating geometric shapes */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-16 top-32 hidden lg:block"
      >
        <GeoShape className="w-48 h-48 opacity-60" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 15, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-8 bottom-32 hidden lg:block"
      >
        <GeoShape className="w-64 h-64 opacity-40" />
      </motion.div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left - Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm text-blue-400 mb-8">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              IT Consultant Profesional
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[1.08] tracking-tight">
              Empowering{' '}
              <span className="text-gradient">Superior</span>{' '}
              IT Solutions for Business
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-lg">
              Infrastructure, keamanan, dan pengembangan digital — semua yang
              bisnis Anda butuhkan untuk sukses di era digital.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 text-base cursor-pointer"
              >
                <Link href="/contact">
                  Konsultasi Gratis
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/10 hover:bg-white/5 px-8 h-12 text-base cursor-pointer"
              >
                <Link href="/services">Explore more</Link>
              </Button>
            </div>

            {/* Handwritten-style note */}
            <p className="mt-8 text-sm text-muted-foreground italic">
              Building Enterprise Growth: An Efficient Blueprint
            </p>
          </motion.div>

          {/* Right - Image with blending + floating cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Hero Image - blends into background */}
            <div className="relative rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700&h=800&fit=crop&crop=face"
                alt="IT Professional"
                width={700}
                height={800}
                className="w-full h-[550px] object-cover object-top rounded-2xl image-fade"
                priority
              />
              {/* Dark overlay gradient for blending */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-l from-background/60 to-transparent" />
            </div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="absolute top-8 right-4 bg-card/90 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4 flex items-center gap-3"
            >
              <div className="flex -space-x-2">
                {[
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&crop=face',
                ].map((src, i) => (
                  <Image
                    key={i}
                    src={src}
                    alt={`Client ${i + 1}`}
                    width={32}
                    height={32}
                    className="w-8 h-8 rounded-full border-2 border-card object-cover"
                  />
                ))}
              </div>
              <div>
                <p className="text-foreground font-bold text-sm">50+</p>
                <p className="text-muted-foreground text-xs">Client & Partners</p>
              </div>
            </motion.div>

            {/* Floating Feature Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.4 }}
              className="absolute bottom-24 right-4 flex flex-col gap-2"
            >
              {['Infrastructure 24/7', 'Cybersecurity Certified', 'Cloud Migration Expert'].map((text) => (
                <div
                  key={text}
                  className="bg-card/80 backdrop-blur-xl border border-white/10 rounded-full px-4 py-2 text-xs text-muted-foreground"
                >
                  {text}
                </div>
              ))}
            </motion.div>

            {/* Floating icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.3 }}
              className="absolute top-1/3 -left-6 w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30"
            >
              <Users className="h-5 w-5 text-white" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
