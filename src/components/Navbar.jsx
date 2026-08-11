import { useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { ClockIcon, CartIcon, SunIcon, MoonIcon, MenuIcon, XIcon } from './icons'

const links = [
  { label: 'Shop', href: '#shop' },
  { label: 'Strength', href: '#strength' },
  { label: 'Flavours', href: '#flavours' },
  { label: 'Deals', href: '#deals' },
  { label: 'Reviews', href: '#reviews' },
]

const ticker = [
  'Free UK shipping over £30',
  '£1.99 o\'clock deals — every day',
  'Fresh stock, always',
  'Next-day delivery available',
  'Join the Clock Club for 10% off',
]

export default function Navbar({ dark, onToggleTheme, cartCount }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* announcement ticker */}
      <div className="overflow-hidden bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 text-white">
        <div className="flex w-max animate-marquee whitespace-nowrap py-1.5 text-[11px] font-medium tracking-wide uppercase">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span key={i} className="mx-6 flex items-center gap-2">
              <span className="h-1 w-1 rounded-full bg-white/70" /> {t}
            </span>
          ))}
        </div>
      </div>

      {/* nav bar */}
      <div className="px-3 pt-3 sm:px-5">
        <nav className="glass-strong mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 shadow-lg shadow-black/5 dark:shadow-black/30">
          <a href="#top" className="flex items-center gap-2.5" aria-label="Snus O'Clock home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-md shadow-emerald-500/30">
              <ClockIcon size={20} />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              SNUS<span className="text-gradient"> O'CLOCK</span>
            </span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-900/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onToggleTheme}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={dark ? 'moon' : 'sun'}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                  className="flex"
                >
                  {dark ? <MoonIcon size={19} /> : <SunIcon size={19} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              aria-label={`Basket, ${cartCount} items`}
              className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-900/5 dark:text-slate-300 dark:hover:bg-white/10"
            >
              <CartIcon size={19} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                    className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-1 text-[10px] font-bold text-white shadow"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a
              href="#shop"
              className="hidden rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 md:block dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
            >
              Shop now
            </a>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-slate-600 transition hover:bg-slate-900/5 md:hidden dark:text-slate-300 dark:hover:bg-white/10"
            >
              {menuOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </nav>

        {/* mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.15 } }}
              className="glass-strong mx-auto mt-2 max-w-6xl rounded-2xl p-2 shadow-xl md:hidden"
            >
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-900/5 dark:text-slate-200 dark:hover:bg-white/5"
                >
                  {l.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* scroll progress */}
      <motion.div
        className="mx-auto mt-2 h-0.5 max-w-6xl origin-left rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
    </header>
  )
}
