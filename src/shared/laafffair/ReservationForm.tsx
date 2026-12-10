import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react'

import { BUSINESS, whatsappLink } from './business'

function mailtoLink(message: string) {
  return `mailto:${BUSINESS.email}?subject=${encodeURIComponent('Table enquiry — La Afffair')}&body=${encodeURIComponent(message)}`
}
import { Cta } from './Cta'

export type ReservationState = 'default' | 'errors' | 'sent'

type Values = { name: string; phone: string; date: string; time: string; guests: string; request: string }
type Errors = Partial<Record<keyof Values, string>>

const EMPTY: Values = { name: '', phone: '', date: '', time: '', guests: '2', request: '' }

/**
 * Reservation enquiry. There is no booking backend yet, so the honest path is a
 * hand-off: a validated enquiry is composed into WhatsApp for the guest to send,
 * and the confirmation says exactly that — the table is confirmed by the team, not by this form.
 */
export function ReservationForm({ initialState = 'default' }: { initialState?: ReservationState }) {
  const reduce = useReducedMotion()
  const [values, setValues] = useState<Values>(
    initialState === 'sent' ? { name: 'Riya Kapoor', phone: '98110 22334', date: '2025-12-20', time: '20:00', guests: '6', request: 'Birthday dinner' } : EMPTY
  )
  const [errors, setErrors] = useState<Errors>(initialState === 'errors' ? validate(EMPTY) : {})
  const [sent, setSent] = useState(initialState === 'sent')

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) return
    const message = compose(values)
    const opened = window.open(whatsappLink(message), '_blank', 'noopener')
    if (!opened) {
      // Popup blocked: hand the same enquiry to email rather than pretending it went out.
      window.location.href = mailtoLink(message)
    }
    setSent(true)
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {sent ? (
          <motion.div
            key="sent"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
            role="status"
            className="border border-line bg-charcoal/60 p-8 sm:p-10"
          >
            <p className="font-serif text-4xl leading-tight text-ivory">
              Your enquiry is <span className="italic text-gold">ready to send.</span>
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-smoke">
              We've opened WhatsApp with your details for {values.guests} guests on {formatDate(values.date)} at {values.time}. Send the
              message there and our team will confirm your table personally — it isn't booked until they reply.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Cta href={whatsappLink(compose(values))} external>
                <MessageCircle size={14} /> Open WhatsApp again
              </Cta>
              <Cta variant="line" href={mailtoLink(compose(values))}>
                <Mail size={14} /> Email it instead
              </Cta>
              <Cta variant="line" href={`tel:${BUSINESS.phones[0].tel}`}>
                <Phone size={14} /> Call instead
              </Cta>
            </div>
            <button type="button" onClick={() => setSent(false)} className="mt-6 text-xs uppercase tracking-[0.2em] text-smoke underline-offset-4 hover:text-gold hover:underline">
              Edit enquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={submit}
            initial={false}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2"
          >
            <Field label="Your name" error={errors.name} id="r-name">
              <input id="r-name" autoComplete="name" value={values.name} onChange={set('name')} className={input(errors.name)} placeholder="Full name" />
            </Field>
            <Field label="Phone number" error={errors.phone} id="r-phone">
              <input id="r-phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set('phone')} className={input(errors.phone)} placeholder="10-digit mobile" />
            </Field>
            <Field label="Date" error={errors.date} id="r-date">
              <input id="r-date" type="date" value={values.date} onChange={set('date')} className={`${input(errors.date)} [color-scheme:dark]`} />
            </Field>
            <Field label="Preferred time" error={errors.time} id="r-time">
              <input id="r-time" type="time" value={values.time} onChange={set('time')} className={`${input(errors.time)} [color-scheme:dark]`} />
            </Field>
            <Field label="Guests" error={errors.guests} id="r-guests">
              <select id="r-guests" value={values.guests} onChange={set('guests')} className={`${input(errors.guests)} [color-scheme:dark]`}>
                {Array.from({ length: 20 }, (_, i) => String(i + 1)).map((n) => (
                  <option key={n} value={n} className="bg-charcoal">
                    {n} {n === '1' ? 'guest' : 'guests'}
                  </option>
                ))}
                <option value="20+" className="bg-charcoal">More than 20</option>
              </select>
            </Field>
            <Field label="Special request" id="r-req" optional>
              <input id="r-req" value={values.request} onChange={set('request')} className={input()} placeholder="Birthday, anniversary, seating…" />
            </Field>
            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-xs leading-relaxed text-smoke">
                Sends your enquiry to our team on WhatsApp, with email as a fallback. Your table is confirmed once they reply.
              </p>
              <Cta type="submit">
                Send enquiry <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" />
              </Cta>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function Field({ label, error, id, optional, children }: { label: string; error?: string; id: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className="mb-2 flex justify-between text-[11px] font-medium uppercase tracking-[0.22em] text-ivory/70">
        {label}
        {optional && <span className="normal-case tracking-normal text-smoke">Optional</span>}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-2 text-xs text-[#E0907F]">
          {error}
        </p>
      )}
    </div>
  )
}

const input = (err?: string) =>
  `w-full border-b bg-transparent py-3 font-sans text-base text-ivory placeholder:text-ivory/30 transition-colors duration-150 focus:outline-none ${
    err ? 'border-[#E0907F]' : 'border-ivory/25 focus:border-gold'
  }`

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please tell us your name.'
  const digits = v.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '')
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a valid 10-digit Indian mobile number.'
  if (!v.date) e.date = 'Choose a date.'
  else {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    if (new Date(v.date + 'T00:00:00') < today) e.date = 'That date has passed.'
  }
  if (!v.time) e.time = 'Choose a time.'
  if (!v.guests) e.guests = 'How many guests?'
  return e
}

function compose(v: Values) {
  return [
    `Hello La Afffair, I'd like to reserve a table.`,
    `Name: ${v.name}`,
    `Phone: ${v.phone}`,
    `Date: ${formatDate(v.date)}`,
    `Time: ${v.time}`,
    `Guests: ${v.guests}`,
    v.request ? `Request: ${v.request}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}

function formatDate(d: string) {
  if (!d) return ''
  return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}
