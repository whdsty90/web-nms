import { z } from 'zod'

export const contactFormSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  email: z.string().email('Email tidak valid'),
  phone: z.string().min(10, 'Nomor telepon minimal 10 digit').optional().or(z.literal('')),
  service: z.string().min(1, 'Pilih layanan yang diinginkan'),
  message: z.string().min(10, 'Pesan minimal 10 karakter'),
})

export type ContactFormData = z.infer<typeof contactFormSchema>
