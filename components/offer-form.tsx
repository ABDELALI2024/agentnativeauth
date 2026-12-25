'use client'

import { useState } from 'react'
import { ArrowUpRight, Check, LockKeyhole } from 'lucide-react'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/myejlknb'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export function OfferForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })

      if (response.ok) {
        setStatus('success')
        form.reset()
        return
      }

      const payload = await response.json().catch(() => null)
      const detail = Array.isArray(payload?.errors)
        ? payload.errors
            .map((entry: { message?: string }) => entry.message)
            .filter(Boolean)
            .join(' ')
        : ''
      setErrorMessage(detail || 'Something went wrong. Please email us directly instead.')
      setStatus('error')
    } catch {
      setErrorMessage('Network error. Please check your connection or email us directly.')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className="offer-form form-success" role="status" aria-live="polite">
        <span className="form-success-icon">
          <Check size={20} />
        </span>
        <h3>Inquiry received</h3>
        <p>Thanks for reaching out. Your message is on its way and we&apos;ll reply to the email you provided.</p>
        <button type="button" className="form-reset" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    )
  }

  const isSubmitting = status === 'submitting'

  return (
    <form
      className="offer-form"
      action={FORMSPREE_ENDPOINT}
      method="POST"
      onSubmit={handleSubmit}
      aria-label="Domain inquiry form"
    >
      <input type="hidden" name="_subject" value="New AgentNativeAuth.com inquiry" />
      <div className="form-heading">
        <div>
          <span>DOMAIN INQUIRY</span>
          <h3>Make an offer</h3>
        </div>
        <span className="form-lock" aria-hidden="true">
          <LockKeyhole size={16} />
        </span>
      </div>

      <label htmlFor="inquiry-name">Name</label>
      <input id="inquiry-name" name="name" type="text" placeholder="Your name" autoComplete="name" required />

      <label htmlFor="inquiry-email">Email</label>
      <input id="inquiry-email" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />

      <label htmlFor="inquiry-offer">
        <span>Offer amount</span>
        <span className="optional">OPTIONAL</span>
      </label>
      <div className="amount-input">
        <span aria-hidden="true">$</span>
        <input
          id="inquiry-offer"
          name="offer"
          type="text"
          inputMode="numeric"
          placeholder="e.g. 5,000"
          autoComplete="off"
        />
      </div>

      <label htmlFor="inquiry-message">
        <span>Message</span>
        <span className="optional">OPTIONAL</span>
      </label>
      <textarea
        id="inquiry-message"
        name="message"
        rows={4}
        placeholder="Tell us about your intended use for the domain"
      />

      <input
        className="hp-field"
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending…' : 'Send inquiry'}
        {!isSubmitting && <ArrowUpRight size={16} />}
      </button>

      <p
        className={`form-status${status === 'error' ? ' form-error' : ''}`}
        role={status === 'error' ? 'alert' : 'status'}
        aria-live="polite"
      >
        {status === 'error' ? errorMessage : ''}
      </p>

      <p className="form-privacy">Your details are only used to reply about this domain.</p>
    </form>
  )
}
