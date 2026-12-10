import React, { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { Eyebrow, Reveal } from '../../shared/laafffair/Reveal'
import { IMG, REAL } from '../../shared/laafffair/images'

/**
 * Six chapters of an evening at La Afffair, told sideways. A native scroll-snap
 * track: swipeable on phones, arrow-key scrollable when focused, and steerable
 * with the buttons — each chapter with its own light and colour.
 */
export function Signature() {
  const track = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  const onScroll = () => {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    setProgress(max > 0 ? el.scrollLeft / max : 0)
  }
  const step = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const panel = el.querySelector<HTMLElement>('[data-panel]')
    el.scrollBy({ left: dir * ((panel?.offsetWidth ?? el.clientWidth) + 24), behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="signature-title" className="border-t border-line py-28 lg:py-36">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 sm:px-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <Reveal>
            <Eyebrow>The signature experience</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="signature-title" className="mt-8 max-w-3xl font-serif text-5xl font-light leading-[0.95] sm:text-6xl lg:text-7xl">
              Taste. Ambience. <span className="italic text-gold">Craftsmanship.</span>
            </h2>
          </Reveal>
        </div>
        <div className="flex items-center gap-6">
          <div className="h-px w-32 bg-ivory/15" aria-hidden>
            <div className="h-px origin-left bg-gold" style={{ transform: `scaleX(${Math.max(progress, 0.08)})` }} />
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => step(-1)} aria-label="Previous chapter" className="flex h-12 w-12 items-center justify-center border border-line text-ivory transition-colors duration-150 hover:border-gold hover:text-gold">
              <ArrowLeft size={16} />
            </button>
            <button type="button" onClick={() => step(1)} aria-label="Next chapter" className="flex h-12 w-12 items-center justify-center border border-line text-ivory transition-colors duration-150 hover:border-gold hover:text-gold">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={track}
        onScroll={onScroll}
        tabIndex={0}
        role="region"
        aria-label="Signature experience chapters"
        className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:none] focus-visible:outline-none sm:px-10 lg:px-[max(2.5rem,calc((100%-80rem)/2+2.5rem))] [&::-webkit-scrollbar]:hidden"
      >
        {/* 1 — Multi-cuisine dining */}
        <article data-panel className="grid w-[86%] shrink-0 snap-start overflow-hidden bg-charcoal sm:w-[72%] md:grid-cols-2 lg:w-[62%]">
          <img src={REAL.spread} alt="A spread of La Afffair dishes across cuisines" loading="lazy" className="aspect-[4/3] h-full w-full object-cover md:aspect-auto md:min-h-[520px]" />
          <div className="flex flex-col justify-between gap-10 p-8 sm:p-10">
            <span className="font-serif text-lg italic text-gold">i.</span>
            <div>
              <h3 className="font-serif text-4xl leading-tight sm:text-5xl">Multi-cuisine dining</h3>
              <p className="mt-5 text-sm leading-[1.8] text-ivory/70">
                A menu thoughtfully curated to bring together rich flavours, quality ingredients and creative presentation — flavours from
                around the world, carefully crafted to satisfy every palate.
              </p>
            </div>
          </div>
        </article>

        {/* 2 — Ambience */}
        <article data-panel className="relative w-[86%] shrink-0 snap-start overflow-hidden sm:w-[72%] lg:w-[62%]">
          <img src={REAL.dining} alt="The dining room under hanging greenery and globe lights" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-night/55" />
          <div className="relative flex min-h-[460px] h-full flex-col justify-between p-8 sm:p-12 md:min-h-[520px]">
            <span className="font-serif text-lg italic text-gold">ii.</span>
            <div className="max-w-md">
              <h3 className="font-serif text-4xl leading-tight sm:text-5xl">The ambience</h3>
              <p className="mt-5 text-sm leading-[1.8] text-ivory/80">
                Stylish interiors, eclectic décor and warm light — a space where conversations flow and laughter fills the room.
              </p>
            </div>
          </div>
        </article>

        {/* 3 — Craftsmanship: the ivory chapter */}
        <article data-panel className="flex w-[86%] shrink-0 snap-start flex-col justify-between gap-12 bg-ivory p-8 text-night sm:w-[72%] sm:p-12 lg:w-[50%]">
          <span className="font-serif text-lg italic text-burgundy">iii.</span>
          <div>
            <h3 className="font-serif text-5xl leading-[0.95] sm:text-6xl">
              Food <span className="italic">craftsmanship</span>
            </h3>
            <p className="mt-8 max-w-md text-sm leading-[1.8] text-night/75">
              From selecting fresh ingredients to carefully preparing each dish, our process is built around quality and consistency. Every
              step is handled with care to deliver great taste and excellent service.
            </p>
          </div>
        </article>

        {/* 4 — Beverages: the burgundy chapter */}
        <article data-panel className="grid w-[86%] shrink-0 snap-start overflow-hidden bg-burgundy sm:w-[72%] md:grid-cols-[1fr_1.1fr] lg:w-[62%]">
          <div className="order-2 flex flex-col justify-between gap-10 p-8 sm:p-10 md:order-1">
            <span className="font-serif text-lg italic text-ivory/70">iv.</span>
            <div>
              <h3 className="font-serif text-4xl leading-tight sm:text-5xl">Delectable concoctions</h3>
              <p className="mt-5 text-sm leading-[1.8] text-ivory/85">
                Refreshing, chilled mocktails and handcrafted drinks — artfully mixed and served to perfection.
              </p>
            </div>
          </div>
          <img src={IMG.beverage} alt="The bar wall, backlit in warm gold" loading="lazy" className="order-1 aspect-[4/3] h-full w-full object-cover md:order-2 md:aspect-auto md:min-h-[520px]" />
        </article>

        {/* 5 — Social gatherings */}
        <article data-panel className="relative w-[86%] shrink-0 snap-start overflow-hidden sm:w-[72%] lg:w-[62%]">
          <img src={IMG.gathering} alt="The dining room under hanging greenery and globe lights" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-night/50" />
          <div className="relative flex min-h-[460px] h-full flex-col justify-between p-8 sm:p-12 md:min-h-[520px]">
            <span className="font-serif text-lg italic text-gold">v.</span>
            <div className="max-w-md">
              <h3 className="font-serif text-4xl leading-tight sm:text-5xl">Social gatherings</h3>
              <p className="mt-5 text-sm leading-[1.8] text-ivory/85">
                A place to relax, connect and share a table — one of East Delhi's favourite spots for food lovers and get-togethers.
              </p>
            </div>
          </div>
        </article>

        {/* 6 — Celebrations */}
        <article data-panel className="grid w-[86%] shrink-0 snap-start overflow-hidden border border-gold/30 bg-night sm:w-[72%] md:grid-cols-2 lg:w-[62%]">
          <img src={IMG.celebration} alt="A table spread of La Afffair dishes with a berry cooler" loading="lazy" className="aspect-[4/3] h-full w-full object-cover md:aspect-auto md:min-h-[520px]" />
          <div className="flex flex-col justify-between gap-10 p-8 sm:p-10">
            <span className="font-serif text-lg italic text-gold">vi.</span>
            <div>
              <h3 className="font-serif text-4xl leading-tight sm:text-5xl">Celebrations</h3>
              <p className="mt-5 text-sm leading-[1.8] text-ivory/70">
                Birthdays, anniversaries and evenings worth marking — memorable moments, every single time.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
