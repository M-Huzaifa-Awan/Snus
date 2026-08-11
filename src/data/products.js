import maggieMrBlue from '../assets/products/maggie-mr-blue.webp'
import bagzColaMax from '../assets/products/bagz-cola-max.webp'
import whiteFoxPepperMint from '../assets/products/white-fox-pepper-mint.webp'
import mrPouchPeach from '../assets/products/mr-pouch-peach-ice-tea.webp'
import stellarTropic from '../assets/products/stellar-tropic.jpg'
import zeusCherry from '../assets/products/zeus-cherry-blossom.webp'
import odinSiberian from '../assets/products/odin-siberian-cold.webp'
import nicnacOrange from '../assets/products/nicnac-blood-orange.webp'
import pabloKilla from '../assets/products/pablo-killa.webp'
import cubaBundle from '../assets/products/cuba-bundle.webp'
import glitchBundle from '../assets/products/glitch-bundle.webp'

export const heroImages = { pabloKilla, whiteFoxPepperMint, maggieMrBlue }
export const bundleImages = { cubaBundle, glitchBundle }

export const products = [
  {
    id: 'maggie-mr-blue',
    brand: 'MAGGIE',
    name: 'Mr Blue',
    flavour: 'Berry',
    strength: 60,
    price: 1.99,
    was: 4.99,
    rating: 5.0,
    reviews: 128,
    badge: 'Deal',
    image: maggieMrBlue,
  },
  {
    id: 'white-fox-pepper-mint',
    brand: 'WHITE FOX',
    name: 'Pepper Mint',
    flavour: 'Mint',
    strength: 19,
    price: 4.25,
    rating: 4.9,
    reviews: 342,
    badge: 'Bestseller',
    image: whiteFoxPepperMint,
  },
  {
    id: 'bagz-cola-max',
    brand: 'BAGZ',
    name: 'Cola Max',
    flavour: 'Cola',
    strength: 55.5,
    price: 1.99,
    was: 4.5,
    rating: 4.8,
    reviews: 96,
    badge: 'Deal',
    image: bagzColaMax,
  },
  {
    id: 'mr-pouch-peach',
    brand: 'MR. POUCH',
    name: 'Peach Ice Tea',
    flavour: 'Peach',
    strength: 20,
    price: 2.55,
    rating: 4.7,
    reviews: 87,
    image: mrPouchPeach,
  },
  {
    id: 'odin-siberian-cold',
    brand: 'ODIN',
    name: 'Siberian Cold',
    flavour: 'Ice Mint',
    strength: 35,
    price: 3.99,
    rating: 4.9,
    reviews: 211,
    image: odinSiberian,
  },
  {
    id: 'zeus-cherry-blossom',
    brand: 'ZEUS',
    name: 'Cherry Blossom',
    flavour: 'Cherry',
    strength: 50,
    price: 3.3,
    rating: 4.8,
    reviews: 74,
    image: zeusCherry,
  },
  {
    id: 'stellar-tropic',
    brand: 'STELLAR',
    name: 'Tropic',
    flavour: 'Tropical',
    strength: 150,
    price: 1.99,
    was: 3.99,
    rating: 4.6,
    reviews: 63,
    badge: 'Extreme',
    image: stellarTropic,
  },
  {
    id: 'nicnac-blood-orange',
    brand: 'NIC NAC',
    name: 'Blood Orange',
    flavour: 'Citrus',
    strength: 6,
    price: 2.99,
    rating: 4.7,
    reviews: 41,
    badge: 'New',
    image: nicnacOrange,
  },
]

export const brands = [
  'ZYN', 'VELO', 'PABLO', 'KILLA', 'CUBA', 'WHITE FOX',
  'ICEBERG', 'SIBERIA', 'GLITCH', 'STELLAR', 'MAGGIE', 'GREATEST',
]

export const strengths = [
  {
    label: 'Mellow',
    range: '2 – 6 mg',
    desc: 'Smooth and easy-going. Ideal for first-timers or all-day use.',
    dots: 1,
    tone: 'emerald',
  },
  {
    label: 'Regular',
    range: '7 – 16 mg',
    desc: 'The everyday sweet spot. Balanced kick, classic feel.',
    dots: 2,
    tone: 'teal',
  },
  {
    label: 'Strong',
    range: '17 – 50 mg',
    desc: 'A proper hit for seasoned users who want more.',
    dots: 3,
    tone: 'amber',
  },
  {
    label: 'Extreme',
    range: '50 mg +',
    desc: 'Maximum intensity. Strictly for the experienced.',
    dots: 4,
    tone: 'rose',
  },
]

export const flavours = [
  { label: 'Minty', desc: 'Ice-cold classics from White Fox, ZYN & VELO', big: true, tint: 'from-emerald-400/25 to-teal-400/10' },
  { label: 'Fruity', desc: 'Berry, mango, peach & melon', tint: 'from-rose-400/25 to-orange-400/10' },
  { label: 'Coffee & Cola', desc: 'Rich, dark and fizzy', tint: 'from-amber-400/25 to-yellow-400/10' },
  { label: 'Candy & Dessert', desc: 'Cheesecake, lollipop & sweet treats', tint: 'from-fuchsia-400/25 to-pink-400/10' },
  { label: 'Citrus', desc: 'Blood orange, lemon & grapefruit', tint: 'from-orange-400/25 to-amber-400/10' },
  { label: 'Fizzy', desc: 'Sherbet, energy & soda pop', tint: 'from-cyan-400/25 to-sky-400/10' },
]

export const testimonials = [
  {
    quote: 'Ordered at 9pm, pouches were on my doorstep before lunch the next day. Freshest cans I’ve had from any UK shop.',
    name: 'James T.',
    detail: 'Verified buyer · Manchester',
  },
  {
    quote: 'The £1.99 deals are unreal. I’ve switched all my orders here — the strength guide finally helped me find my level.',
    name: 'Sophie R.',
    detail: 'Verified buyer · London',
  },
  {
    quote: 'Massive range, proper customer service, and the Clock Club points actually add up to real money off.',
    name: 'Daniel K.',
    detail: 'Verified buyer · Glasgow',
  },
]
