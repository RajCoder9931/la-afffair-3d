import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

import { REAL } from '../../shared/laafffair/images'

const SCENES = [
  { src: REAL.dining, alt: 'The dining room under hanging greenery and globe lights', caption: 'The dining room' },
  { src: REAL.corridor, alt: 'The corridor lit with string lights and lanterns', caption: 'The festive walk-in' },
  { src: REAL.entrance, alt: 'The La Afffair entrance at dusk', caption: 'Vikash Marg, at dusk' },
]

export function Ambience() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  useEffect(() => {
    if (reduce) return
    const id = window.setInterval(() => setI((n) => (n + 1) % SCENES.length), 5200)
    return () => window.clearInterval(id)
  }, [reduce])

  return (
    <section ref={ref} aria-labelledby="ambience-title" className="relative isolate min-h-[640px] overflow-hidden lg:min-h-[860px]">
      <motion.div className="absolute -inset-y-[10%] inset-x-0 -z-20" style={reduce ? undefined : { y }}>
        <AnimatePresence initial={false}>
          <motion.img
            key={SCENES[i].src}
            src={SCENES[i].src}
            alt={SCENES[i].alt}
            loading="lazy"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </AnimatePresence>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-night/65" />

      <div className="mx-auto flex min-h-[640px] max-w-7xl flex-col justify-between px-6 py-20 sm:px-10 lg:min-h-[860px] lg:py-28">
        <p className="text-[11px] uppercase tracking-[0.42em] text-gold">The ambience</p>
        <div>
          <h2 id="ambience-title" className="font-serif text-[13vw] font-light leading-[0.88] tracking-[-0.02em] sm:text-[9vw] lg:text-[128px]">
            Not just a place.
            <br />
            <span className="italic text-gold">A feeling.</span>
          </h2>
          <div className="mt-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-[15px] leading-[1.8] text-ivory/80">
              Stylish interiors, warm light and an inviting ambience designed for comfort — with an eclectic décor that's all about surreal
              vibes.
            </p>
            <div className="flex items-center gap-5" role="group" aria-label="Choose a scene">
              {SCENES.map((s, n) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => setI(n)}
                  aria-label={s.caption}
                  aria-pressed={n === i}
                  className="group flex flex-col items-start gap-2 py-2"
                >
                  <span className={`h-px w-14 transition-colors duration-200 ${n === i ? 'bg-gold' : 'bg-ivory/30 group-hover:bg-ivory/60'}`} />
                  <span className={`hidden text-[10px] uppercase tracking-[0.2em] lg:block ${n === i ? 'text-ivory' : 'text-ivory/50'}`}>{s.caption}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
