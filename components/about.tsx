'use client'

import { motion } from 'framer-motion'
import { Check, MessageCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { siteConfig } from '@/lib/site'

const highlights = [
  'Personalized consultations',
  'Expert, certified stylists',
  'Relaxing luxury atmosphere',
  'Premium professional products',
  'A consistent, flawless experience',
]

export function About() {
  return (
    <section id="about" className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal className="relative">
          <div className="group relative overflow-hidden rounded-2xl">
            <motion.img
              src="/images/about.png"
              alt="Expert stylist working with a client at Luxe & Co. Salon"
              className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-charcoal/10" />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-xl bg-charcoal px-7 py-5 shadow-xl sm:block lg:-right-6">
            <p className="font-serif text-3xl text-gold">15+</p>
            <p className="text-xs uppercase tracking-[0.2em] text-cream/70">
              Years of Artistry
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gold">
            Our Story
          </p>
          <h2 className="text-balance font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Where Beauty Meets Craftsmanship
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            At Luxe & Co., every visit is a curated ritual. Our master stylists
            blend technical precision with an artist&apos;s eye, ensuring your
            look is as individual as you are. From the moment you arrive, you
            are enveloped in a calm, refined space designed for indulgence.
          </p>

          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gold/15">
                  <Check className="size-3.5 text-gold" />
                </span>
                <span className="text-sm text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>

          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:scale-105 hover:bg-charcoal/90"
          >
            <MessageCircle className="size-4" />
            Book Your Visit
          </a>
        </Reveal>
      </div>
    </section>
  )
}
