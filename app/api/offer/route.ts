import { NextResponse } from 'next/server'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  const form = await request.formData()
  const name = String(form.get('name') ?? '').trim()
  const email = String(form.get('email') ?? '').trim()
  const offer = String(form.get('offer') ?? '').trim()
  const website = String(form.get('website') ?? '').trim()
  const origin = new URL(request.url).origin

  if (website) return NextResponse.redirect(new URL('/?sent=1#contact', origin), 303)
  if (name.length < 2 || name.length > 100 || !emailPattern.test(email) || email.length > 254) {
    return NextResponse.redirect(new URL('/?error=invalid#contact', origin), 303)
  }
  if (offer && (!/^\d{1,10}$/.test(offer) || Number(offer) < 1)) {
    return NextResponse.redirect(new URL('/?error=invalid#contact', origin), 303)
  }

  const apiKey = process.env.RESEND_API_KEY
  const domain = process.env.RESEND_EMAIL_DOMAIN
  const recipient = process.env.DOMAIN_SALES_INBOX
  if (!apiKey || !domain || !recipient) {
    return NextResponse.redirect(new URL('/?error=unavailable#contact', origin), 303)
  }

  const safeName = name.replace(/[<>]/g, '')
  const safeEmail = email.replace(/[<>]/g, '')
  const formattedOffer = offer ? `$${Number(offer).toLocaleString('en-US')}` : 'Not specified'
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: `AgentNativeAuth inquiries <offers@${domain}>`,
      to: [recipient],
      reply_to: safeEmail,
      subject: `AgentNativeAuth.com acquisition inquiry — ${safeName}`,
      text: `New acquisition inquiry for AgentNativeAuth.com\n\nName: ${safeName}\nEmail: ${safeEmail}\nOffer: ${formattedOffer}`,
    }),
  })

  return NextResponse.redirect(new URL(response.ok ? '/?sent=1#contact' : '/?error=unavailable#contact', origin), 303)
}
