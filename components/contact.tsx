'use client'

import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { siteConfig } from '@/lib/site'

export function Contact() {
  const contactItems = [
    { icon: Phone, label: 'Phone', value: siteConfig.phone, href: siteConfig.phoneHref },
    { icon: Mail, label: 'Email', value: siteConfig.email, href: siteConfig.emailHref },
    { icon: MapPin, label: 'Address', value: siteConfig.address, href: siteConfig.mapsHref },
  ]

  return (
    <section id="contact" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gold">
            Get In Touch
          </p>
          <h2 className="text-balance font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Visit Luxe & Co. Salon
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Reserve your spot or reach out — we&apos;d love to welcome you. Book
            instantly on WhatsApp or give us a call.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={siteConfig.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-gold-foreground transition-transform hover:scale-105"
            >
              <MessageCircle className="size-4" />
              Book on WhatsApp
            </a>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-gold/50"
            >
              <Phone className="size-4 text-gold" />
              {siteConfig.phone}
            </a>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Info */}
          <Reveal className="flex flex-col gap-6">
            <div className="grid gap-4 sm:grid-cols-2">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === 'Address' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 rounded-xl border border-border bg-card p-5 transition-colors hover:border-gold/50"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold/12 text-gold">
                    <item.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-sm font-medium text-foreground group-hover:text-gold">
                      {item.value}
                    </span>
                  </span>
                </a>
              ))}
              <div className="flex items-start gap-4 rounded-xl border border-border bg-card p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-gold/12 text-gold">
                  <Clock className="size-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Hours
                  </span>
                  {siteConfig.hours.map((h) => (
                    <span
                      key={h.day}
                      className="mt-1 block text-sm font-medium text-foreground"
                    >
                      {h.day}: {h.time}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Map */}
          <Reveal delay={0.15}>
            <a
              href={siteConfig.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full min-h-72 items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary"
            >
              <div className="absolute inset-0 bg-[linear-gradient(135deg,var(--muted)_25%,transparent_25%,transparent_50%,var(--muted)_50%,var(--muted)_75%,transparent_75%,transparent)] bg-[length:24px_24px] opacity-40" />
              <span className="relative flex flex-col items-center gap-2 text-center">
                <MapPin className="size-8 text-gold transition-transform duration-300 group-hover:scale-110" />
                <span className="text-sm font-medium text-foreground">
                  View on Google Maps
                </span>
                <span className="text-xs text-muted-foreground">
                  {siteConfig.address}
                </span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
