'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'

const DEFAULT_IMAGES = [
  { src: '/images/hero-1.svg', alt: 'IT Professional' },
  { src: '/images/hero-2.svg', alt: 'Business Technology Consultant' },
  { src: '/images/hero-3.svg', alt: 'Team Collaboration' },
  { src: '/images/hero-4.svg', alt: 'Cybersecurity Operations' },
]

const DEFAULT_PILLS = ['Infrastructure 24/7', 'Cybersecurity Certified', 'Cloud Migration Expert']

export interface HeroSectionProps {
  tagline?: string
  headline?: string
  subheadline?: string
  note?: string
  primaryCTA?: { text: string; url: string }
  secondaryCTA?: { text: string; url: string }
  featurePills?: string[]
  stats?: { value: string; label: string }[]
  images?: { src: string; alt: string }[]
}

function GeoShape({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="100,10 180,60 180,140 100,190 20,140 20,60" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="rgba(255,255,255,0.02)" />
      <polygon points="100,30 160,65 160,135 100,170 40,135 40,65" stroke="rgba(255,255,255,0.04)" strokeWidth="1" fill="transparent" />
    </svg>
  )
}

export function HeroSection({
  tagline = 'Professional IT Consultant',
  headline = 'Empowering Superior IT Solutions for Business',
  subheadline = 'Infrastructure, security, and digital development — everything your business needs to succeed in the digital era.',
  note = 'Building Enterprise Growth: An Efficient Blueprint',
  primaryCTA = { text: 'Free Consultation', url: '/contact' },
  secondaryCTA = { text: 'Explore more', url: '/services' },
  featurePills = DEFAULT_PILLS,
  stats = [{ value: '50+', label: 'Client & Partners' }],
  images = DEFAULT_IMAGES,
}: HeroSectionProps) {
  const [current, setCurrent] = useState(0)

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % images.length)
  }, [images.length])

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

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
              {tagline}
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[1.08] tracking-tight">
              {headline}
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-lg">
              {subheadline}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-12 text-base cursor-pointer"
              >
                <Link href={primaryCTA.url}>
                  {primaryCTA.text}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/10 hover:bg-white/5 px-8 h-12 text-base cursor-pointer"
              >
                <Link href={secondaryCTA.url}>{secondaryCTA.text}</Link>
              </Button>
            </div>

            {/* Handwritten-style note */}
            <p className="mt-8 text-sm text-muted-foreground italic">
              {note}
            </p>
          </motion.div>

          {/* Right - Image with blending + floating cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Hero Image Slideshow - crossfade with blending */}
            <div className="relative rounded-2xl overflow-hidden h-[550px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 1, ease: 'easeInOut' }}
                  className="absolute inset-0"
                >
                  <Image
                    src={images[current].src}
                    alt={images[current].alt}
                    fill
                    className="object-cover object-top rounded-2xl image-fade"
                    priority={current === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </motion.div>
              </AnimatePresence>
              {/* Dark overlay gradient for blending */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent z-[1]" />
              <div className="absolute inset-0 bg-gradient-to-l from-background/60 to-transparent z-[1]" />

              {/* Slide indicators */}
              <div className="absolute bottom-6 left-6 flex gap-2 z-[2]">
                {images.map((_: { src: string; alt: string }, i: number) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      i === current ? 'w-8 bg-blue-400' : 'w-4 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Floating Stats Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="absolute top-8 right-4 bg-card/90 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4 flex items-center gap-3"
            >
              <div className="flex -space-x-2">
                {['bg-blue-500', 'bg-emerald-500', 'bg-violet-500'].map((color, i) => (
                  <div key={i} className={`w-8 h-8 rounded-full border-2 border-card ${color} flex items-center justify-center text-white text-[10px] font-bold`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                ))}
              </div>
              <div>
                <p className="text-foreground font-bold text-sm">{stats[0]?.value ?? '50+'}</p>
                <p className="text-muted-foreground text-xs">{stats[0]?.label ?? 'Client & Partners'}</p>
              </div>
            </motion.div>

            {/* Floating Feature Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.4 }}
              className="absolute bottom-24 right-4 flex flex-col gap-2"
            >
              {featurePills.map((text: string) => (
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
