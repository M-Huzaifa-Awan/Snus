import { motion, AnimatePresence } from 'framer-motion'
import { ClockIcon, ShieldIcon } from './icons'

export default function AgeGate({ open, onConfirm }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          role="dialog"
          aria-modal="true"
          aria-label="Age verification"
        >
          <motion.div
            className="glass-strong w-full max-w-md rounded-3xl p-8 text-center shadow-2xl shadow-black/40"
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0, transition: { type: 'spring', stiffness: 260, damping: 24 } }}
            exit={{ opacity: 0, scale: 0.95, y: 12, transition: { duration: 0.25 } }}
          >
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-lg shadow-emerald-500/30">
              <ClockIcon size={28} />
            </div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              It's age-check o'clock
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              This site sells nicotine products and is strictly for adults.
              Please confirm you are <strong className="text-slate-900 dark:text-white">18 or over</strong> to enter.
            </p>
            <div className="mt-7 grid gap-3">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={onConfirm}
                className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-3.5 font-display font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110"
              >
                I'm 18 or over — enter
              </motion.button>
              <a
                href="https://www.google.com"
                className="w-full rounded-xl border border-slate-900/10 px-5 py-3 text-sm font-medium text-slate-500 transition hover:bg-slate-900/5 dark:border-white/10 dark:text-slate-400 dark:hover:bg-white/5"
              >
                I'm under 18 — take me away
              </a>
            </div>
            <p className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-slate-400 dark:text-slate-500">
              <ShieldIcon size={13} /> Age verified at checkout · Challenge 25 policy
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
