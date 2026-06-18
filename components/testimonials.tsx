'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const reviews = [
  {
    quote:
      'The atmosphere is incredible and the stylists truly understand what suits you best.',
    name: 'Sarah M.',
  },
  {
    quote:
      'My balayage looks amazing and still turns heads weeks later.',
    name: 'Emily R.',
  },
  {
    quote:
      'Booking was effortless and the service exceeded every expectation.',
    name: 'Jessica L.',
  },
  {
    quote: 'The best salon experience I&apos;ve had in years.',
    name: 'Olivia K.',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)

  const next = useCallback(
    () => setIndex((i) => (i + 1) % reviews.length),
    [],
  )
  const prev = () =>
    setIndex((i) => (i - 1 + reviews.length) % reviews.length)

  useEffect(() => {
    const t = setInterval(next, 6000)
    return () => clearInterval(t)
  }, [next])

  return (
    <section id="testimonials" className="bg-charcoal py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gold">
            Client Love
          </p>
          <h2 className="text-balance font-serif text-3xl leading-tight text-cream sm:text-4xl lg:text-5xl">
            What Our Clients Say
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="relative mt-12">
          <Quote className="mx-auto mb-6 size-10 text-gold/40" />
          <div className="relative min-h-[180px] sm:min-h-[150px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <div className="mb-5 flex justify-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-5 fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="text-balance font-serif text-xl leading-relaxed text-cream sm:text-2xl">
                  &ldquo;{reviews[index].quote.replace('&apos;', "'")}&rdquo;
                </p>
                <p className="mt-6 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                  {reviews[index].name}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === index ? 'w-6 bg-gold' : 'w-2 bg-cream/30'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
