import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from './ProductCard'
import Reveal from './Reveal'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { useStore } from '../context/StoreContext'
import { normalize, useEscape, useLockBody } from '../hooks'

const PRICE_MAX = 30000
const STEP = 500
const SORTS = ['newest', 'popular', 'price_asc', 'price_desc']

function FilterPanel({ cat, setCat, fixedCategory, min, max, setPrice, sort, setSort, onReset }) {
  const { t, tr, money } = useStore()
  const chip = (active) =>
    `rounded-full border px-4 py-2 text-sm transition ${
      active ? 'border-cocoa bg-cocoa text-ivory' : 'border-gold/40 bg-white/50 text-cocoa hover:bg-champagne'
    }`
  return (
    <div className="space-y-8">
      {!fixedCategory && (
        <div>
          <h3 className="mb-3 font-display text-lg font-semibold">{t('categories')}</h3>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={chip(cat === 'all')} onClick={() => setCat('all')}>{t('all_categories')}</button>
            {CATEGORIES.map((c) => (
              <button key={c.slug} type="button" className={chip(cat === c.slug)} onClick={() => setCat(c.slug)}>
                {tr(c.name)}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="mb-4 font-display text-lg font-semibold">{t('price')}</h3>
        <div className="space-y-5">
          <div>
            <div className="mb-2 flex justify-between text-sm text-cocoa-soft"><span>{t('price_from')}</span><span className="font-medium text-cocoa">{money(min)}</span></div>
            <input type="range" min={0} max={PRICE_MAX} step={STEP} value={min} aria-label={t('price_from')} className="w-full"
              onChange={(e) => setPrice(Math.min(Number(e.target.value), max - STEP), max)} />
          </div>
          <div>
            <div className="mb-2 flex justify-between text-sm text-cocoa-soft"><span>{t('price_to')}</span><span className="font-medium text-cocoa">{money(max)}</span></div>
            <input type="range" min={0} max={PRICE_MAX} step={STEP} value={max} aria-label={t('price_to')} className="w-full"
              onChange={(e) => setPrice(min, Math.max(Number(e.target.value), min + STEP))} />
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-3 font-display text-lg font-semibold">{t('sort')}</h3>
        <div className="space-y-2">
          {SORTS.map((s) => (
            <label key={s} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${sort === s ? 'border-gold-deep bg-champagne' : 'border-gold/25 bg-white/40'}`}>
              <input type="radio" name="sort" checked={sort === s} onChange={() => setSort(s)} className="accent-[#A47649]" />
              {t(`sort_${s}`)}
            </label>
          ))}
        </div>
      </div>

      <button type="button" onClick={onReset} className="text-sm font-medium text-gold-deep underline underline-offset-4">{t('reset')}</button>
    </div>
  )
}

/** Shared by the Shop page and every category page. */
export default function ProductListing({ fixedCategory = null, title, subtitle, banner }) {
  const { t, tr } = useStore()
  const [params, setParams] = useSearchParams()
  const [sheet, setSheet] = useState(false)
  useLockBody(sheet)
  useEscape(() => setSheet(false), sheet)

  const q = params.get('q') || ''
  const cat = fixedCategory || params.get('cat') || 'all'
  const sortParam = params.get('sort')
  const sort = SORTS.includes(sortParam) ? sortParam : 'newest'
  const min = Math.max(0, Number(params.get('min')) || 0)
  const max = Math.min(PRICE_MAX, Number(params.get('max')) || PRICE_MAX)

  const setParam = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => {
      if (v === '' || v == null) next.delete(k)
      else next.set(k, String(v))
    })
    setParams(next, { replace: true })
  }
  const reset = () => setParams(new URLSearchParams(), { replace: true })

  const items = useMemo(() => {
    const nq = normalize(q)
    const list = PRODUCTS.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false
      if (p.price < min || p.price > max) return false
      if (!nq) return true
      const category = CATEGORIES.find((c) => c.slug === p.category)
      const hay = normalize([p.name.ar, p.name.en, p.desc.ar, p.desc.en, category.name.ar, category.name.en, p.category].join(' '))
      return nq.split(/\s+/).every((w) => hay.includes(w))
    })
    const sorters = {
      newest: (a, b) => b.created.localeCompare(a.created),
      popular: (a, b) => b.popularity - a.popularity,
      price_asc: (a, b) => a.price - b.price,
      price_desc: (a, b) => b.price - a.price,
    }
    return list.sort(sorters[sort])
  }, [q, cat, min, max, sort])

  const panelProps = {
    cat, fixedCategory, min, max, sort,
    setCat: (v) => setParam({ cat: v === 'all' ? '' : v }),
    setPrice: (lo, hi) => setParam({ min: lo <= 0 ? '' : lo, max: hi >= PRICE_MAX ? '' : hi }),
    setSort: (v) => setParam({ sort: v === 'newest' ? '' : v }),
    onReset: () => (fixedCategory ? setParams(new URLSearchParams(), { replace: true }) : reset()),
  }
  const activeFilters = (q ? 1 : 0) + (cat !== 'all' && !fixedCategory ? 1 : 0) + (min > 0 || max < PRICE_MAX ? 1 : 0)

  return (
    <div>
      {banner ? (
        <section className="relative overflow-hidden">
          <img src={banner} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/45 to-cocoa/25" />
          <div className="container-x relative py-14 text-center text-ivory sm:py-20">
            <h1 className="text-4xl font-semibold sm:text-6xl">{title}</h1>
            <p className="mx-auto mt-3 max-w-xl text-ivory/85 sm:text-lg">{subtitle}</p>
          </div>
        </section>
      ) : (
        <section className="container-x pb-4 pt-10 text-center sm:pt-14">
          <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
          <p className="mt-2 text-cocoa-soft">{subtitle}</p>
        </section>
      )}

      <div className="container-x pt-6 sm:pt-8">
        {/* category chips (mobile + desktop quick switch) */}
        <div className="no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
          {(() => {
            const base = 'shrink-0 rounded-full border px-5 py-2.5 text-sm transition'
            const on = 'border-cocoa bg-cocoa text-ivory'
            const off = 'border-gold/40 bg-white/50 text-cocoa hover:bg-champagne'
            if (fixedCategory) {
              return (
                <>
                  <Link to="/shop" className={`${base} ${off}`}>{t('all_categories')}</Link>
                  {CATEGORIES.map((c) => (
                    <Link key={c.slug} to={`/category/${c.slug}`} className={`${base} ${c.slug === fixedCategory ? on : off}`}>{tr(c.name)}</Link>
                  ))}
                </>
              )
            }
            return (
              <>
                <button type="button" onClick={() => panelProps.setCat('all')} className={`${base} ${cat === 'all' ? on : off}`}>{t('all_categories')}</button>
                {CATEGORIES.map((c) => (
                  <button key={c.slug} type="button" onClick={() => panelProps.setCat(c.slug)} className={`${base} ${cat === c.slug ? on : off}`}>{tr(c.name)}</button>
                ))}
              </>
            )
          })()}
        </div>

        {/* toolbar */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <div className="relative min-w-0 flex-1 basis-full sm:basis-auto">
            <Search className="pointer-events-none absolute start-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-cocoa-light" />
            <input
              type="search"
              value={q}
              onChange={(e) => setParam({ q: e.target.value })}
              placeholder={t('search_placeholder')}
              aria-label={t('nav_search')}
              className="field ps-11"
            />
          </div>
          <button type="button" onClick={() => setSheet(true)} className="btn-soft relative shrink-0 lg:hidden">
            <SlidersHorizontal className="h-4 w-4" />
            {t('filter')}
            {activeFilters > 0 && <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-cocoa px-1 text-[11px] text-ivory">{activeFilters}</span>}
          </button>
          <select
            value={sort}
            onChange={(e) => panelProps.setSort(e.target.value)}
            aria-label={t('sort')}
            className="field w-auto min-w-[10.5rem] shrink-0 flex-1 sm:flex-none"
          >
            {SORTS.map((s) => <option key={s} value={s}>{t(`sort_${s}`)}</option>)}
          </select>
          <p className="hidden text-sm text-cocoa-soft sm:block" aria-live="polite">{t('results_count', { n: items.length })}</p>
        </div>
        {q && (
          <p className="mb-5 flex flex-wrap items-center gap-2 text-sm text-cocoa-soft">
            {t('search_results_for')} <strong className="text-cocoa">“{q}”</strong>
            <button type="button" onClick={() => setParam({ q: '' })} className="inline-flex items-center gap-1 rounded-full border border-gold/40 px-2.5 py-1 hover:bg-champagne">
              <X className="h-3 w-3" /> {t('reset')}
            </button>
          </p>
        )}

        <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <div className="card-surface sticky top-28 p-6">
              <FilterPanel {...panelProps} />
            </div>
          </aside>

          <div>
            {items.length ? (
              <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
                {items.map((p, idx) => (
                  <Reveal key={p.id} delay={(idx % 3) * 0.06} y={16} className="h-full">
                    <ProductCard product={p} priority={idx < 4} />
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="card-surface mx-auto max-w-md px-6 py-14 text-center">
                <Search className="mx-auto h-10 w-10 text-gold" strokeWidth={1.3} />
                <h2 className="mt-4 text-2xl font-semibold">{t('no_results')}</h2>
                <p className="mt-2 text-cocoa-soft">{t('no_results_s')}</p>
                <button type="button" onClick={panelProps.onReset} className="btn-outline mt-6">{t('reset')}</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* mobile filter sheet */}
      <AnimatePresence>
        {sheet && (
          <div className="fixed inset-0 z-[65] lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-cocoa/45" onClick={() => setSheet(false)} />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'tween', duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col rounded-t-[1.75rem] bg-ivory shadow-soft"
              role="dialog"
              aria-modal="true"
              aria-label={t('filters')}
            >
              <div className="flex items-center justify-between px-5 pb-2 pt-5">
                <h2 className="text-2xl font-semibold">{t('filters')}</h2>
                <button type="button" onClick={() => setSheet(false)} aria-label={t('close')} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-champagne"><X className="h-6 w-6" /></button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 pb-4 pt-3">
                <FilterPanel {...panelProps} />
              </div>
              <div className="border-t border-gold/20 p-4 pb-safe">
                <button type="button" onClick={() => setSheet(false)} className="btn-solid w-full">{t('apply')} ({items.length})</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
