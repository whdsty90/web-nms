'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { SectionHeading } from '@/components/shared/SectionHeading'

const DEFAULT_TESTIMONIALS = [
  {
    quote: 'The NMS team is very professional and responsive. Our network infrastructure is now much more stable and secure.',
    name: 'Ahmad Fauzi',
    title: 'IT Director',
    company: 'PT Global Teknologi',
    rating: 5,
  },
  {
    quote: 'Cloud migration went smoothly with zero downtime. Our infrastructure cost savings reached 40%.',
    name: 'Sarah Wijaya',
    title: 'CTO',
    company: 'Startup Inovasi Digital',
    rating: 5,
  },
  {
    quote: 'The website they built is very modern and fast. Our conversion rate increased significantly since launch.',
    name: 'Budi Santoso',
    title: 'Marketing Manager',
    company: 'Retail Mart Indonesia',
    rating: 5,
  },
]

export interface TestimonialItem {
  quote: string
  name: string
  title: string
  company: string
  rating: number
}

interface Props {
  testimonials?: TestimonialItem[]
}

export function TestimonialsSection({ testimonials = DEFAULT_TESTIMONIALS }: Props) {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused || testimonials.length === 0) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [isPaused, testimonials.length])

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent((c) => (c + 1) % testimonials.length)

  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Clients Say"
          subtitle="Client satisfaction is our top priority."
        />
        <div
          className="relative max-w-2xl mx-auto p-8 lg:p-12 rounded-2xl bg-card border border-border"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="text-lg md:text-xl text-foreground leading-relaxed italic">
                &ldquo;{testimonials[current].quote}&rdquo;
              </blockquote>
              <div className="mt-6">
                <p className="font-heading font-semibold text-foreground">
                  {testimonials[current].name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[current].title}, {testimonials[current].company}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              aria-label="Previous testimonial"
              className="cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    i === current ? 'w-6 bg-primary' : 'w-2 bg-border'
                  }`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              aria-label="Next testimonial"
              className="cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
