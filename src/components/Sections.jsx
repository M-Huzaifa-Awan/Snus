import { motion } from 'framer-motion'
import { brands, strengths, flavours, testimonials } from '../data/products'
import { StarIcon, TruckIcon, SnowIcon, TagIcon, SparkleIcon, CheckIcon } from './icons'

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 80, damping: 18 } },
}

export function SectionHeading({ eyebrow, title, sub }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      className="mx-auto max-w-2xl text-center"
    >
      <span className="font-display text-xs font-semibold tracking-[0.25em] text-emerald-600 uppercase dark:text-emerald-400">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {title}
      </h2>
      {sub && <p className="mt-4 text-slate-600 dark:text-slate-400">{sub}</p>}
    </motion.div>
  )
}

/* ---------- brand marquee ---------- */
export function BrandMarquee() {
  const row = [...brands, ...brands]
  return (
    <section aria-label="Brands we stock" className="relative border-y border-slate-900/5 py-6 dark:border-white/5">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee-slow items-center gap-14 whitespace-nowrap">
          {row.map((b, i) => (
            <span
              key={i}
              className="font-display text-2xl font-bold tracking-wide text-slate-300 transition hover:text-emerald-500 sm:text-3xl dark:text-white/15 dark:hover:text-emerald-300"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- strength picker ---------- */
const toneMap = {
  emerald: { dot: 'bg-emerald-400', glow: 'hover:shadow-emerald-500/20', text: 'text-emerald-500 dark:text-emerald-400' },
  teal: { dot: 'bg-teal-400', glow: 'hover:shadow-teal-500/20', text: 'text-teal-500 dark:text-teal-400' },
  amber: { dot: 'bg-amber-400', glow: 'hover:shadow-amber-500/20', text: 'text-amber-500 dark:text-amber-400' },
  rose: { dot: 'bg-rose-400', glow: 'hover:shadow-rose-500/20', text: 'text-rose-500 dark:text-rose-400' },
}

export function Strength() {
  return (
    <section id="strength" className="mx-auto max-w-6xl scroll-mt-32 px-5 py-24">
      <SectionHeading
        eyebrow="Strength guide"
        title="Find your perfect strength"
        sub="From a gentle 2mg to an eye-watering 150mg — every can is labelled so you always know what you're getting."
      />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ show: { transition: { staggerChildren: 0.09 } } }}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {strengths.map((s) => {
          const tone = toneMap[s.tone]
          return (
            <motion.a
              key={s.label}
              href="#shop"
              variants={fadeUp}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.98 }}
              className={`glass group block rounded-3xl p-6 shadow-lg shadow-transparent transition-shadow duration-300 ${tone.glow}`}
            >
              <div className="flex items-center gap-1.5" aria-label={`Intensity level ${s.dots} of 4`}>
                {[...Array(4)].map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 w-5 rounded-full transition ${i < s.dots ? tone.dot : 'bg-slate-300/70 dark:bg-white/10'}`}
                  />
                ))}
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">{s.label}</h3>
              <div className={`mt-1 font-display text-sm font-semibold ${tone.text}`}>{s.range}</div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.desc}</p>
            </motion.a>
          )
        })}
      </motion.div>
    </section>
  )
}

/* ---------- flavours bento ---------- */
export function Flavours() {
  return (
    <section id="flavours" className="mx-auto max-w-6xl scroll-mt-32 px-5 py-24">
      <SectionHeading
        eyebrow="Flavour profiles"
        title="Whatever you're craving"
        sub="Ten flavour families, hundreds of cans. Browse by taste and never buy a dud again."
      />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        className="mt-14 grid auto-rows-[9rem] grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {flavours.map((f) => (
          <motion.a
            key={f.label}
            href="#shop"
            variants={fadeUp}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`glass group relative overflow-hidden rounded-3xl p-5 ${f.big ? 'col-span-2 row-span-2' : ''}`}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${f.tint} opacity-70 transition-opacity duration-300 group-hover:opacity-100`} aria-hidden="true" />
            <div className="relative flex h-full flex-col justify-end">
              <h3 className={`font-display font-bold text-slate-900 dark:text-white ${f.big ? 'text-3xl' : 'text-lg'}`}>
                {f.label}
              </h3>
              <p className={`mt-1 text-slate-600 dark:text-slate-300 ${f.big ? 'text-sm' : 'text-xs'}`}>{f.desc}</p>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </section>
  )
}

/* ---------- why us ---------- */
const perks = [
  { icon: TruckIcon, title: 'Next-day delivery', desc: 'Order before 3pm and it ships the same day, anywhere in the UK.' },
  { icon: SnowIcon, title: 'Always fresh', desc: 'High turnover means every can leaves our shelves weeks fresher than the big chains.' },
  { icon: TagIcon, title: 'Price-match promise', desc: 'Found it cheaper elsewhere? We\'ll match it — and the £1.99 wall speaks for itself.' },
  { icon: SparkleIcon, title: 'Clock Club rewards', desc: 'Earn points on every order and turn them into real money off.' },
]

export function WhyUs() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-x-0 top-1/2 h-[28rem] -translate-y-1/2 bg-gradient-to-r from-emerald-500/10 via-transparent to-teal-500/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Why Snus O'Clock" title="Built around one promise: on time, every time" />
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          variants={{ show: { transition: { staggerChildren: 0.09 } } }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {perks.map((p) => (
            <motion.div key={p.title} variants={fadeUp} whileHover={{ y: -6 }} className="glass rounded-3xl p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400/90 to-teal-500/90 text-white shadow-lg shadow-emerald-500/25">
                <p.icon size={20} />
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- testimonials ---------- */
export function Testimonials() {
  return (
    <section id="reviews" className="mx-auto max-w-6xl scroll-mt-32 px-5 py-24">
      <SectionHeading
        eyebrow="Reviews"
        title="50,000 orders. One reputation."
        sub="Real words from verified UK customers."
      />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
        className="mt-14 grid gap-5 md:grid-cols-3"
      >
        {testimonials.map((t) => (
          <motion.figure key={t.name} variants={fadeUp} whileHover={{ y: -6 }} className="glass flex flex-col rounded-3xl p-7">
            <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, i) => <StarIcon key={i} size={15} />)}
            </div>
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-2 border-t border-slate-900/10 pt-4 dark:border-white/10">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <CheckIcon size={13} />
              </span>
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-500">{t.detail}</div>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </motion.div>
    </section>
  )
}
