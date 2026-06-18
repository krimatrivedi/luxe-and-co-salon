'use client'

import { MessageCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { siteConfig } from '@/lib/site'

export function WhatsappCta() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-1/2 size-72 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-1/2 size-72 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl"
      />
      <Reveal className="relative mx-auto max-w-2xl px-5 text-center lg:px-8">
        <h2 className="text-balance font-serif text-3xl leading-tight text-cream sm:text-4xl lg:text-5xl">
          Ready For Your Next Transformation?
        </h2>
        <p className="mx-auto mt-5 max-w-lg text-pretty leading-relaxed text-cream/75">
          Book your appointment in seconds through WhatsApp. Our team responds
          quickly to confirm your perfect time slot.
        </p>
        <a
          href={siteConfig.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-gold px-9 py-4 text-base font-semibold text-gold-foreground shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-gold/40"
        >
          <MessageCircle className="size-5" />
          Chat on WhatsApp
        </a>
        <p className="mt-5 text-sm text-cream/60">{siteConfig.whatsapp}</p>
      </Reveal>
    </section>
  )
}
