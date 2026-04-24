'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const DEFAULT_CLIENTS = [
  { name: 'Qapsule', icon: '◎', logoUrl: null },
  { name: 'Telkom', icon: '◈', logoUrl: null },
  { name: 'BCA Digital', icon: '◆', logoUrl: null },
  { name: 'Pertamina', icon: '◇', logoUrl: null },
  { name: 'Tokopedia', icon: '⭡', logoUrl: null },
  { name: 'Gojek', icon: '●', logoUrl: null },
  { name: 'Astra Intl', icon: '◈', logoUrl: null },
  { name: 'Bukalapak', icon: '◎', logoUrl: null },
]

const ICONS = ['◎', '◈', '◆', '◇', '⭡', '●']

export interface TrustedBySectionProps {
  heading?: string
  clients?: { name: string; logoUrl?: string | null }[]
}

export function TrustedBySection({
  heading = 'Trusted by Companies Across Indonesia',
  clients = DEFAULT_CLIENTS,
}: TrustedBySectionProps) {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      {/* Floating geometric shape */}
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, -3, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-20 top-0 hidden lg:block"
      >
        <svg viewBox="0 0 200 200" className="w-72 h-72 opacity-30" fill="none">
          <polygon points="100,10 180,60 180,140 100,190 20,140 20,60" stroke="rgba(255,255,255,0.06)" strokeWidth="1" fill="rgba(255,255,255,0.02)" />
        </svg>
      </motion.div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
            {heading}
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center items-center gap-x-10 gap-y-6 max-w-3xl mx-auto">
          {clients.map((client, i) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-muted-foreground/60 hover:text-muted-foreground transition-colors duration-200"
            >
              {client.logoUrl ? (
                <Image src={client.logoUrl} alt={client.name} width={80} height={32} className="h-8 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity" />
              ) : (
                <>
                  <span className="text-blue-400 text-lg">{ICONS[i % ICONS.length]}</span>
                  <span className="font-heading font-semibold text-base whitespace-nowrap">{client.name}</span>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
