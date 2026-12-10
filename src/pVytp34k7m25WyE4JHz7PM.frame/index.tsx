import React from 'react'
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'

import { Nav } from '../shared/laafffair/Nav'
import { Footer } from '../shared/laafffair/Footer'
import { Cta } from '../shared/laafffair/Cta'
import { Eyebrow, Reveal } from '../shared/laafffair/Reveal'
import { ReservationForm, type ReservationState } from '../shared/laafffair/ReservationForm'
import { BUSINESS, whatsappLink, type Page } from '../shared/laafffair/business'

import { ContactForm } from './components/ContactForm'
import { Faq } from './components/Faq'

type Props = Partial<typeof args> & { onNavigate?: (page: Page, anchor?: string) => void }

export default function Contact(props: Props) {
  const { reservation, openFaq, onNavigate } = { ...args, ...props }
  const go = onNavigate ?? (() => {})

  return (
    <div className="min-h-full bg-night font-sans text-ivory">
      <Nav current="contact" onNavigate={go} />

      <main>
        {/* Visit */}
        <header className="px-6 pb-20 pt-40 sm:px-10 lg:pt-48">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <Eyebrow>Contact</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-8 font-serif text-[16vw] font-light leading-[0.88] tracking-[-0.02em] sm:text-[11vw] lg:text-[140px]">
                Come say <span className="italic text-gold">hello.</span>
              </h1>
            </Reveal>

            <div className="mt-16 grid gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.28em] text-gold">{BUSINESS.name}</p>
                <address className="mt-5 font-serif text-3xl font-light not-italic leading-snug sm:text-4xl">
                  {BUSINESS.address.line1},
                  <br />
                  {BUSINESS.address.line2},
                  <br />
                  {BUSINESS.address.city}
                </address>
                <div className="mt-8">
                  <Cta href={BUSINESS.directions} external>
                    <MapPin size={14} /> Get directions
                  </Cta>
                </div>
              </Reveal>

              <Reveal delay={0.05} className="lg:col-span-6 lg:col-start-7">
                <ul className="divide-y divide-line border-y border-line">
                  {BUSINESS.phones.map((p) => (
                    <ContactRow key={p.tel} href={`tel:${p.tel}`} icon={<Phone size={16} />} label="Call" value={p.label} />
                  ))}
                  <ContactRow
                    href={whatsappLink('Hello La Afffair, I have an enquiry.')}
                    external
                    icon={<MessageCircle size={16} />}
                    label="WhatsApp"
                    value={BUSINESS.phones[0].label}
                  />
                  <ContactRow href={`mailto:${BUSINESS.email}`} icon={<Mail size={16} />} label="Email" value={BUSINESS.email} />
                </ul>
              </Reveal>
            </div>
          </div>
        </header>

        {/* Map */}
        <section aria-label="Map" className="px-4 sm:px-10">
          <div className="relative mx-auto h-[380px] max-w-7xl overflow-hidden border border-line sm:h-[480px]">
            <iframe
              title="Map showing La Afffair Cafe & Lounge, Preet Vihar"
              src={BUSINESS.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full grayscale invert-[0.92] hue-rotate-180 contrast-[0.9]"
            />
            <a
              href={BUSINESS.directions}
              target="_blank"
              rel="noreferrer"
              className="absolute bottom-4 left-4 inline-flex items-center gap-2 bg-night/90 px-4 py-3 text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors duration-150 hover:text-gold"
            >
              Opposite Metro Pillar No. 101 <ArrowUpRight size={14} />
            </a>
          </div>
        </section>

        {/* Reserve */}
        <section id="reserve" aria-labelledby="reserve-title" className="scroll-mt-24 px-6 py-28 sm:px-10 lg:py-36">
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Eyebrow>Reserve a table</Eyebrow>
              <h2 id="reserve-title" className="mt-8 font-serif text-5xl font-light leading-[0.95] sm:text-6xl">
                Your table, <span className="italic text-gold">your evening.</span>
              </h2>
              <p className="mt-8 max-w-sm text-[15px] leading-[1.8] text-ivory/70">
                Tell us when and how many. Your enquiry goes straight to our team on WhatsApp, and they'll confirm your table.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ReservationForm initialState={reservation as ReservationState} />
            </div>
          </div>
        </section>

        {/* Write to us + FAQ */}
        <section className="border-t border-line bg-charcoal px-6 py-28 sm:px-10 lg:py-36">
          <div className="mx-auto grid max-w-7xl gap-20 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-4xl font-light leading-tight sm:text-5xl">
                Questions, <span className="italic text-gold">answered.</span>
              </h2>
              <Faq initialOpen={openFaq} />
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <h2 className="font-serif text-3xl font-light leading-tight">Write to us</h2>
              <p className="mt-3 text-sm leading-relaxed text-smoke">For anything else — feedback, events, or a question we haven't answered.</p>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <Footer onNavigate={go} />
    </div>
  )
}

export const args = {
  reservation: 'default',
  openFaq: 0,
}

export const argTypes = {
  reservation: { control: 'select', options: ['default', 'errors', 'sent'] },
  openFaq: { control: 'number' },
}

function ContactRow({ href, icon, label, value, external }: { href: string; icon: React.ReactNode; label: string; value: string; external?: boolean }) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        className="group flex items-center gap-5 py-5 transition-colors duration-150"
      >
        <span className="text-gold">{icon}</span>
        <span className="w-24 shrink-0 text-[11px] uppercase tracking-[0.24em] text-smoke">{label}</span>
        <span className="min-w-0 flex-1 truncate font-serif text-xl text-ivory transition-colors duration-150 group-hover:text-gold sm:text-2xl">{value}</span>
        <ArrowUpRight size={16} className="shrink-0 text-ivory/40 transition-[color,transform] duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
      </a>
    </li>
  )
}
