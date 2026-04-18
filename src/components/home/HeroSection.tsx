'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, Server, Code, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Hero Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-muted-foreground mb-8">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            IT Consultant Profesional
          </span>
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] tracking-tight">
            Solusi IT untuk{' '}
            <span className="text-gradient">Transformasi</span>{' '}
            Digital Bisnis Anda
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
            Infrastructure, keamanan, dan pengembangan digital — semua yang
            bisnis Anda butuhkan untuk sukses di era digital.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-accent hover:bg-accent/90 text-accent-foreground px-8 h-12 text-base cursor-pointer"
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
              <Link href="/services">Lihat Layanan</Link>
            </Button>
          </div>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-5">
          {/* Card 1 - Large left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="md:col-span-4 bg-gradient-to-br from-emerald-500/20 to-emerald-600/5 rounded-2xl p-6 lg:p-8 border border-emerald-500/10"
          >
            <Shield className="h-8 w-8 text-emerald-400 mb-4" />
            <h3 className="font-heading text-xl font-bold text-foreground mb-2">
              Keamanan Terjamin
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Proteksi infrastruktur IT Anda dengan standar keamanan internasional.
            </p>
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-xs text-muted-foreground">50+ perusahaan trust us</p>
            <div className="mt-6">
              <Image
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=200&fit=crop"
                alt="Cybersecurity visualization"
                width={400}
                height={200}
                className="rounded-xl w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 2 - Center large */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="md:col-span-5 bg-card rounded-2xl p-6 lg:p-8 border border-border relative overflow-hidden"
          >
            <div className="relative z-10">
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6">
                Kami membantu bisnis mengoptimalkan infrastruktur IT mereka dengan
                solusi end-to-end — dari perencanaan hingga maintenance.
              </p>
              <div className="flex items-end gap-2 mb-2">
                <span className="font-heading text-6xl lg:text-7xl font-bold text-gradient">500+</span>
              </div>
              <p className="text-muted-foreground text-sm">Project selesai</p>
            </div>
            <div className="mt-6">
              <Image
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&h=250&fit=crop"
                alt="Server infrastructure"
                width={500}
                height={250}
                className="rounded-xl w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Card 3 - Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            className="md:col-span-3 bg-gradient-to-br from-blue-500/20 to-blue-600/5 rounded-2xl p-6 lg:p-8 border border-blue-500/10 flex flex-col"
          >
            <h3 className="font-heading text-lg font-bold text-foreground mb-2">
              Client Kami
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Dipercaya oleh perusahaan dari berbagai industri.
            </p>
            <div className="mt-auto">
              <div className="flex -space-x-3 mb-3">
                {[
                  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
                ].map((src, i) => (
                  <Image
                    key={i}
                    src={src}
                    alt={`Client ${i + 1}`}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full border-2 border-card object-cover"
                  />
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-card bg-accent flex items-center justify-center">
                  <span className="text-xs font-bold text-accent-foreground">+50</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Perusahaan di seluruh Indonesia</p>
            </div>
          </motion.div>

          {/* Card 4 - Bottom left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="md:col-span-3 bg-card rounded-2xl p-6 border border-border"
          >
            <Code className="h-7 w-7 text-violet-400 mb-3" />
            <h4 className="font-heading font-semibold text-foreground mb-1">Web Development</h4>
            <p className="text-sm text-muted-foreground">Website modern & aplikasi web custom.</p>
          </motion.div>

          {/* Card 5 - Bottom center */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="md:col-span-3 bg-card rounded-2xl p-6 border border-border"
          >
            <Server className="h-7 w-7 text-cyan-400 mb-3" />
            <h4 className="font-heading font-semibold text-foreground mb-1">Cloud Admin</h4>
            <p className="text-sm text-muted-foreground">AWS, GCP, Azure — migrasi & optimasi.</p>
          </motion.div>

          {/* Card 6 - Bottom right with image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.7 }}
            className="md:col-span-6 bg-gradient-to-r from-amber-500/20 to-orange-500/5 rounded-2xl p-6 lg:p-8 border border-amber-500/10"
          >
            <div className="flex items-center gap-6">
              <div className="flex-1">
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">
                  10+ Tahun Pengalaman
                </h3>
                <p className="text-sm text-muted-foreground">
                  Tim profesional berpengalaman siap membantu transformasi digital bisnis Anda.
                </p>
              </div>
              <Image
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=200&h=200&fit=crop"
                alt="Professional team"
                width={120}
                height={120}
                className="rounded-xl object-cover hidden sm:block"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
