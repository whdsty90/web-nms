import { NextResponse } from 'next/server'
import { contactFormSchema } from '@/lib/validations'

// In-memory rate limiter: max 5 requests per IP per 10 minutes
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()
const RATE_LIMIT = 5
const WINDOW_MS = 10 * 60 * 1000 // 10 minutes

function getRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now()
  const entry = rateLimitMap.get(ip)

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS })
    return { allowed: true, remaining: RATE_LIMIT - 1 }
  }

  if (entry.count >= RATE_LIMIT) {
    return { allowed: false, remaining: 0 }
  }

  entry.count++
  return { allowed: true, remaining: RATE_LIMIT - entry.count }
}

export async function POST(request: Request) {
  try {
    // Rate limiting
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ??
      request.headers.get('x-real-ip') ??
      'unknown'

    const { allowed, remaining } = getRateLimit(ip)

    if (!allowed) {
      return NextResponse.json(
        { success: false, message: 'Too many requests. Please wait a moment before trying again.' },
        {
          status: 429,
          headers: { 'Retry-After': '600', 'X-RateLimit-Remaining': '0' },
        }
      )
    }

    const body = await request.json()
    const data = contactFormSchema.parse(body)

    // TODO: Save to database (Payload CMS) when available
    // TODO: Send email via Resend when API key is configured

    console.log('Contact form submission:', data)

    return NextResponse.json(
      { success: true, message: 'Message sent successfully! We will contact you shortly.' },
      { status: 200 }
    )
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { success: false, message: 'Invalid data. Please check your form and try again.' },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { success: false, message: 'An error occurred. Please try again.' },
      { status: 500 }
    )
  }
}
