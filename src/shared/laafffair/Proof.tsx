import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { STATS, TESTIMONIALS } from './business'
import { Eyebrow, Reveal } from './Reveal'

function PendingTag() {
  return (
    <span className="inline-flex items-center gap-2 border border-burgundy bg-burgundy/30 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory">
      Awaiting owner verification
    </span>
  )
}

export function Stats({ flagged }: { flagged?: boolean }) {
  const [lead, ...rest] = STATS
  return (
    <section aria-label="La Afffair in numbers" className="border-t border-line px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {flagged && (
          <div className="mb-10">
            <PendingTag />
          </div>
        )}
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <p className="font-serif text-[22vw] font-light leading-[0.85] text-ivory sm:text-[140px] lg:text-[180px]">
              <Counter to={lead.value} decimals={lead.decimals} />
              <span className="text-gold">{lead.suffix}</span>
            </p>
            <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-smoke">{lead.label}</p>
          </Reveal>
          <dl className="grid grid-cols-1 gap-10 border-t border-line pt-10 sm:grid-cols-3 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            {rest.map((s, i) => (
              <Reveal key={s.label} delay={0.05 * i}>
                <dt className="text-[11px] uppercase leading-relaxed tracking-[0.24em] text-smoke">{s.label}</dt>
                <dd className="mt-3 font-serif text-5xl text-ivory">
                  <Counter to={s.value} decimals={s.decimals} />
                  <span className="text-gold">{s.suffix}</span>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Counter({ to, decimals }: { to: number; decimals: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [v, setV] = useState(reduce ? to : 0)
  useEffect(() => {
    if (!inView || reduce) return
    const c = animate(0, to, { duration: 1, ease: [0.23, 1, 0.32, 1], onUpdate: setV })
    return () => c.stop()
  }, [inView, reduce, to])
  return <span ref={ref}>{v.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</span>
}

export function Testimonials({ flagged }: { flagged?: boolean }) {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  const t = TESTIMONIALS[i]
  const go = (d: number) => setI((n) => (n + d + TESTIMONIALS.length) % TESTIMONIALS.length)

  return (
    <section aria-labelledby="guests-title" className="border-t border-line bg-charcoal/50 px-6 py-24 sm:px-10 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>In our guests' words</Eyebrow>
          <h2 id="guests-title" className="sr-only">
            What our guests say
          </h2>
          {flagged && (
            <div className="mt-6">
              <PendingTag />
            </div>
          )}
          <div className="mt-10 flex items-center gap-4">
            <button type="button" onClick={() => go(-1)} aria-label="Previous review" className="flex h-12 w-12 items-center justify-center border border-line transition-colors duration-150 hover:border-gold hover:text-gold">
              <ArrowLeft size={16} />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next review" className="flex h-12 w-12 items-center justify-center border border-line transition-colors duration-150 hover:border-gold hover:text-gold">
              <ArrowRight size={16} />
            </button>
            <span className="ml-2 text-xs tabular-nums text-smoke">
              {i + 1} / {TESTIMONIALS.length}
            </span>
          </div>
        </div>
        <div className="min-h-[300px] lg:col-span-8" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={i}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            >
              <p className="font-serif text-2xl italic text-gold">“{t.title}”</p>
              <blockquote className="mt-6 font-serif text-3xl font-light leading-[1.3] text-ivory sm:text-4xl">{t.quote}</blockquote>
              <figcaption className="mt-8 text-[11px] uppercase tracking-[0.28em] text-smoke">
                {t.name} · {t.area}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
