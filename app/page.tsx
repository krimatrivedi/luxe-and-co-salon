import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { TrustBar } from '@/components/trust-bar'
import { About } from '@/components/about'
import { Services } from '@/components/services'
import { Gallery } from '@/components/gallery'
import { Testimonials } from '@/components/testimonials'
import { Pricing } from '@/components/pricing'
import { WhatsappCta } from '@/components/whatsapp-cta'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { FloatingWhatsapp } from '@/components/floating-whatsapp'

export default function Page() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <Pricing />
      <WhatsappCta />
      <Contact />
      <Footer />
      <FloatingWhatsapp />
    </main>
  )
}
