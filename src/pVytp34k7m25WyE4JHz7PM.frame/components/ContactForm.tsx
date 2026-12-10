import React, { useState } from 'react'
import { Mail } from 'lucide-react'

import { BUSINESS } from '../../shared/laafffair/business'
import { Cta } from '../../shared/laafffair/Cta'

/**
 * Composes the message in the guest's own email app, addressed to La Afffair.
 * Nothing is "sent" by this page, so the confirmation says exactly what happened.
 */
export function ContactForm() {
  const [v, setV] = useState({ name: '', contact: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [opened, setOpened] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const er: Record<string, string> = {}
    if (v.name.trim().length < 2) er.name = 'Please add your name.'
    if (!/\S+@\S+\.\S+/.test(v.contact) && v.contact.replace(/\D/g, '').length < 10) er.contact = 'Add an email or a 10-digit phone number.'
    if (v.message.trim().length < 5) er.message = 'Tell us a little more.'
    setErrors(er)
    if (Object.keys(er).length) return
    const body = `${v.message}\n\n— ${v.name}\n${v.contact}`
    window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(`Website enquiry from ${v.name}`)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  const field = (err?: string) =>
    `w-full border-b bg-transparent py-3 text-base text-ivory placeholder:text-ivory/30 transition-colors duration-150 focus:outline-none ${err ? 'border-[#E0907F]' : 'border-ivory/25 focus:border-gold'}`

  if (opened) {
    return (
      <div role="status" className="mt-8 border-l border-gold pl-6">
        <p className="font-serif text-2xl text-ivory">Your email is ready.</p>
        <p className="mt-3 text-sm leading-relaxed text-smoke">
          We've opened your email app with the message addressed to {BUSINESS.email}. Press send there and we'll get back to you. Nothing
          opened? Write to us directly at that address.
        </p>
        <button type="button" onClick={() => setOpened(false)} className="mt-5 text-xs uppercase tracking-[0.2em] text-gold hover:underline">
          Back to the form
        </button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={submit} className="mt-8 space-y-7">
      {(
        [
          ['name', 'Name', 'Your name', 'name'],
          ['contact', 'Email or phone', 'How we reach you', 'email'],
        ] as const
      ).map(([k, label, ph, ac]) => (
        <div key={k}>
          <label htmlFor={`c-${k}`} className="mb-2 block text-[11px] font-medium uppercase tracking-[0.22em] text-ivory/70">
            {label}
          </label>
          <input id={`c-${k}`} autoComplete={ac} value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} placeholder={ph} className={field(errors[k])} />
          {errors[k] && <p role="alert" className="mt-2 text-xs text-[#E0907F]">{errors[k]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="c-message" className="mb-2 block text-[11px] font-medium uppercase tracking-[0.22em] text-ivory/70">
          Message
        </label>
        <textarea id="c-message" rows={4} value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} className={`${field(errors.message)} resize-none`} />
        {errors.message && <p role="alert" className="mt-2 text-xs text-[#E0907F]">{errors.message}</p>}
      </div>
      <Cta type="submit">
        <Mail size={14} /> Write the email
      </Cta>
    </form>
  )
}
