import React, { useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Maximize2, MessageCircle, Search, X } from 'lucide-react'

import { Nav } from '../shared/laafffair/Nav'
import { Footer } from '../shared/laafffair/Footer'
import { Cta } from '../shared/laafffair/Cta'
import { Eyebrow, Reveal } from '../shared/laafffair/Reveal'
import { Lightbox } from '../shared/laafffair/Lightbox'
import { MENU_GROUPS, MENU_NOTE, MENU_PAGES, pageSrc, type MenuGroup } from '../shared/laafffair/menu'
import { whatsappLink, type Page } from '../shared/laafffair/business'

type Props = Partial<typeof args> & { onNavigate?: (page: Page, anchor?: string) => void }

export default function Menu(props: Props) {
  const p = { ...args, ...props }
  const go = p.onNavigate ?? (() => {})
  const reduce = useReducedMotion()
  const [query, setQuery] = useState(p.query)
  const [group, setGroup] = useState<MenuGroup | 'All'>(p.group as MenuGroup | 'All')
  const [viewer, setViewer] = useState<number | null>(p.openPage > 0 ? p.openPage - 1 : null)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MENU_PAGES.filter((pg) => pg.group !== null)
      .filter((pg) => group === 'All' || pg.group === group)
      .map((pg) => ({ pg, hit: q ? pg.keywords.find((k) => k.includes(q)) ?? (pg.title.toLowerCase().includes(q) ? '' : null) : '' }))
      .filter((r) => r.hit !== null)
  }, [query, group])

  const viewerItems = MENU_PAGES.map((pg) => ({ src: pageSrc(pg.n, 'full'), alt: `La Afffair menu, page ${pg.n}: ${pg.title}`, caption: pg.title }))

  return (
    <div className="min-h-full bg-night font-sans text-ivory">
      <Nav current="menu" onNavigate={go} />

      <main>
        <header className="px-6 pb-16 pt-40 sm:px-10 lg:pt-48">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <Eyebrow>Our menu</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-8 font-serif text-[16vw] font-light leading-[0.88] tracking-[-0.02em] sm:text-[11vw] lg:text-[140px]">
                  Six journeys, <span className="italic text-gold">one table.</span>
                </h1>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="lg:col-span-4">
              <p className="text-[15px] leading-[1.8] text-ivory/70">
                Soups to sizzlers, momos to kababs — our full food menu, page by page, exactly as it's served. Tap any page to read it full
                screen.
              </p>
              <button
                type="button"
                onClick={() => setViewer(0)}
                className="group mt-6 inline-flex items-center gap-3 border-b border-gold/50 pb-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold transition-colors duration-150 hover:border-gold"
              >
                <Maximize2 size={13} /> Read from the cover
              </button>
            </Reveal>
          </div>
        </header>

        {/* Toolbar */}
        <div className="sticky top-[84px] z-30 border-y border-line bg-night/90 backdrop-blur-xl sm:top-[96px]">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-3 sm:px-10 lg:flex-row lg:items-center lg:gap-8">
            <label className="relative flex min-w-0 items-center lg:w-80 lg:shrink-0">
              <span className="sr-only">Search the menu</span>
              <Search size={15} className="pointer-events-none absolute left-0 text-smoke" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search a dish — momos, biryani, pizza…"
                className="w-full border-0 bg-transparent py-2.5 pl-7 pr-8 text-sm text-ivory placeholder:text-ivory/35 focus:outline-none"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute right-0 p-1 text-smoke hover:text-ivory">
                  <X size={14} />
                </button>
              )}
            </label>
            <div role="tablist" aria-label="Menu sections" className="-mx-6 flex gap-1 overflow-x-auto px-6 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
              {(['All', ...MENU_GROUPS] as const).map((g) => {
                const active = g === group
                return (
                  <button
                    key={g}
                    role="tab"
                    aria-selected={active}
                    type="button"
                    onClick={() => setGroup(g)}
                    className={`relative isolate shrink-0 whitespace-nowrap px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors duration-150 ${
                      active ? 'text-night' : 'text-ivory/65 hover:text-ivory'
                    }`}
                  >
                    {active && (
                      <motion.span layoutId="menu-group" className="absolute inset-0 -z-10 bg-gold" transition={{ duration: reduce ? 0 : 0.22, ease: [0.23, 1, 0.32, 1] }} />
                    )}
                    <span className="relative">{g}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Pages */}
        <section aria-label="Menu pages" className="px-6 py-14 sm:px-10 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <p className="mb-8 text-xs text-smoke" aria-live="polite">
              {results.length} {results.length === 1 ? 'page' : 'pages'}
              {query && <> matching “{query}”</>}
              {group !== 'All' && <> in {group}</>}
            </p>

            {results.length > 0 ? (
              <ul className="grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
                {results.map(({ pg, hit }, i) => (
                  <motion.li
                    key={pg.n}
                    layout={!reduce}
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1], delay: Math.min(i, 8) * 0.04 }}
                  >
                    <button type="button" onClick={() => setViewer(pg.n - 1)} className="group block w-full text-left" aria-label={`Open page ${pg.n}: ${pg.title}`}>
                      <span className="relative block aspect-[573/800] overflow-hidden bg-charcoal">
                        <img
                          src={pageSrc(pg.n)}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-luxe)] group-hover:scale-[1.03]"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-night/0 transition-colors duration-200 group-hover:bg-night/40">
                          <Maximize2 size={20} className="text-ivory opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                        </span>
                      </span>
                      <span className="mt-4 flex items-baseline gap-3">
                        <span className="font-serif text-sm italic tabular-nums text-gold">{String(pg.n).padStart(2, '0')}</span>
                        <span className="font-serif text-xl leading-snug text-ivory">{pg.title}</span>
                      </span>
                      {hit && <span className="mt-1 block pl-8 text-xs capitalize text-smoke">Includes {hit}</span>}
                    </button>
                  </motion.li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-start gap-6 border-t border-line py-16">
                <p className="font-serif text-4xl leading-tight">
                  Nothing called “{query}” <span className="italic text-gold">on these pages.</span>
                </p>
                <p className="max-w-md text-sm leading-relaxed text-smoke">
                  Try another dish or clear the filter — or ask us directly; the kitchen is happy to help.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Cta
                    variant="line"
                    onClick={() => {
                      setQuery('')
                      setGroup('All')
                    }}
                  >
                    Show the whole menu
                  </Cta>
                  <Cta href={whatsappLink(`Hello La Afffair, do you serve ${query}?`)} external>
                    <MessageCircle size={14} /> Ask on WhatsApp
                  </Cta>
                </div>
              </div>
            )}

            <p className="mt-16 border-t border-line pt-6 text-xs uppercase tracking-[0.18em] text-smoke">{MENU_NOTE}</p>
          </div>
        </section>

        <section className="border-t border-line bg-charcoal px-6 py-20 sm:px-10">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="font-serif text-4xl font-light leading-tight sm:text-5xl">
              Found your favourite? <span className="italic text-gold">Save a table for it.</span>
            </h2>
            <Cta onClick={() => go('contact', 'reserve')}>Reserve your table</Cta>
          </div>
        </section>
      </main>

      <Footer onNavigate={go} />
      <Lightbox items={viewerItems} index={viewer} onClose={() => setViewer(null)} onIndex={setViewer} fit="page" />
    </div>
  )
}

export const args = {
  query: '',
  group: 'All',
  openPage: 0,
}

export const argTypes = {
  query: { control: 'text' },
  group: { control: 'select', options: ['All', 'Starters', 'Continental', 'Asian', 'Sizzlers', 'Indian', 'Dessert'] },
  openPage: { control: 'number' },
}
