'use client'

import { InstagramIcon } from '@/components/icons'
import { Reveal, RevealStagger, RevealItem } from '@/components/reveal'
import { siteConfig } from '@/lib/site'

const images = [
  { src: '/images/gallery-1.png', alt: 'Balayage hair transformation' },
  { src: '/images/gallery-2.png', alt: 'Rich brunette hair coloring result' },
  { src: '/images/gallery-3.png', alt: 'Premium salon interior' },
  { src: '/images/gallery-4.png', alt: 'Elegant nail art manicure' },
  { src: '/images/gallery-5.png', alt: 'Glamorous styling session' },
  { src: '/images/gallery-6.png', alt: 'Special occasion updo hairstyle' },
]

export function Gallery() {
  return (
    <section id="gallery" className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-gold">
            Our Work
          </p>
          <h2 className="text-balance font-serif text-3xl leading-tight text-foreground sm:text-4xl lg:text-5xl">
            Recent Transformations
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            A glimpse into the artistry that defines every Luxe & Co.
            experience.
          </p>
        </Reveal>

        <RevealStagger className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3">
          {images.map((img, i) => (
            <RevealItem
              key={img.src}
              className={i === 0 ? 'col-span-2 md:col-span-1 md:row-span-2' : ''}
            >
              <div className="group relative h-full overflow-hidden rounded-xl">
                <img
                  src={img.src || '/placeholder.svg'}
                  alt={img.alt}
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    i === 0 ? 'h-full min-h-64' : 'aspect-square'
                  }`}
                />
                <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-500 group-hover:bg-charcoal/30" />
              </div>
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal className="mt-12 text-center">
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:scale-105 hover:border-gold hover:text-gold"
          >
            <InstagramIcon className="size-5" />
            Follow Us on Instagram
          </a>
        </Reveal>
      </div>
    </section>
  )
}
