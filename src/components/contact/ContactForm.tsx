'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, Send, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { contactFormSchema, type ContactFormData } from '@/lib/validations'

const serviceOptions = [
  { value: '', label: 'Pilih layanan...' },
  { value: 'it-infrastructure', label: 'IT Infrastructure' },
  { value: 'system-admin', label: 'System Admin' },
  { value: 'cybersecurity', label: 'Cybersecurity' },
  { value: 'web-development', label: 'Web Development' },
  { value: 'cloud-administration', label: 'Cloud Administration' },
  { value: 'it-consulting', label: 'IT Consulting' },
  { value: 'other', label: 'Lainnya' },
]

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  })

  async function onSubmit(data: ContactFormData) {
    setStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await res.json()

      if (result.success) {
        setStatus('success')
        setMessage(result.message)
        reset()
      } else {
        setStatus('error')
        setMessage(result.message)
      }
    } catch {
      setStatus('error')
      setMessage('Terjadi kesalahan jaringan. Silakan coba lagi.')
    }
  }

  if (status === 'success') {
    return (
      <div className="text-center py-8">
        <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
        <h3 className="font-heading text-xl font-bold text-foreground mb-2">
          Pesan Terkirim!
        </h3>
        <p className="text-muted-foreground mb-6">{message}</p>
        <Button
          onClick={() => setStatus('idle')}
          variant="outline"
          className="cursor-pointer"
        >
          Kirim Pesan Lain
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">
          Nama Lengkap <span className="text-destructive">*</span>
        </Label>
        <Input
          id="name"
          placeholder="Nama Anda"
          {...register('name')}
          aria-invalid={!!errors.name}
          className="min-h-[48px]"
        />
        {errors.name && (
          <p className="text-sm text-destructive" role="alert">
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">
          Email <span className="text-destructive">*</span>
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="email@perusahaan.com"
          {...register('email')}
          aria-invalid={!!errors.email}
          className="min-h-[48px]"
        />
        {errors.email && (
          <p className="text-sm text-destructive" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Nomor Telepon</Label>
        <Input
          id="phone"
          type="tel"
          placeholder="08xx-xxxx-xxxx"
          {...register('phone')}
          aria-invalid={!!errors.phone}
          className="min-h-[48px]"
        />
        {errors.phone && (
          <p className="text-sm text-destructive" role="alert">
            {errors.phone.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="service">
          Layanan <span className="text-destructive">*</span>
        </Label>
        <select
          id="service"
          {...register('service')}
          aria-invalid={!!errors.service}
          className="flex h-12 w-full rounded-md border border-input bg-background px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
        >
          {serviceOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.service && (
          <p className="text-sm text-destructive" role="alert">
            {errors.service.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">
          Pesan <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id="message"
          placeholder="Ceritakan kebutuhan IT Anda..."
          rows={5}
          {...register('message')}
          aria-invalid={!!errors.message}
        />
        {errors.message && (
          <p className="text-sm text-destructive" role="alert">
            {errors.message.message}
          </p>
        )}
      </div>

      {status === 'error' && (
        <div className="p-4 bg-destructive/10 text-destructive rounded-lg text-sm" role="alert" aria-live="polite">
          {message}
        </div>
      )}

      <Button
        type="submit"
        disabled={status === 'loading'}
        className="w-full rounded-full bg-primary hover:bg-primary/90 text-primary-foreground min-h-[48px] cursor-pointer"
      >
        {status === 'loading' ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Mengirim...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Kirim Pesan
          </>
        )}
      </Button>
    </form>
  )
}
