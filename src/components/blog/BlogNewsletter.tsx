'use client'

import { useState } from 'react'
import { Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function BlogNewsletter() {
  const [email, setEmail] = useState('')

  return (
    <div className="rounded-2xl bg-card border border-border p-8 lg:p-10 sticky top-28">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
          <Mail className="h-5 w-5 text-blue-400" />
        </div>
      </div>
      <h3 className="font-heading text-xl lg:text-2xl font-bold text-foreground mb-3 leading-tight">
        Our Subscribe delivers fresh updates to your inbox
      </h3>
      <p className="text-sm text-muted-foreground mb-6">
        A weekly digest to help you of latest news, articles and resources
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          setEmail('')
        }}
        className="space-y-3"
      >
        <Input
          type="email"
          placeholder="Enter email address."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-white/5 border-white/10 min-h-[48px] text-sm placeholder:text-muted-foreground/60"
        />
        <Button
          type="submit"
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground min-h-[48px] cursor-pointer rounded-lg"
        >
          Subscribe
        </Button>
      </form>
    </div>
  )
}
