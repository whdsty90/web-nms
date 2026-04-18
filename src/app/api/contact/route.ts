import { NextResponse } from 'next/server'
import { contactFormSchema } from '@/lib/validations'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const data = contactFormSchema.parse(body)

    // TODO: Save to database (Payload CMS) when available
    // TODO: Send email via Resend when API key is configured

    console.log('Contact form submission:', data)

    return NextResponse.json(
      { success: true, message: 'Pesan berhasil dikirim! Kami akan menghubungi Anda segera.' },
      { status: 200 }
    )
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { success: false, message: 'Data tidak valid. Mohon periksa kembali form Anda.' },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { success: false, message: 'Terjadi kesalahan. Silakan coba lagi.' },
      { status: 500 }
    )
  }
}
