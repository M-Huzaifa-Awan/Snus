import { motion, useScroll, useTransform } from 'framer-motion'
import { StarIcon, TruckIcon, LeafIcon, ShieldIcon, ArrowIcon } from './icons'
import { heroImages } from '../data/products'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 90, damping: 18 } },
}

function FloatCard({ src, alt, className, delay = 0, drift = 10 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 70, damping: 16, delay }}
      className={className}
    >
      <motion.div
        animate={{ y: [0, -drift, 0] }}
        transition={{ duration: 5 + delay * 2, repeat: Infinity, ease: 'easeInOut', delay }}
        className="glass rounded-3xl p-3 shadow-2xl shadow-black/10 dark:shadow-black/50"
      >
        <div className="overflow-hidden rounded-2xl bg-white">
          <img src={src} alt={alt} className="h-full w-full object-contain" loading="eager" />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const { scrollY } = useScroll()
  const yslow = useTransform(scrollY, [0, 600], [0, 90])
  const yFast = useTransform(scrollY, [0, 600], [0, -60])

  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-24 sm:pt-44 lg:pt-48">
      {/* backdrop */}
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-[80%] rounded-full bg-emerald-500/25 blur-[130px] dark:bg-emerald-500/20"
        animate={{ scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute top-10 right-[-10rem] h-[30rem] w-[30rem] rounded-full bg-teal-400/20 blur-[120px] dark:bg-teal-400/15"
        animate={{ scale: [1.1, 0.95, 1.1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute bottom-[-8rem] left-[-6rem] h-[26rem] w-[26rem] rounded-full bg-cyan-400/15 blur-[110px]"
        animate={{ scale: [0.95, 1.1, 0.95] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_1fr]">
        {/* copy */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div
            variants={item}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            <span className="flex text-amber-400">
              {[...Array(5)].map((_, i) => <StarIcon key={i} size={12} />)}
            </span>
            Rated 4.9 · 50,000+ orders shipped across the UK
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-5xl leading-[1.05] font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl dark:text-white"
          >
            Fresh pouches,
            <br />
            <span className="text-gradient">o'clock sharp.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
            The UK's number one destination for tobacco-free nicotine pouches.
            ZYN, VELO, PABLO, KILLA and 40+ more brands — always fresh, always
            on time, from just <strong className="font-semibold text-slate-900 dark:text-white">£1.99</strong>.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <motion.a
              href="#shop"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-7 py-4 font-display font-semibold text-white shadow-xl shadow-emerald-500/30 transition hover:brightness-110"
            >
              Shop bestsellers
              <ArrowIcon size={17} className="transition-transform group-hover:translate-x-0.5" />
            </motion.a>
            <motion.a
              href="#strength"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="glass rounded-2xl px-7 py-4 font-display font-semibold text-slate-800 transition hover:bg-white/80 dark:text-white dark:hover:bg-white/10"
            >
              Find my strength
            </motion.a>
          </motion.div>

          <motion.ul variants={item} className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-600 dark:text-slate-400">
            <li className="flex items-center gap-2">
              <TruckIcon size={16} className="text-emerald-500 dark:text-emerald-400" /> Next-day UK delivery
            </li>
            <li className="flex items-center gap-2">
              <LeafIcon size={16} className="text-emerald-500 dark:text-emerald-400" /> 100% tobacco-free
            </li>
            <li className="flex items-center gap-2">
              <ShieldIcon size={16} className="text-emerald-500 dark:text-emerald-400" /> Price-match promise
            </li>
          </motion.ul>
        </motion.div>

        {/* floating product visuals */}
        <div className="relative mx-auto hidden h-[30rem] w-full max-w-md sm:block" aria-hidden="false">
          <motion.div style={{ y: yslow }} className="absolute top-0 left-0 w-64">
            <FloatCard src={heroImages.pabloKilla} alt="PABLO and KILLA nicotine pouch cans" delay={0.15} drift={12} />
          </motion.div>
          <motion.div style={{ y: yFast }} className="absolute top-40 right-0 w-52">
            <FloatCard src={heroImages.whiteFoxPepperMint} alt="White Fox Pepper Mint 19mg can" delay={0.35} drift={9} />
          </motion.div>
          <motion.div style={{ y: yslow }} className="absolute bottom-0 left-10 w-44">
            <FloatCard src={heroImages.maggieMrBlue} alt="Maggie Mr Blue 60mg can" delay={0.55} drift={14} />
          </motion.div>

          {/* stat chips */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, type: 'spring', stiffness: 80 }}
            className="glass absolute top-6 right-2 rounded-2xl px-4 py-3 text-sm shadow-xl"
          >
            <div className="font-display text-lg font-bold text-slate-900 dark:text-white">£1.99</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">daily deals</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, type: 'spring', stiffness: 80 }}
            className="glass absolute bottom-16 right-6 rounded-2xl px-4 py-3 text-sm shadow-xl"
          >
            <div className="font-display text-lg font-bold text-slate-900 dark:text-white">40+</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">brands in stock</div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
