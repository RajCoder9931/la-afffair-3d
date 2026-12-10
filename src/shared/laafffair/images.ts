const A = `${import.meta.env.BASE_URL}assets/photos`

/** La Afffair's own assets, as published on laafffair.com. */
export const REAL = {
  logo: `${A}/logo.png`,
  dining: `${A}/dining.jpg`,
  diningSmall: `${A}/dining-small.jpg`,
  entrance: `${A}/entrance.jpg`,
  corridor: `${A}/corridor.jpg`,
  rolls: `${A}/rolls.jpg`,
  spread: `${A}/spread.jpg`,
  bar: `${A}/bar.jpg`,
}

/**
 * No generated or stock imagery ships here: every slot points at a photograph
 * published by La Afffair, so nothing on the site is a picture of somebody else's food.
 */
export const IMG = {
  platedDish: `${A}/rolls.jpg`,
  beverage: `${A}/bar.jpg`,
  celebration: `${A}/spread.jpg`,
  dumplings: `${A}/rolls.jpg`,
  coffee: `${A}/rolls.jpg`,
  gathering: `${A}/dining.jpg`,
}

export type GalleryImage = {
  src: string
  full: string
  alt: string
  tag: 'Space' | 'Plates' | 'Moments'
  shape: 'tall' | 'wide' | 'square'
  original: boolean
}

export const GALLERY: GalleryImage[] = [
  { src: REAL.diningSmall, full: `${A}/dining.jpg`, alt: 'The dining room under hanging greenery and globe lights', tag: 'Space', shape: 'wide', original: true },
  { src: REAL.rolls, full: REAL.rolls, alt: 'Sesame-crusted rolls with a papad cone', tag: 'Plates', shape: 'tall', original: true },
  { src: REAL.corridor, full: `${A}/corridor-full.jpg`, alt: 'The festive corridor lit with string lights and lanterns', tag: 'Space', shape: 'tall', original: true },
  { src: `${A}/dining-small.jpg`, full: `${A}/entrance-full.jpg`, alt: 'The La Afffair entrance at dusk with its glowing wings', tag: 'Space', shape: 'wide', original: true },
  { src: REAL.spread, full: REAL.spread, alt: 'A table spread of La Afffair dishes with a berry cooler', tag: 'Plates', shape: 'tall', original: true },
  { src: IMG.gathering, full: IMG.gathering, alt: 'The dining room under hanging greenery and globe lights', tag: 'Space', shape: 'wide', original: true },
  { src: IMG.celebration, full: IMG.celebration, alt: 'A table spread of La Afffair dishes with a berry cooler', tag: 'Plates', shape: 'tall', original: true },
  { src: IMG.beverage, full: IMG.beverage, alt: 'The bar wall, backlit in warm gold', tag: 'Space', shape: 'square', original: true },
  { src: IMG.coffee, full: IMG.coffee, alt: 'Sesame-crusted rolls with a papdi cone', tag: 'Plates', shape: 'square', original: true },
]
