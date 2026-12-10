import React, { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

export type LightboxItem = { src: string; alt: string; caption?: string }

const EASE = [0.23, 1, 0.32, 1] as const

/** Full-screen viewer: arrow keys and swipes to move, Escape to close, focus kept inside. */
export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
  fit = 'contain',
}: {
  items: LightboxItem[]
  index: number | null
  onClose: () => void
  onIndex: (i: number) => void
  fit?: 'contain' | 'page'
}) {
  const reduce = useReducedMotion()
  const closeRef = useRef<HTMLButtonElement>(null)
  const open = index !== null && index >= 0 && index < items.length
  const item = open ? items[index!] : null

  const prev = () => open && onIndex((index! - 1 + items.length) % items.length)
  const next = () => open && onIndex((index! + 1) % items.length)

  useEffect(() => {
    if (!open) return
    const returnTo = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      returnTo?.focus?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, index])

  return (
    <AnimatePresence>
      {open && item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.caption ?? item.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="fixed inset-0 z-[100] flex flex-col bg-night/95 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-8">
            <p className="truncate pr-4 text-[11px] uppercase tracking-[0.24em] text-ivory/70">
              <span className="tabular-nums text-gold">
                {index! + 1} / {items.length}
              </span>
              {item.caption && <span className="ml-4">{item.caption}</span>}
            </p>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close viewer" className="flex h-11 w-11 shrink-0 items-center justify-center border border-line text-ivory transition-colors duration-150 hover:border-gold hover:text-gold">
              <X size={18} />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={item.src}
                src={item.src}
                alt={item.alt}
                drag={reduce ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) next()
                  else if (info.offset.x > 60) prev()
                }}
                initial={reduce ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE }}
                className={`max-h-full max-w-full cursor-grab touch-pan-y select-none object-contain active:cursor-grabbing ${fit === 'page' ? 'bg-ivory' : ''}`}
              />
            </AnimatePresence>

            <button type="button" onClick={prev} aria-label="Previous" className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-line bg-night/60 text-ivory transition-colors duration-150 hover:border-gold hover:text-gold sm:flex">
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={next} aria-label="Next" className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-line bg-night/60 text-ivory transition-colors duration-150 hover:border-gold hover:text-gold sm:flex">
              <ArrowRight size={18} />
            </button>
          </div>

          <div className="flex justify-center gap-3 pb-6 sm:hidden">
            <button type="button" onClick={prev} aria-label="Previous" className="flex h-12 w-12 items-center justify-center border border-line text-ivory">
              <ArrowLeft size={18} />
            </button>
            <button type="button" onClick={next} aria-label="Next" className="flex h-12 w-12 items-center justify-center border border-line text-ivory">
              <ArrowRight size={18} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
