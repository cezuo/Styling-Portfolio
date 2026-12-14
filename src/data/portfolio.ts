import look01 from '../assets/portfolio/look-01.png'
import look02 from '../assets/portfolio/look-02.png'
import look03 from '../assets/portfolio/look-03.png'
import headshot from '../assets/portfolio/headshot-01.png'
import service01 from '../assets/portfolio/service-01.png'
import service02 from '../assets/portfolio/service-02.png'
import service03 from '../assets/portfolio/service-03.png'
import servicesReel from '../assets/portfolio/services-reel.mp4'
import motionStudy01Video from '../assets/portfolio/motion-study-01.mp4'
import motionStudy02Video from '../assets/portfolio/motion-study-02.mp4'
import motionStudy03Video from '../assets/portfolio/motion-study-03.mp4'
import catalog01 from '../assets/portfolio/catalog-01.png'
import catalog02 from '../assets/portfolio/catalog-02.png'
import catalog03 from '../assets/portfolio/catalog-03.png'
import catalog04 from '../assets/portfolio/catalog-04.png'
import catalog05 from '../assets/portfolio/catalog-05.png'

export type Slide = {
  number: string
  image: string
  alt: string
  position: string
  fit: 'contain' | 'cover'
}

export type CatalogItem = {
  label: string
  title: string
  category: string
  tone: string
  image?: string
  alt?: string
  orientation?: 'landscape' | 'portrait'
}

export const portfolioMedia = {
  headshot,
  servicesReel,
} as const

export const slides: Slide[] = [
  {
    number: '01',
    image: look01,
    alt: 'Model wearing a black leather jacket, black trousers, and mismatched black and red boots',
    position: 'center center',
    fit: 'cover',
  },
  {
    number: '02',
    image: look02,
    alt: 'Model wearing a sage utility jacket, layered knit shirt, relaxed trousers, and boots',
    position: 'center center',
    fit: 'cover',
  },
  {
    number: '03',
    image: look03,
    alt: 'Model wearing a black leather jacket, white top, relaxed dark trousers, and boots',
    position: 'center center',
    fit: 'cover',
  },
]

export const services = [
  {
    number: '01',
    title: 'Personal styling',
    description: 'Closet edits, look building, shopping support, and occasion dressing for a wardrobe that feels like you.',
    tone: 'placeholder-warm',
    image: service01,
    alt: 'Two models wearing coordinated black outerwear and trousers against a wood wall',
  },
  {
    number: '02',
    title: 'Editorial + campaign',
    description: 'Creative direction, pull lists, fittings, and on-set styling for brands, photographers, and artists.',
    tone: 'placeholder-blue',
    image: service02,
    alt: 'Model wearing an olive hooded coat, yellow plaid zip shirt, wide navy trousers, and patterned shoes',
  },
  {
    number: '03',
    title: 'Artist image',
    description: 'A visual refresh for musicians, makers, and people whose work deserves a sharper first impression.',
    tone: 'placeholder-lilac',
    image: service03,
    alt: 'Model wearing an olive hooded field coat, striped knit, relaxed jeans, and sandals in a fitting studio',
  },
]

export const catalogItems: CatalogItem[] = [
  {
    label: 'Look 01',
    title: 'Soft structure',
    category: 'Editorial',
    tone: 'placeholder-sand',
    image: catalog01,
    alt: 'Model wearing a layered gray look with wide trousers and boots against a white brick wall',
    orientation: 'landscape',
  },
  {
    label: 'Look 02',
    title: 'After hours',
    category: 'Personal styling',
    tone: 'placeholder-charcoal',
    image: catalog02,
    alt: 'Model wearing an olive knit jacket, denim bermuda shorts, and brown boots in an art-filled room',
    orientation: 'portrait',
  },
  {
    label: 'Look 03',
    title: 'Second skin',
    category: 'Campaign',
    tone: 'placeholder-mint',
    image: catalog03,
    alt: 'Model wearing a patterned hooded track jacket, black trousers, and split-toe shoes outdoors',
    orientation: 'portrait',
  },
  {
    label: 'Look 04',
    title: 'In the details',
    category: 'Wardrobe study',
    tone: 'placeholder-pink',
    image: catalog04,
    alt: 'Editorial fashion poster featuring a model in a field with graphic typography',
    orientation: 'portrait',
  },
  {
    label: 'Look 05',
    title: 'Soft armor',
    category: 'Personal styling',
    tone: 'placeholder-sand',
    image: catalog05,
    alt: 'Model wearing a beige trench coat, gray hoodie, distressed jeans, and black boots in a doorway',
    orientation: 'portrait',
  },
]

export const videoSpots = [
  { label: 'Motion study 01', title: 'Fitting room notes', tone: 'video-placeholder--one', video: motionStudy01Video },
  { label: 'Motion study 02', title: 'On set, in motion', tone: 'video-placeholder--two', video: motionStudy02Video },
  { label: 'Motion study 03', title: 'The detail edit', tone: 'video-placeholder--three', video: motionStudy03Video },
]

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Catalog', href: '#catalog' },
  { label: 'Book now', href: '#contact' },
]

export const SLIDE_DURATION = 5600
