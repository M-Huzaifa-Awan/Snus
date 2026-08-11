import { useEffect, useRef, useState } from 'react'
import { MotionConfig, motion, AnimatePresence } from 'framer-motion'
import Lenis from 'lenis'
import AgeGate from './components/AgeGate'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import DealBanner from './components/DealBanner'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import { BrandMarquee, Strength, Flavours, WhyUs, Testimonials } from './components/Sections'
import { CheckIcon } from './components/icons'

export default function App() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [ageOk, setAgeOk] = useState(() => {
    try { return sessionStorage.getItem('soc-age-ok') === '1' } catch { return false }
  })
  const [cartCount, setCartCount] = useState(0)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  // buttery smooth scrolling
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, anchors: true })
    let raf
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
    }
  }, [])

  const toggleTheme = () => {
    setDark((d) => {
      const next = !d
      document.documentElement.classList.toggle('dark', next)
      try { localStorage.setItem('soc-theme', next ? 'dark' : 'light') } catch { /* private mode */ }
      return next
    })
  }

  const confirmAge = () => {
    setAgeOk(true)
    try { sessionStorage.setItem('soc-age-ok', '1') } catch { /* private mode */ }
  }

  const addToCart = (p) => {
    setCartCount((c) => c + 1)
    setToast(`${p.brand} ${p.name} added to basket`)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }

  return (
    <MotionConfig reducedMotion="user">
      <AgeGate open={!ageOk} onConfirm={confirmAge} />

      <Navbar dark={dark} onToggleTheme={toggleTheme} cartCount={cartCount} />

      <main>
        <Hero />
        <BrandMarquee />
        <Strength />
        <Products onAdd={addToCart} />
        <DealBanner />
        <Flavours />
        <WhyUs />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />

      {/* add-to-basket toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
            aria-live="polite"
            className="glass-strong fixed bottom-6 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-2.5 rounded-2xl px-5 py-3.5 text-sm font-medium text-slate-900 shadow-2xl shadow-black/20 dark:text-white"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white">
              <CheckIcon size={13} />
            </span>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  )
}
