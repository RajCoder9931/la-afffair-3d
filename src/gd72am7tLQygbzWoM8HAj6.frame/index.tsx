import React, { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Maximize2 } from 'lucide-react'

import { Nav } from '../shared/laafffair/Nav'
import { Footer } from '../shared/laafffair/Footer'
import { Cta } from '../shared/laafffair/Cta'
import { Eyebrow, Reveal } from '../shared/laafffair/Reveal'
import { Lightbox } from '../shared/laafffair/Lightbox'
import { GALLERY, type GalleryImage } from '../shared/laafffair/images'
import type { Page } from '../shared/laafffair/business'

type Props = Partial<typeof args> & { onNavigate?: (page: Page, anchor?: string) => void }

const TAGS = ['All', 'Space', 'Plates', 'Moments'] as const

export default function Gallery(props: Props) {
  const { photos, openImage, onNavigate } = { ...args, ...props }
  const go = onNavigate ?? (() => {})
  const reduce = useReducedMotion()
  const [tag, setTag] = useState<(typeof TAGS)[number]>('All')
  const [viewer, setViewer] = useState<number | null>(openImage > 0 ? openImage - 1 : null)

  const shown = useMemo(
    () => GALLERY.filter((g) => (photos === 'original' ? g.original : true)).filter((g) => tag === 'All' || g.tag === tag),
    [photos, tag]
  )
  const tags = TAGS.filter((t) => t === 'All' || GALLERY.some((g) => g.tag === t && (photos === 'all' || g.original)))

  return (
    <div className="min-h-full bg-night font-sans text-ivory">
      <Nav current="gallery" onNavigate={go} />

      <main>
        <header className="px-6 pb-14 pt-40 sm:px-10 lg:pt-48">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal>
                <Eyebrow>Gallery</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-8 font-serif text-[16vw] font-light leading-[0.88] tracking-[-0.02em] sm:text-[11vw] lg:text-[140px]">
                  Our space <span className="italic text-gold">&amp; vibes.</span>
                </h1>
              </Reveal>
            </div>
            <div role="tablist" aria-label="Filter photographs" className="flex flex-wrap gap-x-6 gap-y-2">
              {tags.map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={t === tag}
                  type="button"
                  onClick={() => setTag(t)}
                  className={`relative py-2 text-[11px] font-medium uppercase tracking-[0.24em] transition-colors duration-150 ${t === tag ? 'text-ivory' : 'text-ivory/50 hover:text-ivory'}`}
                >
                  {t}
                  {t === tag && (
                    <motion.span layoutId="gallery-tag" className="absolute inset-x-0 bottom-0 h-px bg-gold" transition={{ duration: reduce ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }} />
                  )}
                </button>
              ))}
            </div>
          </div>
        </header>

        <section aria-label="Photographs" className="px-4 pb-28 sm:px-10">
          <ul className="mx-auto max-w-7xl columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-6">
            {shown.map((img, i) => (
              <Tile key={img.src} img={img} index={i} onOpen={() => setViewer(i)} />
            ))}
          </ul>
        </section>

        <section className="border-t border-line bg-burgundy px-6 py-20 sm:px-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="font-serif text-4xl font-light leading-tight sm:text-5xl">
              Better in person. <span className="italic">See you soon.</span>
            </h2>
            <Cta onClick={() => go('contact', 'reserve')}>Reserve your table</Cta>
          </div>
        </section>
      </main>

      <Footer onNavigate={go} />
      <Lightbox items={shown.map((g) => ({ src: g.full, alt: g.alt, caption: g.alt }))} index={viewer} onClose={() => setViewer(null)} onIndex={setViewer} />
    </div>
  )
}

export const args = {
  photos: 'all',
  openImage: 0,
}

export const argTypes = {
  photos: { control: 'radio', options: ['all', 'original'] },
  openImage: { control: 'number' },
}

function Tile({ img, index, onOpen }: { img: GalleryImage; index: number; onOpen: () => void }) {
  const reduce = useReducedMotion()
  const aspect = img.shape === 'tall' ? 'aspect-[3/4]' : img.shape === 'wide' ? 'aspect-[3/2]' : 'aspect-square'
  return (
    <motion.li
      className="mb-4 break-inside-avoid lg:mb-6"
      initial={reduce ? false : { opacity: 0, clipPath: 'inset(12% 0% 0% 0%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1], delay: (index % 3) * 0.05 }}
    >
      <button type="button" onClick={onOpen} className={`group relative block w-full overflow-hidden ${aspect}`} aria-label={`View full screen: ${img.alt}`}>
        <img
          src={img.src}
          alt={img.alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-luxe)] group-hover:scale-[1.04]"
        />
        <span className="absolute inset-0 bg-night/0 transition-colors duration-200 group-hover:bg-night/45" />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="text-left text-sm leading-snug text-ivory">{img.alt}</span>
          <Maximize2 size={16} className="shrink-0 text-gold" />
        </span>
        {!img.original && (
          <span className="absolute left-3 top-3 bg-night/80 px-2 py-1 text-[9px] uppercase tracking-[0.2em] text-ivory/80">Stand-in</span>
        )}
      </button>
    </motion.li>
  )
}
