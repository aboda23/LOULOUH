import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import Logo from './Logo'
import { CATEGORIES } from '../data/products'
import { useStore } from '../context/StoreContext'
import { useEscape, useLockBody } from '../hooks'

const SUGGESTIONS = [
  { ar: 'خاتم', en: 'ring' },
  { ar: 'ألماس', en: 'diamond' },
  { ar: 'ذهب وردي', en: 'rose' },
  { ar: 'طقم', en: 'set' },
]

function IconButton({ children, label, onClick, to, className = '' }) {
  const cls = `relative flex h-11 w-11 items-center justify-center rounded-full text-cocoa transition hover:bg-white/60 active:scale-95 ${className}`
  if (to) return <Link to={to} aria-label={label} className={cls}>{children}</Link>
  return <button type="button" onClick={onClick} aria-label={label} className={cls}>{children}</button>
}

function Badge({ n }) {
  if (!n) return null
  return (
    <span className="absolute end-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-cocoa px-1 text-[10px] font-semibold leading-none text-ivory">
      {n}
    </span>
  )
}

export default function Header() {
  const { t, tr, isAr, lang, toggleLang, cartCount, wishlist } = useStore()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [pathname])
  useLockBody(menuOpen)
  useEscape(() => { setMenuOpen(false); setSearchOpen(false) }, menuOpen || searchOpen)

  const submitSearch = (e, term) => {
    e?.preventDefault()
    const value = (term ?? q).trim()
    if (!value) return
    setSearchOpen(false)
    setQ('')
    navigate(`/shop?q=${encodeURIComponent(value)}`)
  }

  const linkCls = ({ isActive }) =>
    `relative py-2 text-[15px] transition-colors hover:text-gold-deep ${
      isActive ? 'text-cocoa after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-cocoa' : 'text-cocoa-soft'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-champagne/85 backdrop-blur-md">
      <div className="container-x grid h-[68px] grid-cols-[1fr_auto_1fr] items-center md:h-[88px]">
        {/* start side */}
        <div className="flex items-center gap-1">
          <IconButton label={t('nav_menu')} onClick={() => setMenuOpen(true)} className="md:hidden">
            <Menu className="h-6 w-6" />
          </IconButton>
          <nav className="hidden items-center gap-8 md:flex" aria-label="main">
            <NavLink to="/" end className={linkCls}>{t('nav_home')}</NavLink>
            <div className="group relative">
              <NavLink to="/shop" className={(s) => `${linkCls(s)} inline-flex items-center gap-1`}>
                {t('nav_shop')}
                <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
              </NavLink>
              <div className="invisible absolute start-0 top-full z-10 w-56 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <div className="overflow-hidden rounded-2xl border border-gold/25 bg-ivory p-2 shadow-soft">
                  <Link to="/shop" className="block rounded-xl px-4 py-2.5 text-sm text-cocoa hover:bg-champagne">{t('nav_all')}</Link>
                  {CATEGORIES.map((c) => (
                    <Link key={c.slug} to={`/category/${c.slug}`} className="block rounded-xl px-4 py-2.5 text-sm text-cocoa hover:bg-champagne">
                      {tr(c.name)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <NavLink to="/about" className={linkCls}>{t('nav_about')}</NavLink>
            <NavLink to="/contact" className={linkCls}>{t('nav_contact')}</NavLink>
          </nav>
        </div>

        <Logo />

        {/* end side */}
        <div className="flex items-center justify-end gap-0.5">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
            className="me-1 hidden h-9 items-center rounded-full border border-gold/40 px-3.5 text-xs font-medium tracking-wide text-cocoa transition hover:bg-white/60 sm:flex"
          >
            {t('lang_switch')}
          </button>
          <IconButton label={t('nav_search')} onClick={() => setSearchOpen((v) => !v)}>
            {searchOpen ? <X className="h-[22px] w-[22px]" /> : <Search className="h-[22px] w-[22px]" />}
          </IconButton>
          <IconButton label={t('nav_wishlist')} to="/wishlist" className="hidden md:flex">
            <Heart className="h-[22px] w-[22px]" />
            <Badge n={wishlist.length} />
          </IconButton>
          <IconButton label={t('nav_cart')} to="/cart">
            <ShoppingBag className="h-[22px] w-[22px]" />
            <Badge n={cartCount} />
          </IconButton>
        </div>
      </div>

      {/* search panel */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-x-0 top-full border-b border-gold/20 bg-ivory/95 shadow-soft backdrop-blur-md"
          >
            <div className="container-x py-5">
              <form onSubmit={submitSearch} className="mx-auto flex max-w-2xl items-center gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cocoa-light" />
                  <input
                    autoFocus
                    type="search"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={t('search_placeholder')}
                    className="field ps-12"
                    aria-label={t('nav_search')}
                  />
                </div>
                <button type="submit" className="btn-solid px-6">{t('search_go')}</button>
              </form>
              <div className="mx-auto mt-3 flex max-w-2xl flex-wrap items-center gap-2 text-sm">
                <span className="text-cocoa-light">{t('search_suggest')}:</span>
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s.en}
                    type="button"
                    onClick={() => submitSearch(null, s[lang])}
                    className="rounded-full border border-gold/40 bg-champagne/60 px-3.5 py-1.5 text-cocoa transition hover:bg-champagne-deep"
                  >
                    {s[lang]}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-[60] md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-cocoa/45 backdrop-blur-[2px]"
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: isAr ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: isAr ? '100%' : '-100%' }}
              transition={{ type: 'tween', duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 start-0 flex w-[86%] max-w-sm flex-col bg-ivory shadow-soft"
              role="dialog"
              aria-modal="true"
              aria-label={t('nav_menu')}
            >
              <div className="flex items-center justify-between border-b border-gold/20 px-5 py-4">
                <Logo compact onClick={() => setMenuOpen(false)} />
                <button type="button" onClick={() => setMenuOpen(false)} aria-label={t('close')} className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-champagne">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-5 py-4">
                {[
                  ['/', t('nav_home')],
                  ['/shop', t('nav_all')],
                  ['/about', t('nav_about')],
                  ['/contact', t('nav_contact')],
                  ['/wishlist', t('nav_wishlist')],
                ].map(([to, label]) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between border-b border-gold/15 py-4 text-lg ${isActive ? 'font-semibold text-gold-deep' : 'text-cocoa'}`
                    }
                  >
                    {label}
                    <ArrowRight className="h-4 w-4 text-gold rtl:rotate-180" />
                  </NavLink>
                ))}

                <p className="mb-3 mt-7 text-xs font-medium uppercase tracking-[0.2em] text-cocoa-light">{t('nav_categories')}</p>
                <div className="grid grid-cols-2 gap-3">
                  {CATEGORIES.map((c) => (
                    <Link key={c.slug} to={`/category/${c.slug}`} className="group relative overflow-hidden rounded-xl">
                      <img src={c.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                      <span className="absolute inset-0 bg-gradient-to-t from-cocoa/75 via-cocoa/10 to-transparent" />
                      <span className="absolute inset-x-0 bottom-0 p-2.5 text-center text-sm font-medium text-white">{tr(c.name)}</span>
                    </Link>
                  ))}
                </div>
              </nav>

              <div className="border-t border-gold/20 p-5 pb-safe">
                <button type="button" onClick={toggleLang} className="btn-outline w-full">{t('lang_switch')}</button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  )
}
