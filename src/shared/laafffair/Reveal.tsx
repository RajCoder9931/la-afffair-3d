import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.23, 1, 0.32, 1] as const

/** Fades and lifts its children into place once, when they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
  as = 'div',
}: {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'section' | 'li' | 'p' | 'h2' | 'figure'
}) {
  const reduce = useReducedMotion()
  const Tag = motion[as] as typeof motion.div
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.28, ease: EASE, delay }}
    >
      {children}
    </Tag>
  )
}

/** An image revealed by a mask that lifts away — used for editorial photographs. */
export function MaskedImage({
  src,
  alt,
  className,
  imgClassName,
  delay = 0,
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={`relative overflow-hidden ${className ?? ''}`}
      initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.3, ease: EASE, delay }}
    >
      <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${imgClassName ?? ''}`} />
    </motion.div>
  )
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.32em] text-gold">
      <span aria-hidden className="h-px w-8 bg-gold/60" />
      {children}
    </span>
  )
}
