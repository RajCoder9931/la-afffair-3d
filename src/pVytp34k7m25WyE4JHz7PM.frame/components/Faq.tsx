import React, { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'

import { BUSINESS } from '../../shared/laafffair/business'

/** Every answer here rests on what La Afffair publishes: its address, phone numbers and menu. */
const FAQS = [
  {
    q: 'Where is La Afffair?',
    a: `${BUSINESS.address.full}. Look for us opposite Metro Pillar No. 101 on Vikash Marg.`,
  },
  {
    q: 'What cuisines do you serve?',
    a: 'Our food menu covers soups and salads, appetizers, continental (pizza, pasta, sandwiches, garlic bread), a Chinese and Asian section with momos and noodles, sizzlers, Indian kababs and curries with breads and biryani, and desserts. You can browse every page on our Menu page.',
  },
  {
    q: 'Are there vegetarian options?',
    a: 'Yes — many dishes come in veg and non-veg versions, and each item on the menu is marked as one or the other.',
  },
  {
    q: 'How do I reserve a table?',
    a: `Send an enquiry with the form above — it goes to our team on WhatsApp — or call us on ${BUSINESS.phones[0].label} or ${BUSINESS.phones[1].label}. Your table is confirmed once the team replies.`,
  },
  {
    q: 'Can I celebrate a birthday or occasion with you?',
    a: 'Of course. Mention it in the special-request field when you reserve, or call us, and the team will talk you through what they can arrange for your date.',
  },
  {
    q: 'Do you take group bookings?',
    a: 'Yes — for a larger group, reserve ahead with the number of guests so the team can confirm seating for everyone.',
  },
  {
    q: 'Do you offer takeaway or delivery?',
    a: `Please call us on ${BUSINESS.phones[0].label} to check what's currently available.`,
  },
  {
    q: 'Are taxes and service charge included in menu prices?',
    a: 'Government taxes apply as applicable, and a 5% service charge is levied, as noted on our menu.',
  },
]

export function Faq({ initialOpen = 0 }: { initialOpen?: number }) {
  const [open, setOpen] = useState<number | null>(initialOpen >= 0 ? initialOpen : null)
  const reduce = useReducedMotion()
  return (
    <ul className="mt-10 border-t border-line">
      {FAQS.map((f, i) => {
        const isOpen = open === i
        return (
          <li key={f.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className={`font-serif text-xl leading-snug transition-colors duration-150 sm:text-2xl ${isOpen ? 'text-gold' : 'text-ivory hover:text-gold'}`}>{f.q}</span>
                <Plus size={18} className={`shrink-0 text-gold transition-transform duration-200 ease-[var(--ease-luxe)] ${isOpen ? 'rotate-45' : ''}`} />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-xl pb-7 text-[15px] leading-[1.8] text-ivory/70">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}
