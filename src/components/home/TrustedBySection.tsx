'use client'

import { motion } from 'framer-motion'

const clients = [
  'PT Telkom Indonesia',
  'Bank BCA',
  'Pertamina',
  'Tokopedia',
  'Gojek',
  'Astra International',
]

export function TrustedBySection() {
  return (
    <section className="py-12 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-wider">
          Dipercaya oleh Perusahaan Terkemuka
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {clients.map((client, i) => (
            <motion.div
              key={client}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
              viewport={{ once: true }}
              className="text-muted-foreground/50 hover:text-muted-foreground transition-colors duration-200"
            >
              <div className="h-10 flex items-center justify-center px-4">
                <span className="font-heading font-semibold text-sm whitespace-nowrap">
                  {client}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
