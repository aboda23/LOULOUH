import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Gift, Heart, ShieldCheck, ShoppingBag, Truck, ZoomIn } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import QtySelector from '../components/QtySelector'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import NotFound from './NotFound'
import { METALS, PRODUCTS, getCategory, getProduct } from '../data/products'
import { useStore } from '../context/StoreContext'

function Gallery({ images, alt }) {
  const { t, isAr } = useStore()
  const [idx, setIdx] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [pos, setPos] = useState({ x: 50, y: 50 })
  const box = useRef(null)
  const pointerType = useRef('mouse')
  const touchStartX = useRef(null)

  useEffect(() => { setIdx(0); setZoom(false) }, [images])

  const move = (cx, cy) => {
    const r = box.current?.getBoundingClientRect()
    if (!r) return
    setPos({
      x: Math.min(100, Math.max(0, ((cx - r.left) / r.width) * 100)),
      y: Math.min(100, Math.max(0, ((cy - r.top) / r.height) * 100)),
    })
  }
  const go = (d) => { setZoom(false); setIdx((v) => (v + d + images.length) % images.length) }

  const onTouchEnd = (e) => {
    if (zoom || touchStartX.current == null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    const dir = isAr ? -1 : 1 // RTL galleries advance on a left-to-right swipe
    if (dx * dir < -50) go(1)
    else if (dx * dir > 50) go(-1)
  }

  return (
    <div className="flex flex-col gap-3 lg:flex-row-reverse">
      <div className="relative flex-1">
        <div
          ref={box}
          className={`relative aspect-[4/5] overflow-hidden rounded-3xl bg-champagne shadow-card ${zoom ? 'touch-none cursor-zoom-out' : 'touch-pan-y cursor-zoom-in'}`}
          onPointerDown={(e) => { pointerType.current = e.pointerType }}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') setZoom(true) }}
          onPointerLeave={(e) => { if (e.pointerType === 'mouse') setZoom(false) }}
          onPointerMove={(e) => { if (zoom && e.pointerType === 'mouse') move(e.clientX, e.clientY) }}
          onClick={(e) => {
            if (pointerType.current === 'mouse') return
            move(e.clientX, e.clientY)
            setZoom((z) => !z)
          }}
          onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX }}
          onTouchMove={(e) => { if (zoom) move(e.touches[0].clientX, e.touches[0].clientY) }}
          onTouchEnd={onTouchEnd}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.img
              key={images[idx]}
              src={images[idx]}
              alt={alt}
              draggable={false}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 h-full w-full object-cover"
              style={{
                transform: zoom ? 'scale(2.2)' : 'scale(1)',
                transformOrigin: `${pos.x}% ${pos.y}%`,
                transition: 'transform .25s ease-out',
              }}
            />
          </AnimatePresence>

          {!zoom && (
            <span className="pointer-events-none absolute bottom-3 start-3 flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1.5 text-xs text-cocoa backdrop-blur">
              <ZoomIn className="h-3.5 w-3.5" />
              <span className="lg:hidden">{t('zoom_hint')}</span>
              <span className="hidden lg:inline">{t('zoom_hint_hover')}</span>
            </span>
          )}
        </div>

        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={t('hero_prev')} className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow-card backdrop-blur transition hover:bg-white">
              <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={t('hero_next')} className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 shadow-card backdrop-blur transition hover:bg-white">
              <ChevronRight className="h-5 w-5 rtl:rotate-180" />
            </button>
            <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5 lg:hidden">
              {images.map((s, i) => (
                <span key={s} className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-5 bg-cocoa' : 'w-1.5 bg-cocoa/35'}`} />
              ))}
            </div>
          </>
        )}
      </div>

      {/* thumbnails */}
      <div className="flex gap-2.5 lg:w-[88px] lg:flex-col">
        {images.map((s, i) => (
          <button
            key={s}
            type="button"
            onClick={() => { setIdx(i); setZoom(false) }}
            aria-label={`${i + 1}`}
            aria-current={i === idx}
            className={`aspect-[4/5] w-[72px] overflow-hidden rounded-xl border-2 transition lg:w-full ${i === idx ? 'border-gold-deep' : 'border-transparent opacity-70 hover:opacity-100'}`}
          >
            <img src={s} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function ProductDetails() {
  const { id } = useParams()
  const product = getProduct(id)
  if (!product) return <NotFound />
  return <Details key={product.id} product={product} />
}

function Details({ product }) {
  const { t, tr, lang, money, addToCart, isWished, toggleWishlist } = useStore()
  const navigate = useNavigate()
  const category = getCategory(product.category)
  const [qty, setQty] = useState(1)
  const [metal, setMetal] = useState('yellow')
  const [size, setSize] = useState(null)
  const [sizeError, setSizeError] = useState(false)
  const [justAdded, setJustAdded] = useState(false)
  const needsSize = product.sizes.length > 0
  const wished = isWished(product.id)

  const sizeLabel = { ring: t('size_ring'), bracelet: t('size_bracelet'), necklace: t('size_necklace') }[product.sizeKind]
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0

  const related = useMemo(() => {
    const same = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id)
    const rest = PRODUCTS.filter((p) => p.category !== product.category).sort((a, b) => b.popularity - a.popularity)
    return [...same, ...rest].slice(0, 4)
  }, [product])

  const add = (goCheckout = false) => {
    if (needsSize && !size) {
      setSizeError(true)
      document.getElementById('size-picker')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return false
    }
    addToCart(product, { qty, size, metal, silent: goCheckout })
    if (goCheckout) navigate('/checkout')
    else {
      setJustAdded(true)
      setTimeout(() => setJustAdded(false), 1800)
    }
    return true
  }

  return (
    <div className="pb-28 lg:pb-0">
      <div className="container-x pt-5 sm:pt-8">
        <nav className="mb-5 flex flex-wrap items-center gap-2 text-sm text-cocoa-light" aria-label="breadcrumb">
          <Link to="/" className="hover:text-gold-deep">{t('breadcrumb_home')}</Link>
          <span>/</span>
          <Link to={`/category/${category.slug}`} className="hover:text-gold-deep">{tr(category.name)}</Link>
          <span>/</span>
          <span className="text-cocoa">{tr(product.name)}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <Reveal y={12}><Gallery images={product.images} alt={tr(product.name)} /></Reveal>

          <Reveal y={12} delay={0.08}>
            <div className="lg:sticky lg:top-28">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-gold/40 px-3 py-1 text-xs text-cocoa-soft">{tr(category.name)}</span>
                {product.isNew && <span className="rounded-full bg-gold px-3 py-1 text-xs text-white">{t('new_tag')}</span>}
                {product.bestSeller && <span className="rounded-full bg-cocoa px-3 py-1 text-xs text-ivory">{t('best_tag')}</span>}
              </div>

              <h1 className="text-3xl font-semibold leading-tight sm:text-5xl">{tr(product.name)}</h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-3">
                <span className="text-3xl font-semibold text-gold-deep">{money(product.price)}</span>
                {product.oldPrice && (
                  <>
                    <span className="text-lg text-cocoa-light line-through">{money(product.oldPrice)}</span>
                    <span className="rounded-full bg-cocoa px-2.5 py-0.5 text-xs text-ivory">-{discount}%</span>
                  </>
                )}
              </div>
              <p className="mt-1 text-sm text-green-700">● {t('in_stock')}</p>

              <p className="mt-5 leading-8 text-cocoa-soft">{tr(product.desc)}</p>

              {/* metal */}
              <div className="mt-7">
                <p className="mb-3 text-sm font-medium">
                  {t('metal')}: <span className="font-normal text-cocoa-soft">{tr(METALS.find((m) => m.id === metal).name)}</span>
                </p>
                <div className="flex gap-3">
                  {METALS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMetal(m.id)}
                      aria-label={tr(m.name)}
                      aria-pressed={metal === m.id}
                      className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition ${metal === m.id ? 'border-gold-deep' : 'border-transparent'}`}
                    >
                      <span className="h-7 w-7 rounded-full shadow-inner ring-1 ring-black/10" style={{ background: `radial-gradient(circle at 30% 30%, #fff8, ${m.hex} 55%)` }} />
                    </button>
                  ))}
                </div>
              </div>

              {/* sizes */}
              {needsSize && (
                <div className="mt-6" id="size-picker">
                  <p className="mb-3 text-sm font-medium">{sizeLabel}</p>
                  <div className="flex flex-wrap gap-2.5">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => { setSize(s); setSizeError(false) }}
                        aria-pressed={size === s}
                        className={`h-11 min-w-[48px] rounded-full border px-4 text-sm font-medium transition ${
                          size === s ? 'border-cocoa bg-cocoa text-ivory' : 'border-gold/45 bg-white/60 text-cocoa hover:bg-champagne'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {sizeError && <p className="mt-2 text-sm text-red-600" role="alert">{t('pick_size')}</p>}
                </div>
              )}

              {/* qty + actions (desktop) */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div>
                  <p className="mb-2 text-sm font-medium">{t('quantity')}</p>
                  <QtySelector value={qty} onChange={(v) => setQty(Math.min(10, Math.max(1, v)))} />
                </div>
              </div>

              <div className="mt-6 hidden items-center gap-3 lg:flex">
                <button type="button" onClick={() => add(false)} className="btn-solid flex-1">
                  <ShoppingBag className="h-5 w-5" />
                  {justAdded ? t('added') : t('add_to_cart')}
                </button>
                <button type="button" onClick={() => add(true)} className="btn-outline flex-1">{t('buy_now')}</button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={wished ? t('remove_from_wishlist') : t('add_to_wishlist')}
                  aria-pressed={wished}
                  className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border border-cocoa/70 transition hover:bg-champagne"
                >
                  <Heart className={`h-5 w-5 ${wished ? 'fill-gold-deep text-gold-deep' : ''}`} />
                </button>
              </div>

              {/* details */}
              <div className="mt-8 rounded-2xl border border-gold/25 bg-white/40 p-5">
                <h2 className="mb-3 text-xl font-semibold">{t('details')}</h2>
                <ul className="space-y-2 text-sm text-cocoa-soft">
                  {product.details[lang].map((d) => (
                    <li key={d} className="flex items-start gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />{d}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs text-cocoa-soft">
                <div className="flex flex-col items-center gap-1.5"><Truck className="h-5 w-5 text-gold-deep" strokeWidth={1.4} />{t('trust_ship_t')}</div>
                <div className="flex flex-col items-center gap-1.5"><ShieldCheck className="h-5 w-5 text-gold-deep" strokeWidth={1.4} />{t('trust_pay_t')}</div>
                <div className="flex flex-col items-center gap-1.5"><Gift className="h-5 w-5 text-gold-deep" strokeWidth={1.4} />{t('promo2_title')}</div>
              </div>
            </div>
          </Reveal>
        </div>

        <section className="mt-16 sm:mt-24">
          <SectionTitle title={t('related')} />
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      </div>

      {/* mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-ivory/95 px-4 pb-safe pt-3 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3 pb-1">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wished ? t('remove_from_wishlist') : t('add_to_wishlist')}
            aria-pressed={wished}
            className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-full border border-cocoa/60"
          >
            <Heart className={`h-5 w-5 ${wished ? 'fill-gold-deep text-gold-deep' : ''}`} />
          </button>
          <button type="button" onClick={() => add(false)} className="btn-solid flex-1">
            <ShoppingBag className="h-5 w-5" />
            {justAdded ? t('added') : `${t('add_to_cart')} · ${money(product.price * qty)}`}
          </button>
        </div>
      </div>
    </div>
  )
}
