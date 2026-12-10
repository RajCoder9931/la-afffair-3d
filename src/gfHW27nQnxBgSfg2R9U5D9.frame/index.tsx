import React, { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

import { Nav } from '../shared/laafffair/Nav'
import { Footer } from '../shared/laafffair/Footer'
import { Cta } from '../shared/laafffair/Cta'
import { Eyebrow, MaskedImage, Reveal } from '../shared/laafffair/Reveal'
import { Stats } from '../shared/laafffair/Proof'
import { IMG, REAL } from '../shared/laafffair/images'
import type { Page } from '../shared/laafffair/business'

type Props = Partial<typeof args> & { onNavigate?: (page: Page, anchor?: string) => void }

export default function OurStory(props: Props) {
  const { unverifiedContent, onNavigate } = { ...args, ...props }
  const go = onNavigate ?? (() => {})
  const reduce = useReducedMotion()
  const bandRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: bandRef, offset: ['start end', 'end start'] })
  const bandY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <div className="min-h-full bg-night font-sans text-ivory">
      <Nav current="about" onNavigate={go} />

      <main>
        {/* Opening */}
        <header className="px-6 pb-20 pt-40 sm:px-10 lg:pb-28 lg:pt-52">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <Eyebrow>Our story</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-10 max-w-5xl font-serif text-[14vw] font-light leading-[0.9] tracking-[-0.02em] sm:text-[10vw] lg:text-[132px]">
                Food is more than a meal. <span className="italic text-gold">It's an experience.</span>
              </h1>
            </Reveal>
          </div>
        </header>

        {/* Lead image band */}
        <div ref={bandRef} className="relative h-[420px] overflow-hidden sm:h-[560px] lg:h-[720px]">
          <motion.img
            src={REAL.dining}
            alt="La Afffair's dining room under hanging greenery and globe lights"
            style={reduce ? undefined : { y: bandY }}
            className="absolute -inset-y-[12%] inset-x-0 h-[124%] w-full object-cover"
          />
        </div>

        {/* About */}
        <section className="px-6 py-28 sm:px-10 lg:py-40">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="font-serif text-3xl italic leading-snug text-gold">A vibrant dining destination in East Delhi.</p>
            </Reveal>
            <div className="space-y-7 text-[16px] leading-[1.9] text-ivory/75 lg:col-span-7 lg:col-start-6">
              <Reveal>
                <p className="first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-gold">
                  La Afffair Cafe &amp; Lounge is a vibrant dining destination in East Delhi where great food meets a welcoming atmosphere. Our
                  vision is simple — to create a place where people can relax, connect, and enjoy memorable dining experiences.
                </p>
              </Reveal>
              <Reveal delay={0.05}>
                <p>
                  From the moment you step in, you are welcomed with warm hospitality, stylish interiors, and an inviting ambience designed for
                  comfort and enjoyment. Our menu is thoughtfully curated to bring together rich flavours, quality ingredients, and creative
                  presentations that delight every palate.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  Whether you are joining us for a casual lunch, a cosy coffee break, or a lively evening with friends, every visit is crafted
                  to feel special. We take pride in offering a space where conversations flow, laughter fills the room, and every dish tells a
                  story of passion and taste.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Two principles, asymmetric */}
        <section className="border-t border-line px-6 py-28 sm:px-10 lg:py-36">
          <div className="mx-auto grid max-w-7xl gap-20 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <MaskedImage src={IMG.celebration} alt="A table spread of La Afffair dishes with a berry cooler" className="aspect-[4/5] w-full" />
              <Reveal className="mt-10">
                <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
                  We love <span className="italic text-gold">what we do.</span>
                </h2>
                <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-ivory/70">
                  Our passion for food and hospitality inspires everything we create. From preparing delicious dishes to serving guests with
                  warmth, we focus on making every visit enjoyable and memorable.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 lg:pt-48">
              <MaskedImage src={REAL.spread} alt="A spread of La Afffair dishes" className="aspect-[4/5] w-full lg:w-5/6" delay={0.05} />
              <Reveal className="mt-10">
                <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
                  Our <span className="italic text-gold">working process.</span>
                </h2>
                <p className="mt-6 max-w-md text-[15px] leading-[1.8] text-ivory/70">
                  From selecting fresh ingredients to carefully preparing each dish, our process is built around quality and consistency.
                  Every step is handled with care to deliver great taste and excellent service.
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {unverifiedContent !== 'hidden' && <Stats flagged={unverifiedContent === 'flagged'} />}

        {/* Close */}
        <section className="border-t border-line bg-burgundy px-6 py-24 sm:px-10 lg:py-32">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-3xl font-serif text-5xl font-light leading-[0.95] sm:text-6xl lg:text-7xl">
              Come and feel it <span className="italic">for yourself.</span>
            </h2>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Cta onClick={() => go('contact', 'reserve')}>Reserve your table</Cta>
              <Cta variant="line" onClick={() => go('menu')}>
                Explore our menu
              </Cta>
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
}

export const argTypes = {
  unverifiedContent: { control: 'radio', options: ['flagged', 'hidden'] },
}
