import { ClockIcon } from './icons'

const cols = [
  {
    title: 'Shop',
    links: ['All nicotine pouches', 'ZYN', 'VELO', 'PABLO & KILLA', '£1.99 collection', 'Bundles & multipacks'],
  },
  {
    title: 'Help',
    links: ['Shipping & delivery', 'Returns & refunds', 'Track my order', 'FAQs', 'Contact us'],
  },
  {
    title: 'Company',
    links: ['About Snus O\'Clock', 'Clock Club rewards', 'Blog & guides', 'Terms of service', 'Privacy policy'],
  },
]

const payments = ['Visa', 'Mastercard', 'Amex', 'Apple Pay', 'Google Pay', 'Klarna']

export default function Footer() {
  return (
    <footer className="border-t border-slate-900/10 dark:border-white/10">
      {/* nicotine warning */}
      <div className="bg-slate-900 py-3 text-center dark:bg-black">
        <p className="px-4 text-[11px] font-semibold tracking-wide text-white/80 uppercase">
          Warning: this product contains nicotine. Nicotine is an addictive chemical. 18+ only.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <a href="#top" className="flex items-center gap-2.5" aria-label="Snus O'Clock home">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-white">
                <ClockIcon size={20} />
              </span>
              <span className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                SNUS<span className="text-gradient"> O'CLOCK</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              The UK's number one destination for premium tobacco-free nicotine
              pouches. Fresh stock, fair prices, on time — o'clock sharp.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {payments.map((p) => (
                <span key={p} className="glass rounded-lg px-3 py-1.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {cols.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h3 className="font-display text-sm font-bold tracking-wide text-slate-900 uppercase dark:text-white">
                  {c.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {c.links.map((l) => (
                    <li key={l}>
                      <a href="#top" className="text-sm text-slate-600 transition hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-300">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-900/10 pt-8 text-xs text-slate-500 sm:flex-row dark:border-white/10 dark:text-slate-500">
          <p>© {new Date().getFullYear()} Snus O'Clock. All rights reserved.</p>
          <p>Concept redesign — not affiliated with the current snusoclock.com storefront.</p>
        </div>
      </div>
    </footer>
  )
}
