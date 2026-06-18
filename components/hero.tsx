'use client'

import { motion } from 'framer-motion'
import { Star, Users, Award, MessageCircle } from 'lucide-react'
import { siteConfig } from '@/lib/site'

const badges = [
  { icon: Star, label: '4.9★ Google Rating' },
  { icon: Users, label: '1,500+ Happy Clients' },
  { icon: Award, label: 'Award-Winning Stylists' },
]

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <motion.img
          src="/images/hero.png"
          alt="Luxe & Co. luxury salon interior"
          className="size-full object-cover"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 pt-24 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-5 text-sm font-medium uppercase tracking-[0.35em] text-gold"
        >
          Premium Hair & Beauty Studio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-balance font-serif text-4xl leading-tight text-cream sm:text-6xl lg:text-7xl"
        >
          Elevate Your Style.{' '}
          <span className="text-gold">Define Your Look.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-cream/80 sm:text-lg"
        >
          Experience premium hair styling, coloring, and luxury beauty rituals
          tailored exclusively for you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-gold-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-gold/40 sm:w-auto"
          >
            <MessageCircle className="size-5" />
            Book Now
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault()
              const element = document.getElementById('services')
              if (element) {
                const headerOffset = 80
                const elementPosition = element.getBoundingClientRect().top
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                window.history.pushState({}, '', '#services')
              }
            }}
            className="inline-flex w-full items-center justify-center rounded-full border border-cream/40 px-8 py-4 text-sm font-semibold text-cream backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-cream/5 hover:text-gold sm:w-auto"
          >
            View Services
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="mx-auto mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-cream/15 pt-8"
        >
          {badges.map((b) => (
            <div key={b.label} className="flex items-center gap-2">
              <b.icon className="size-5 text-gold" />
              <span className="text-sm font-medium text-cream/90">
                {b.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
