import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { bundleImages } from '../data/products'
import { ArrowIcon, ClockIcon } from './icons'

function untilMidnight() {
  const now = new Date()
  const mid = new Date(now)
  mid.setHours(24, 0, 0, 0)
  const diff = Math.max(0, mid - now)
  return {
    h: Math.floor(diff / 3.6e6),
    m: Math.floor((diff % 3.6e6) / 6e4),
    s: Math.floor((diff % 6e4) / 1000),
  }
}

function Digit({ value, label }) {
  const v = String(value).padStart(2, '0')
  return (
    <div className="flex flex-col items-center">
      <div className="glass-strong relative h-16 w-16 overflow-hidden rounded-2xl sm:h-20 sm:w-20">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={v}
            initial={{ y: '-100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold text-slate-900 tabular-nums sm:text-4xl dark:text-white"
          >
            {v}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="mt-2 text-[11px] font-medium tracking-[0.2em] text-slate-500 uppercase dark:text-slate-400">{label}</span>
    </div>
  )
}

export default function DealBanner() {
  const [t, setT] = useState(untilMidnight)

  useEffect(() => {
    const id = setInterval(() => setT(untilMidnight()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section id="deals" className="mx-auto max-w-6xl scroll-mt-32 px-5 py-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 70, damping: 18 }}
        className="relative overflow-hidden rounded-[2.5rem] p-[1px]"
      >
        {/* gradient border */}
        <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-r from-emerald-500/60 via-teal-400/40 to-cyan-500/60" aria-hidden="true" />

        <div className="glass-strong relative grid items-center gap-10 rounded-[calc(2.5rem-1px)] p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr]">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-[100px]" aria-hidden="true" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-1.5 text-xs font-bold tracking-wide text-emerald-600 uppercase dark:text-emerald-300">
              <ClockIcon size={14} /> Resets at midnight
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
              The <span className="text-gradient">£1.99</span> o'clock wall
            </h2>
            <p className="mt-4 max-w-md text-slate-600 dark:text-slate-400">
              A rotating wall of premium cans — MAGGIE, BAGZ, STELLAR and more —
              all at £1.99 until the clock strikes twelve. When they're gone,
              they're gone.
            </p>

            <div className="mt-8 flex items-center gap-3 sm:gap-4">
              <Digit value={t.h} label="hrs" />
              <span className="pb-7 font-display text-2xl font-bold text-slate-400 dark:text-slate-600">:</span>
              <Digit value={t.m} label="min" />
              <span className="pb-7 font-display text-2xl font-bold text-slate-400 dark:text-slate-600">:</span>
              <Digit value={t.s} label="sec" />
            </div>

            <motion.a
              href="#shop"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group mt-9 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 px-7 py-4 font-display font-semibold text-white shadow-xl shadow-emerald-500/30 transition hover:brightness-110"
            >
              Raid the £1.99 wall
              <ArrowIcon size={17} className="transition-transform group-hover:translate-x-0.5" />
            </motion.a>
          </div>

          <div className="relative hidden gap-4 lg:grid lg:grid-cols-2">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="overflow-hidden rounded-3xl bg-white p-3 shadow-2xl shadow-black/10 dark:shadow-black/40"
            >
              <img src={bundleImages.cubaBundle} alt="CUBA bundle of 240 cans" className="w-full object-contain" loading="lazy" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="mt-10 overflow-hidden rounded-3xl bg-white p-3 shadow-2xl shadow-black/10 dark:shadow-black/40"
            >
              <img src={bundleImages.glitchBundle} alt="GLITCH bundle of 5 cans" className="w-full object-contain" loading="lazy" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
