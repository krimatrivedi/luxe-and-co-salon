'use client'

import { MessageCircle } from 'lucide-react'
import { InstagramIcon, FacebookIcon } from '@/components/icons'
import { navLinks, siteConfig } from '@/lib/site'

export function Footer() {
  return (
    <footer className="bg-charcoal pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: 'smooth' })
                window.history.pushState({}, '', '/')
              }}
              className="font-serif text-2xl text-cream"
            >
              Luxe <span className="text-gold">&</span> Co. Salon
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Premium hair styling, coloring, and luxury beauty rituals crafted
              exclusively for you.
            </p>
          </div>

          <div className="md:justify-self-center">
            <h3 className="font-serif text-lg text-cream">Quick Links</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      const targetId = link.href.replace('#', '')
                      if (targetId === 'home') {
                        window.scrollTo({ top: 0, behavior: 'smooth' })
                        window.history.pushState({}, '', '/')
                        return
                      }
                      const element = document.getElementById(targetId)
                      if (element) {
                        const headerOffset = 80
                        const elementPosition = element.getBoundingClientRect().top
                        const offsetPosition = elementPosition + window.pageYOffset - headerOffset
                        window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
                        window.history.pushState({}, '', `#${targetId}`)
                      }
                    }}
                    className="text-sm text-cream/60 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:justify-self-end">
            <h3 className="font-serif text-lg text-cream">Connect</h3>
            <div className="mt-4 flex gap-3">
              {[
                { icon: InstagramIcon, href: siteConfig.instagram, label: 'Instagram' },
                { icon: FacebookIcon, href: siteConfig.facebook, label: 'Facebook' },
                { icon: MessageCircle, href: siteConfig.whatsappHref, label: 'WhatsApp' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex size-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-all duration-300 hover:scale-110 hover:border-gold hover:bg-gold hover:text-gold-foreground"
                >
                  <s.icon className="size-5" />
                </a>
              ))}
            </div>
            <p className="mt-5 text-sm text-cream/60">{siteConfig.phone}</p>
            <p className="text-sm text-cream/60">{siteConfig.email}</p>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/10 pt-6 text-center">
          <p className="text-sm text-cream/50">
            © 2026 Luxe & Co. Salon. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
