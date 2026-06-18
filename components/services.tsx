'use client'

import { Scissors, Palette, Sparkles, Hand, ArrowRight } from 'lucide-react'
import { Reveal, RevealStagger, RevealItem } from '@/components/reveal'
import { siteConfig } from '@/lib/site'

const services = [
  {
    icon: Scissors,
    title: 'Precision Haircuts',
    description:
      'Tailored cuts, expert styling, and personalized finishes for every face shape.',
    price: 'From ₹799',
  },
  {
    icon: Palette,
    title: 'Master Hair Coloring',
    description:
      'Balayage, highlights, global color, and seamless color correction.',
    price: 'From ₹2,999',
  },
  {
    icon: Sparkles,
    title: 'Luxury Hair Rituals',
    description:
      'Deep repair, hydration, and shine restoration treatments for healthy hair.',
    price: 'From ₹1,999',
  },
  {
    icon: Hand,
    title: 'Nail & Aesthetic Care',
    description:
      'Manicures, nail art, grooming, and refined beauty enhancements.',
    price: 'From ₹699',
  },
]

export function Services() {
  return (
    <section id="services" className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gold">
            What We Offer
          </p>
          <h2 className="text-balance font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Featured Services
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Curated treatments delivered by award-winning stylists using only
            premium products.
          </p>
        </Reveal>

        <RevealStagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <RevealItem key={service.title}>
              <div className="group flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-2 hover:border-gold/50 hover:shadow-xl hover:shadow-charcoal/5">
                <span className="flex size-14 items-center justify-center rounded-xl bg-gold/12 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-gold-foreground">
                  <service.icon className="size-7" />
                </span>
                <h3 className="mt-6 font-serif text-xl text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <p className="mt-5 font-serif text-lg text-gold">
                  {service.price}
                </p>
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition-colors hover:text-gold"
                >
                  Learn More
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  )
}
