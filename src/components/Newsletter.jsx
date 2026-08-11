import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckIcon, SparkleIcon } from './icons'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle') // idle | error | done

  const submit = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState('error')
      return
    }
    setState('done')
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ type: 'spring', stiffness: 70, damping: 18 }}
        className="glass relative overflow-hidden rounded-[2.5rem] px-8 py-14 text-center sm:px-14"
      >
        <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[110px]" aria-hidden="true" />

        <span className="relative inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-1.5 text-xs font-bold tracking-wide text-emerald-600 uppercase dark:text-emerald-300">
          <SparkleIcon size={14} /> The Clock Club
        </span>
        <h2 className="relative mt-5 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          10% off your first order
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-slate-600 dark:text-slate-400">
          Join the Clock Club for early access to restocks, member-only prices
          and points on every can.
        </p>

        <AnimatePresence mode="wait">
          {state === 'done' ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative mx-auto mt-8 flex max-w-md items-center justify-center gap-2 rounded-2xl bg-emerald-500/15 px-6 py-4 font-medium text-emerald-700 dark:text-emerald-300"
            >
              <CheckIcon size={18} /> You're in — check your inbox for the code.
            </motion.div>
          ) : (
            <motion.form
              key="form"
              exit={{ opacity: 0, y: -8 }}
              onSubmit={submit}
              noValidate
              className="relative mx-auto mt-8 max-w-md"
            >
              <label htmlFor="club-email" className="sr-only">Email address</label>
              <div className="glass-strong flex items-center gap-2 rounded-2xl p-1.5">
                <input
                  id="club-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.co.uk"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (state === 'error') setState('idle') }}
                  className="w-full bg-transparent px-4 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
                />
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  type="submit"
                  className="shrink-0 cursor-pointer rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 px-5 py-2.5 font-display text-sm font-semibold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110"
                >
                  Join free
                </motion.button>
              </div>
              {state === 'error' && (
                <p role="alert" className="mt-2 text-left text-xs font-medium text-rose-500 dark:text-rose-400">
                  Please enter a valid email address so we can send your code.
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>

        <p className="relative mt-5 text-[11px] text-slate-400 dark:text-slate-500">
          18+ only. No spam, unsubscribe any time.
        </p>
      </motion.div>
    </section>
  )
}
