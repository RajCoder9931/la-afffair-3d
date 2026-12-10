const WP = 'https://laafffair.com/wp-content/uploads/2025/05'

/** La Afffair's own assets, as published on laafffair.com. */
export const REAL = {
  logo: `${WP}/laafffair-logo.png`,
  dining: `${WP}/Copy-of-DSC_1260-scaled-1-1536x1022.jpg`,
  diningSmall: `${WP}/Copy-of-DSC_1260-scaled-1-860x572.jpg`,
  entrance: `${WP}/Copy-of-DSC_1204-scaled-1-1536x1022.jpg`,
  corridor: `${WP}/DSC_7959-scaled-1-860x1293.jpg`,
  rolls: `${WP}/WhatsApp-Image-2024-08-14-at-9.36.00-PM-700x1049.jpg`,
  spread: `${WP}/WhatsApp-Image-2024-08-14-at-9.35.55-PM-e1724092833240.jpg`,
  bar: `${WP}/WhatsApp-Image-2024-08-14-at-9.38.28-PM.jpg`,
}

/**
 * No generated or stock imagery ships here: every slot points at a photograph
 * published by La Afffair, so nothing on the site is a picture of somebody else's food.
 */
export const IMG = {
  platedDish: `${WP}/WhatsApp-Image-2024-08-14-at-9.36.00-PM.jpg`,
  beverage: `${WP}/WhatsApp-Image-2024-08-14-at-9.38.28-PM.jpg`,
  celebration: `${WP}/WhatsApp-Image-2024-08-14-at-9.35.55-PM-e1724092833240.jpg`,
  dumplings: `${WP}/WhatsApp-Image-2024-08-14-at-9.36.00-PM.jpg`,
  coffee: `${WP}/WhatsApp-Image-2024-08-14-at-9.36.00-PM.jpg`,
  gathering: `${WP}/Copy-of-DSC_1260-scaled-1-1536x1022.jpg`,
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
  { src: REAL.diningSmall, full: `${WP}/Copy-of-DSC_1260-scaled-1-2048x1362.jpg`, alt: 'The dining room under hanging greenery and globe lights', tag: 'Space', shape: 'wide', original: true },
  { src: REAL.rolls, full: REAL.rolls, alt: 'Sesame-crusted rolls with a papad cone', tag: 'Plates', shape: 'tall', original: true },
  { src: REAL.corridor, full: `${WP}/DSC_7959-scaled-1-1362x2048.jpg`, alt: 'The festive corridor lit with string lights and lanterns', tag: 'Space', shape: 'tall', original: true },
  { src: `${WP}/Copy-of-DSC_1204-scaled-1-860x572.jpg`, full: `${WP}/Copy-of-DSC_1204-scaled-1-2048x1362.jpg`, alt: 'The La Afffair entrance at dusk with its glowing wings', tag: 'Space', shape: 'wide', original: true },
  { src: REAL.spread, full: REAL.spread, alt: 'A table spread of La Afffair dishes with a berry cooler', tag: 'Plates', shape: 'tall', original: true },
  { src: IMG.gathering, full: IMG.gathering, alt: 'The dining room under hanging greenery and globe lights', tag: 'Space', shape: 'wide', original: true },
  { src: IMG.celebration, full: IMG.celebration, alt: 'A table spread of La Afffair dishes with a berry cooler', tag: 'Plates', shape: 'tall', original: true },
  { src: IMG.beverage, full: IMG.beverage, alt: 'The bar wall, backlit in warm gold', tag: 'Space', shape: 'square', original: true },
  { src: IMG.coffee, full: IMG.coffee, alt: 'Sesame-crusted rolls with a papdi cone', tag: 'Plates', shape: 'square', original: true },
]
