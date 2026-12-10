import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

import { BUSINESS, NAV, type Page } from './business'
import { REAL } from './images'

export function Footer({ onNavigate }: { onNavigate?: (page: Page, anchor?: string) => void }) {
  const reduce = useReducedMotion()
  return (
    <footer className="relative overflow-hidden border-t border-line bg-night pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <img src={REAL.logo} alt="La Afffair" loading="lazy" className="h-20 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-smoke">{BUSINESS.description}</p>
          {BUSINESS.social.length > 0 && (
            <ul className="mt-6 flex gap-5">
              {BUSINESS.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="text-xs uppercase tracking-[0.2em] text-ivory/70 hover:text-gold">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold">Explore</p>
          <ul className="mt-5 space-y-3">
            {NAV.map((n) => (
              <li key={n.page}>
                <button type="button" onClick={() => onNavigate?.(n.page)} className="text-sm text-ivory/75 transition-colors duration-150 hover:text-gold">
                  {n.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-5">
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-gold">Find us</p>
          <address className="mt-5 text-sm not-italic leading-relaxed text-ivory/75">
            {BUSINESS.address.line1}
            <br />
            {BUSINESS.address.line2}
            <br />
            {BUSINESS.address.city}
          </address>
          <ul className="mt-5 space-y-2 text-sm">
            {BUSINESS.phones.map((p) => (
              <li key={p.tel}>
                <a href={`tel:${p.tel}`} className="text-ivory transition-colors duration-150 hover:text-gold">
                  {p.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${BUSINESS.email}`} className="text-ivory transition-colors duration-150 hover:text-gold">
                {BUSINESS.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div aria-hidden className="mt-20 select-none overflow-hidden px-4">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: '30%' }}
          whileInView={{ opacity: 1, y: '0%' }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className="text-center font-serif text-[22vw] leading-[0.8] tracking-[-0.02em] text-charcoal lg:text-[260px]"
        >
          La <span className="italic">Afffair</span>
        </motion.p>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-smoke sm:flex-row sm:justify-between sm:px-10">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>Preet Vihar, East Delhi</p>
        </div>
      </div>
    </footer>
  )
}
