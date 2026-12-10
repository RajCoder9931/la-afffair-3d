import React, { Suspense, lazy, useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

import { Cta } from '../../shared/laafffair/Cta'
import { REAL } from '../../shared/laafffair/images'

const HeroScene = lazy(() => import('../../shared/laafffair/HeroScene'))
const EASE = [0.23, 1, 0.32, 1] as const

export function Hero({ onMenu, onReserve }: { onMenu: () => void; onReserve: () => void }) {
  const reduce = useReducedMotion() ?? false

  // Pointer parallax: each layer moves by a different amount, which is what reads as depth.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const bgX = useTransform(sx, (v) => v * -14)
  const bgY = useTransform(sy, (v) => v * -10)
  const plateX = useTransform(sx, (v) => v * 28)
  const plateY = useTransform(sy, (v) => v * 20)
  const typeX = useTransform(sx, (v) => v * 6)

  // Scroll: the room eases closer as the copy steps back.
  const { scrollY } = useScroll()
  const bgScale = useTransform(scrollY, [0, 800], [1.08, 1.2])
  const copyY = useTransform(scrollY, [0, 600], [0, -80])
  const copyOpacity = useTransform(scrollY, [0, 500], [1, 0])

  useEffect(() => {
    if (reduce) return
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, mx, my])

  const words = ['More', 'than', 'a', 'cafe.']

  return (
    <section aria-labelledby="hero-title" className="relative isolate h-svh max-h-[1100px] min-h-[680px] overflow-hidden bg-night">
      {/* Room */}
      <motion.div aria-hidden className="absolute -inset-8 -z-30" style={reduce ? undefined : { x: bgX, y: bgY, scale: bgScale }}>
        <motion.img
          src={REAL.dining}
          alt=""
          fetchPriority="high"
          initial={reduce ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="h-full w-full object-cover object-[50%_45%]"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-20 bg-night/70" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-20 h-2/5 bg-night" style={{ maskImage: 'linear-gradient(to top, black, transparent)' }} />

      {/* Brand signature — a vast, quiet wordmark set deep in the room */}
      <motion.p
        aria-hidden
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.25 }}
        style={reduce ? undefined : { x: bgX }}
        className="pointer-events-none absolute inset-x-0 top-[14%] -z-10 select-none whitespace-nowrap text-center font-serif text-[30vw] font-light leading-none tracking-[-0.03em] text-ivory/[0.07] lg:text-[340px]"
      >
        La <span className="italic">Afffair</span>
      </motion.p>

      {/* Embers */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <Suspense fallback={null}>
          <HeroScene reduced={reduce} />
        </Suspense>
      </div>

      {/* Floating plate — the foreground layer */}
      <motion.figure
        aria-hidden
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: EASE, delay: 0.45 }}
        style={reduce ? undefined : { x: plateX, y: plateY }}
        className="absolute right-[5%] top-[20%] hidden w-[20%] max-w-[280px] xl:right-[6%] xl:w-[21%] xl:max-w-[300px] lg:block"
      >
        <div className="aspect-[3/4] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
          <img src={REAL.rolls} alt="" className="h-full w-full object-cover" />
        </div>
        <figcaption className="mt-3 text-[10px] uppercase tracking-[0.3em] text-ivory/50">Preet Vihar · East Delhi</figcaption>
      </motion.figure>

      {/* Copy */}
      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        className="relative mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-6 pb-24 sm:px-10 sm:pb-28"
      >
        <motion.p
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="font-sans text-[11px] font-medium uppercase tracking-[0.42em] text-gold"
        >
          La Afffair · Cafe &amp; Lounge
        </motion.p>

        <motion.h1 id="hero-title" style={reduce ? undefined : { x: typeX }} className="mt-6 max-w-full font-serif font-light leading-[0.9] tracking-[-0.02em] text-ivory lg:max-w-[60%] xl:max-w-[58%]">
          <span className="block text-[15vw] sm:text-[11vw] lg:text-[clamp(64px,7.4vw,124px)]">
            {words.map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.3, ease: EASE, delay: 0.15 + i * 0.06 }}
                >
                  {w}
                  {i < words.length - 1 && '\u00A0'}
                </motion.span>
              </span>
            ))}
          </span>
          <span className="block overflow-hidden pb-[0.08em] text-[15vw] sm:text-[11vw] lg:text-[clamp(64px,7.4vw,124px)]">
            <motion.span
              className="inline-block italic text-gold"
              initial={reduce ? false : { y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.3, ease: EASE, delay: 0.42 }}
            >
              It's an experience.
            </motion.span>
          </span>
        </motion.h1>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: EASE, delay: 0.6 }}
          className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <p className="max-w-md text-[15px] leading-[1.8] text-ivory/75">
            Discover a world where extraordinary flavours, beautiful ambience and unforgettable moments come together.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Cta onClick={onMenu}>
              Explore our menu <ArrowRight size={14} className="transition-transform duration-150 group-hover:translate-x-0.5" />
            </Cta>
            <Cta variant="line" onClick={onReserve}>
              Reserve your table
            </Cta>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <div aria-hidden className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="text-[9px] uppercase tracking-[0.4em] text-ivory/50">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-ivory/15">
          {!reduce && (
            <motion.span
              className="absolute inset-x-0 top-0 h-1/2 bg-gold"
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 1.8, ease: 'linear', repeat: Infinity }}
            />
          )}
        </span>
      </div>
    </section>
  )
}
