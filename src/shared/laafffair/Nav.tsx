import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'

import { BUSINESS, NAV, type Page } from './business'
import { REAL } from './images'

const EASE = [0.23, 1, 0.32, 1] as const

export function Wordmark({ onClick, size = 'sm' }: { onClick?: () => void; size?: 'sm' | 'lg' }) {
  return (
    <button type="button" onClick={onClick} className="flex shrink-0 items-center" aria-label="La Afffair Cafe & Lounge — home">
      <img src={REAL.logo} alt="La Afffair" className={`w-auto ${size === 'lg' ? 'h-24' : 'h-11'}`} />
    </button>
  )
}

export function Nav({ current, onNavigate }: { current: Page; onNavigate?: (page: Page, anchor?: string) => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduce = useReducedMotion()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    firstLinkRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (page: Page, anchor?: string) => {
    setOpen(false)
    onNavigate?.(page, anchor)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-7xl items-center justify-between gap-6 border px-5 py-3 transition-[background-color,border-color,backdrop-filter] duration-300 ease-[var(--ease-luxe)] sm:px-7 ${
          scrolled || open
            ? 'border-line bg-night/70 backdrop-blur-xl'
            : 'border-transparent bg-transparent'
        }`}
      >
        <Wordmark onClick={() => go('home')} />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = item.page === current
            return (
              <li key={item.page} className="relative">
                <button
                  type="button"
                  onClick={() => go(item.page)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative px-4 py-2 font-sans text-[12px] font-medium uppercase tracking-[0.2em] transition-colors duration-150 ${
                    active ? 'text-ivory' : 'text-ivory/60 hover:text-ivory'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-4 -bottom-0.5 h-px bg-gold"
                      transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
                    />
                  )}
                </button>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => go('contact', 'reserve')}
            className="hidden whitespace-nowrap bg-gold px-5 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-night transition-colors duration-150 hover:bg-ivory sm:inline-flex"
          >
            Reserve a Table
          </button>
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-11 w-11 items-center justify-center border border-line text-ivory lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: EASE }}
            className="mx-auto mt-2 max-w-7xl border border-line bg-night/95 px-6 pb-8 pt-4 backdrop-blur-xl lg:hidden"
          >
            <ul>
              {NAV.map((item, i) => (
                <motion.li
                  key={item.page}
                  initial={reduce ? false : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, ease: EASE, delay: 0.04 * i }}
                  className="border-b border-line"
                >
                  <button
                    ref={i === 0 ? firstLinkRef : undefined}
                    type="button"
                    onClick={() => go(item.page)}
                    aria-current={item.page === current ? 'page' : undefined}
                    className="flex w-full items-baseline justify-between py-4 text-left"
                  >
                    <span className={`font-serif text-3xl ${item.page === current ? 'italic text-gold' : 'text-ivory'}`}>{item.label}</span>
                  </button>
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => go('contact', 'reserve')}
                className="bg-gold px-5 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-night"
              >
                Reserve a Table
              </button>
              <a
                href={`tel:${BUSINESS.phones[0].tel}`}
                className="flex items-center justify-center gap-2 border border-line px-5 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-ivory"
              >
                <Phone size={14} /> {BUSINESS.phones[0].label}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
