'use client'

import { MessageCircle } from 'lucide-react'
import { Reveal, RevealStagger, RevealItem } from '@/components/reveal'
import { siteConfig } from '@/lib/site'

const prices = [
  { name: 'Haircut', price: 'From ₹799' },
  { name: 'Hair Color', price: 'From ₹2,999' },
  { name: 'Keratin Treatment', price: 'From ₹4,999' },
  { name: 'Manicure', price: 'From ₹699' },
]

export function Pricing() {
  return (
    <section className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gold">
            Transparent Rates
          </p>
          <h2 className="text-balance font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Pricing Highlights
          </h2>
        </Reveal>

        <RevealStagger className="mt-12 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {prices.map((item) => (
            <RevealItem key={item.name}>
              <div className="flex items-center justify-between px-6 py-5 transition-colors hover:bg-secondary/60 sm:px-8">
                <span className="font-serif text-lg text-foreground sm:text-xl">
                  {item.name}
                </span>
                <span className="font-medium text-gold">{item.price}</span>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal className="mt-10 text-center">
          <a
            href={siteConfig.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-cream transition-all duration-300 hover:scale-105 hover:bg-charcoal/90"
          >
            <MessageCircle className="size-4" />
            Get Full Price List
          </a>
        </Reveal>
      </div>
    </section>
  )
}
