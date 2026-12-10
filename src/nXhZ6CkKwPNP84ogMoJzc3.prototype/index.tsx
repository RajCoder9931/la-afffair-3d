import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

import Home from '../gvefjX1VZP8xNx8wDqYzEa.frame'
import OurStory from '../gfHW27nQnxBgSfg2R9U5D9.frame'
import Menu from '../kQvjZ2PDuU5HxuuRaLKUFj.frame'
import Gallery from '../gd72am7tLQygbzWoM8HAj6.frame'
import Contact from '../pVytp34k7m25WyE4JHz7PM.frame'

import type { Page } from '../shared/laafffair/business'

const PAGES: Page[] = ['home', 'about', 'menu', 'gallery', 'contact']

const TITLES: Record<Page, string> = {
  home: "La Afffair Cafe & Lounge — More than a cafe, it's an experience",
  about: 'Our Story — La Afffair Cafe & Lounge',
  menu: 'Menu — La Afffair Cafe & Lounge',
  gallery: 'Gallery — La Afffair Cafe & Lounge',
  contact: 'Contact & Reservations — La Afffair Cafe & Lounge',
}

/** Deep links live in the hash, so they resolve on static hosting with no server rewrites. */
const ALIASES: Record<string, Page> = { 'our-story': 'about', story: 'about', about: 'about', home: 'home', menu: 'menu', gallery: 'gallery', contact: 'contact' }

function pageFromHash(): Page {
  const raw = window.location.hash.replace(/^#\/?/, '').split(/[?&]/)[0]
  return ALIASES[raw] ?? 'home'
}

const FRAME_TO_PAGE: Record<string, Page> = {
  gvefjX1VZP8xNx8wDqYzEa: 'home',
  gfHW27nQnxBgSfg2R9U5D9: 'about',
  kQvjZ2PDuU5HxuuRaLKUFj: 'menu',
  gd72am7tLQygbzWoM8HAj6: 'gallery',
  pVytp34k7m25WyE4JHz7PM: 'contact',
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const args = {
  unverifiedContent: 'hidden',
}

export const argTypes = {
  unverifiedContent: { control: 'radio', options: ['flagged', 'hidden'] },
}

type Props = Partial<typeof args> & { start?: string }

export default function Prototype(props: Props) {
  const { unverifiedContent, start } = { ...args, ...props }
  const reduce = useReducedMotion()
  const [page, setPage] = useState<Page>(() => (start && FRAME_TO_PAGE[start]) || pageFromHash())
  const [anchor, setAnchor] = useState<string | undefined>()

  const navigate = (next: Page, nextAnchor?: string) => {
    setAnchor(nextAnchor)
    setPage(next)
    const target = '#/' + next
    if (window.location.hash !== target) window.history.pushState(null, '', target)
  }

  useEffect(() => {
    document.title = TITLES[page]
  }, [page])

  useEffect(() => {
    const sync = () => setPage(pageFromHash())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  useEffect(() => {
    // The target section mounts with the new page, so try twice before giving up.
    const jump = () => {
      const el = anchor ? document.getElementById(anchor) : null
      if (el) {
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
        return true
      }
      return false
    }
    const timers = [
      window.setTimeout(() => {
        if (!jump()) window.scrollTo({ top: 0 })
      }, 80),
      window.setTimeout(() => jump(), 420),
    ]
    return () => timers.forEach(window.clearTimeout)
  }, [page, anchor, reduce])

  const shared = { onNavigate: navigate, unverifiedContent }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={page}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
      >
        {page === 'home' && <Home {...shared} />}
        {page === 'about' && <OurStory {...shared} />}
        {page === 'menu' && <Menu onNavigate={navigate} />}
        {page === 'gallery' && <Gallery onNavigate={navigate} />}
        {page === 'contact' && <Contact onNavigate={navigate} />}
      </motion.div>
    </AnimatePresence>
  )
}
