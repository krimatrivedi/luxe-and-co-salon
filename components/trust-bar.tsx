'use client'

import { Star, ShieldCheck, Scissors, Sparkles } from 'lucide-react'
import { Reveal, RevealStagger, RevealItem } from '@/components/reveal'

const items = [
  { icon: Star, value: '4.9', label: 'Google Rating' },
  { icon: ShieldCheck, value: '99%', label: 'Client Satisfaction' },
  { icon: Scissors, value: 'Expert', label: 'Master Stylists' },
  { icon: Sparkles, value: 'Premium', label: 'Products Only' },
]

export function TrustBar() {
  return (
    <section className="bg-charcoal py-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <RevealStagger className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {items.map((item) => (
            <RevealItem
              key={item.label}
              className="flex flex-col items-center text-center"
            >
              <item.icon className="mb-3 size-7 text-gold" />
              <p className="font-serif text-2xl text-cream sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-cream/60 sm:text-sm">
                {item.label}
              </p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
