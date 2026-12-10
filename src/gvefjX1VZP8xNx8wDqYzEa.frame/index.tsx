import React from 'react'
import { ArrowUpRight } from 'lucide-react'

import { Nav } from '../shared/laafffair/Nav'
import { Footer } from '../shared/laafffair/Footer'
import { Cta } from '../shared/laafffair/Cta'
import { Eyebrow, MaskedImage, Reveal } from '../shared/laafffair/Reveal'
import { ReservationForm, type ReservationState } from '../shared/laafffair/ReservationForm'
import { IMG, REAL } from '../shared/laafffair/images'
import type { Page } from '../shared/laafffair/business'
import { Stats, Testimonials } from '../shared/laafffair/Proof'

import { Hero } from './components/Hero'
import { Signature } from './components/Signature'
import { Ambience } from './components/Ambience'

type Props = Partial<typeof args> & {
  onNavigate?: (page: Page, anchor?: string) => void
}

export default function Home(props: Props) {
  const { unverifiedContent, reservation, onNavigate } = { ...args, ...props }
  const go = onNavigate ?? (() => {})

  return (
    <div className="min-h-full bg-night font-sans text-ivory">
      <Nav current="home" onNavigate={go} />

      <main>
        <Hero onMenu={() => go('menu')} onReserve={() => go('contact', 'reserve')} />

        {/* Brand story */}
        <section aria-labelledby="story-title" className="relative px-6 py-28 sm:px-10 lg:py-40">
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5 lg:pt-24">
              <Reveal>
                <Eyebrow>Our story</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 id="story-title" className="mt-8 font-serif text-5xl font-light leading-[0.95] tracking-[-0.01em] sm:text-6xl lg:text-7xl">
                  Where every moment <span className="italic text-gold">becomes a memory.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-10 max-w-md text-[15px] leading-[1.8] text-ivory/70">
                  At La Afffair we don't just serve food — we create memories. From the moment you step in, you're welcomed with warm
                  hospitality, stylish interiors and an ambience made for lingering. Whether it's a casual lunch, a cosy coffee break or a
                  lively evening with friends, every visit is crafted to feel special.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <button
                  type="button"
                  onClick={() => go('about')}
                  className="group mt-10 inline-flex items-center gap-3 border-b border-gold/50 pb-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-gold transition-colors duration-150 hover:border-gold"
                >
                  Read our story <ArrowUpRight size={14} className="transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
              </Reveal>
            </div>
            <div className="relative lg:col-span-7">
              <MaskedImage src={REAL.corridor} alt="La Afffair's walk-in, lit with string lights and lanterns" className="aspect-[4/5] w-full sm:ml-auto sm:w-4/5" />
              <MaskedImage
                src={REAL.rolls}
                alt="A plated starter with a papad cone"
                delay={0.1}
                className="mt-6 aspect-[4/5] w-3/5 border-8 border-night sm:absolute sm:-bottom-16 sm:left-0 sm:mt-0 sm:w-2/5"
              />
              <p className="mt-6 max-w-[14rem] text-xs leading-relaxed text-smoke sm:absolute sm:-bottom-16 sm:left-[44%] sm:mt-0">
                Warm light, generous plates and a room that's easy to lose an evening in.
              </p>
            </div>
          </div>
        </section>

        {/* Food experience */}
        <section aria-labelledby="food-title" className="border-t border-line px-6 py-28 sm:px-10 lg:py-36">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Reveal>
                  <Eyebrow>The food experience</Eyebrow>
                </Reveal>
                <Reveal delay={0.05}>
                  <h2 id="food-title" className="mt-8 max-w-3xl font-serif text-5xl font-light leading-[0.95] sm:text-6xl lg:text-7xl">
                    Flavours from <span className="italic text-gold">around the world.</span>
                  </h2>
                </Reveal>
              </div>
              <Reveal delay={0.1}>
                <Cta variant="line" onClick={() => go('menu')}>
                  Discover the full menu <ArrowUpRight size={14} />
                </Cta>
              </Reveal>
            </div>

            <div className="mt-16 grid gap-6 lg:grid-cols-12">
              <FoodPanel
                className="lg:col-span-7 lg:row-span-2"
                aspect="aspect-[4/5] lg:aspect-auto lg:h-full"
                src={REAL.spread}
                alt="A table spread of La Afffair dishes"
                label="Multi Cuisine"
                line="Take one mouthful and be treated to a delicious taste explosion."
                onClick={() => go('menu')}
              />
              <FoodPanel
                className="lg:col-span-5"
                aspect="aspect-[5/4]"
                src={IMG.beverage}
                alt="A handcrafted drink with mint on the bar counter"
                label="Delectable Concoctions"
                line="Delicious, chilled drinks — artfully mixed and served to perfection."
                onClick={() => go('menu')}
              />
              <FoodPanel
                className="lg:col-span-5"
                aspect="aspect-[5/4]"
                src={REAL.rolls}
                alt="A plated starter from the La Afffair kitchen"
                label="Indian · Asian · Continental"
                line="From soups and sizzlers to kababs, momos and dessert — one menu, many journeys."
                onClick={() => go('menu')}
              />
            </div>
          </div>
        </section>

        <Signature />

        <Ambience />

        {unverifiedContent !== 'hidden' && <Stats flagged={unverifiedContent === 'flagged'} />}
        {unverifiedContent !== 'hidden' && <Testimonials flagged={unverifiedContent === 'flagged'} />}

        {/* Reservation */}
        <section id="reserve" aria-labelledby="reserve-title" className="relative border-t border-line bg-charcoal px-6 py-28 sm:px-10 lg:py-36">
          <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal>
                <Eyebrow>Reservations</Eyebrow>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 id="reserve-title" className="mt-8 font-serif text-5xl font-light leading-[0.95] sm:text-6xl">
                  Your table, <span className="italic text-gold">your evening.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-8 max-w-sm text-[15px] leading-[1.8] text-ivory/70">
                  Planning a dinner, a get-together or a celebration? Tell us when, and our team will confirm your table.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <ReservationForm initialState={reservation as ReservationState} />
            </div>
          </div>
        </section>
      </main>

      <Footer onNavigate={go} />
    </div>
  )
}

export const args = {
  unverifiedContent: 'flagged',
  reservation: 'default',
}

export const argTypes = {
  unverifiedContent: { control: 'radio', options: ['flagged', 'hidden'] },
  reservation: { control: 'select', options: ['default', 'errors', 'sent'] },
}

function FoodPanel({
  src,
  alt,
  label,
  line,
  className = '',
  aspect,
  onClick,
}: {
  src: string
  alt: string
  label: string
  line: string
  className?: string
  aspect: string
  onClick: () => void
}) {
  return (
    <Reveal className={className}>
      <button type="button" onClick={onClick} className={`group relative block w-full overflow-hidden text-left ${aspect}`} aria-label={`${label} — view the menu`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-[var(--ease-luxe)] group-hover:scale-[1.04]"
        />
        <span aria-hidden className="absolute inset-0 bg-night/35 transition-colors duration-300 group-hover:bg-night/20" />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-night/60" style={{ maskImage: 'linear-gradient(to top, black, transparent)' }} />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 sm:p-8">
          <span>
            <span className="block font-serif text-3xl text-ivory sm:text-4xl">{label}</span>
            <span className="mt-2 block max-w-xs text-sm leading-relaxed text-ivory/75">{line}</span>
          </span>
          <ArrowUpRight size={20} className="shrink-0 text-gold transition-transform duration-150 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </span>
      </button>
    </Reveal>
  )
}
