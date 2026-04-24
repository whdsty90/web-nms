'use client'

import { MessageCircle } from 'lucide-react'

export function WhatsAppButton() {
  const waNumber = process.env.NEXT_PUBLIC_WA_NUMBER || '6281234567890'
  const message = encodeURIComponent(
    'Hello, I am interested in IT services from CV Netizen Media Solusindo.'
  )

  return (
    <a
      href={`https://wa.me/${waNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer"
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  )
}
