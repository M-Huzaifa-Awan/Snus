import { motion } from 'framer-motion'
import { products } from '../data/products'
import { SectionHeading, fadeUp } from './Sections'
import { StarIcon, PlusIcon } from './icons'

const badgeStyles = {
  Deal: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
  Bestseller: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
  Extreme: 'bg-rose-500/15 text-rose-600 dark:text-rose-300',
  New: 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
}

const gbp = (n) => `£${n.toFixed(2)}`

function ProductCard({ p, onAdd }) {
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="glass group relative flex flex-col overflow-hidden rounded-3xl p-4 shadow-lg shadow-transparent transition-shadow duration-300 hover:shadow-emerald-500/10"
    >
      {p.badge && (
        <span className={`absolute top-6 left-6 z-10 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase ${badgeStyles[p.badge]}`}>
          {p.badge}
        </span>
      )}

      <div className="relative overflow-hidden rounded-2xl bg-white">
        <img
          src={p.image}
          alt={`${p.brand} ${p.name} ${p.strength}mg can`}
          loading="lazy"
          width="400"
          height="400"
          className="aspect-square w-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col px-1 pt-4 pb-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold tracking-[0.14em] text-slate-500 uppercase dark:text-slate-400">{p.brand}</span>
          <span className="rounded-md bg-slate-900/5 px-2 py-0.5 font-display text-[11px] font-semibold text-slate-600 tabular-nums dark:bg-white/10 dark:text-slate-300">
            {p.strength} mg
          </span>
        </div>
        <h3 className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">{p.name}</h3>

        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex text-amber-400" aria-label={`Rated ${p.rating} out of 5`}>
            {[...Array(5)].map((_, i) => (
              <StarIcon key={i} size={11} className={i < Math.round(p.rating) ? '' : 'opacity-25'} />
            ))}
          </span>
          <span className="tabular-nums">{p.rating.toFixed(1)} ({p.reviews})</span>
          <span aria-hidden="true">·</span>
          <span>{p.flavour}</span>
        </div>

        <div className="mt-4 flex items-end justify-between">
          <div>
            {p.was && (
              <div className="text-xs text-slate-400 line-through tabular-nums dark:text-slate-500">{gbp(p.was)}</div>
            )}
            <div className="font-display text-xl font-bold text-slate-900 tabular-nums dark:text-white">{gbp(p.price)}</div>
          </div>
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={() => onAdd(p)}
            aria-label={`Add ${p.brand} ${p.name} to basket`}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110"
          >
            <PlusIcon size={18} />
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}

export default function Products({ onAdd }) {
  return (
    <section id="shop" className="mx-auto max-w-6xl scroll-mt-32 px-5 py-24">
      <SectionHeading
        eyebrow="Bestsellers"
        title="Flying off the shelves this week"
        sub="Live stock, real prices. Tap + to build your basket."
      />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-40px' }}
        variants={{ show: { transition: { staggerChildren: 0.07 } } }}
        className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {products.map((p) => (
          <ProductCard key={p.id} p={p} onAdd={onAdd} />
        ))}
      </motion.div>
    </section>
  )
}
