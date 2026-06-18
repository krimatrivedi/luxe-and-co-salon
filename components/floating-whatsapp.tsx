'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { siteConfig } from '@/lib/site'

export function FloatingWhatsapp() {
  return (
    <a
      href={siteConfig.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-gold/50" />
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 18 }}
        className="relative flex size-14 items-center justify-center rounded-full bg-gold text-gold-foreground shadow-lg transition-transform duration-300 hover:scale-110"
      >
        <MessageCircle className="size-7" />
      </motion.span>
    </a>
  )
}
