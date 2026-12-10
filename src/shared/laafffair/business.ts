/**
 * Single source of truth for La Afffair's business information.
 * Everything here is taken from laafffair.com as published. Items flagged
 * `verified: false` are on the live site but await the owner's confirmation,
 * and are hidden unless the prototype's "Client-verified content" control is on.
 */

export type Page = 'home' | 'about' | 'menu' | 'gallery' | 'contact'

export const BUSINESS = {
  name: 'La Afffair Cafe & Lounge',
  short: 'La Afffair',
  positioning: "More than a cafe, it's an experience.",
  description:
    'A vibrant dining destination in East Delhi where great food meets a welcoming atmosphere — a place to relax, connect and enjoy memorable dining experiences.',
  address: {
    line1: 'G-78, Vikash Marg Road',
    line2: 'Opposite Metro Pillar No. 101, G Block',
    city: 'Preet Vihar, New Delhi, Delhi 110092',
    full: 'G-78, Vikash Marg Road, Opposite Metro Pillar No. 101, G Block, Preet Vihar, New Delhi, Delhi 110092',
  },
  phones: [
    { label: '+91 88009 86627', tel: '+918800986627' },
    { label: '+91 99718 71449', tel: '+919971871449' },
  ],
  email: 'info@laafffaircafe.com',
  whatsapp: '918800986627',
  mapEmbed:
    'https://www.google.com/maps?q=La+Afffair+Cafe+%26+Lounge,+G-78+Vikash+Marg+Road,+Preet+Vihar,+New+Delhi+110092&output=embed',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=La+Afffair+Cafe+%26+Lounge,+G-78+Vikash+Marg+Road,+Preet+Vihar,+New+Delhi+110092',
  /** Social handles are not published on the current site. Add them here once the owner shares them. */
  social: [] as { label: string; href: string }[],
}

export const NAV: { page: Page; label: string }[] = [
  { page: 'home', label: 'Home' },
  { page: 'about', label: 'Our Story' },
  { page: 'menu', label: 'Menu' },
  { page: 'gallery', label: 'Gallery' },
  { page: 'contact', label: 'Contact' },
]

/** As displayed on laafffair.com. Publish only after the owner confirms them. */
export const STATS = [
  { value: 5000, suffix: '+', label: 'Happy customers served', decimals: 0 },
  { value: 150, suffix: '+', label: 'Signature dishes & drinks', decimals: 0 },
  { value: 4.8, suffix: '★', label: 'Average customer rating', decimals: 1 },
  { value: 7, suffix: ' days', label: 'Of flavour, fun & hospitality', decimals: 0 },
]

/** Reviews as shown on laafffair.com. Publish only once authenticity and permission are confirmed. */
export const TESTIMONIALS = [
  {
    title: 'Perfect place for weekend chill',
    quote:
      'La Afffair Cafe is now my go-to spot for Saturday evenings. Great food, amazing cocktails, and the vibe is just awesome. The staff was super friendly too.',
    name: 'Aman V.',
    area: 'Laxmi Nagar',
  },
  {
    title: 'Loved the ambiance & food combo',
    quote:
      'The rustic interiors with fairy lights and music just set the mood. We ordered peri-peri momos and the La Afffair special pizza — both were 10/10. Must visit!',
    name: 'Pooja Sharma',
    area: 'Mayur Vihar',
  },
  {
    title: 'Good vibes, decent pricing',
    quote:
      'Visited with friends on a weekday. Crowd was chill, food came quickly, and the music was upbeat. Prices are reasonable for the quality.',
    name: 'Neha Rajput',
    area: 'Shahdara',
  },
]

export function whatsappLink(message: string) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`
}
