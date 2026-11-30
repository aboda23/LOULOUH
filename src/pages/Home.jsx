import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Gem, Gift, Quote, ShieldCheck, Star, Truck } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import Reveal from '../components/Reveal'
import SectionTitle, { Diamond } from '../components/SectionTitle'
import { CATEGORIES, FREE_SHIPPING_FROM, PRODUCTS } from '../data/products'
import { useStore } from '../context/StoreContext'

const SLIDES = [
  { img: 'images/hero-1.jpg', title: 'hero1_title', sub: 'hero1_sub', to: '/shop', pos: 'object-[62%_25%]', big: true },
  { img: 'images/hero-2.jpg', title: 'hero2_title', sub: 'hero2_sub', to: '/category/necklaces', pos: 'object-[50%_40%]' },
  { img: 'images/hero-3.jpg', title: 'hero3_title', sub: 'hero3_sub', to: '/category/rings', pos: 'object-[50%_35%]' },
]

function HeroSlider() {
  const { t } = useStore()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const n = SLIDES.length

  useEffect(() => {
    if (paused) return undefined
    const id = setInterval(() => setI((v) => (v + 1) % n), 6500)
    return () => clearInterval(id)
  }, [paused, n, i])

  const go = (d) => setI((v) => (v + d + n) % n)

  return (
    <section
      className="relative h-[560px] overflow-hidden bg-gradient-to-br from-champagne via-[#F2DCCB] to-champagne-deep sm:h-[600px] lg:h-[660px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="LOULOUH"
    >
      {SLIDES.map((s, idx) => {
        const active = idx === i
        return (
          <div
            key={s.img}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-1000 ${active ? 'z-10 opacity-100' : 'pointer-events-none opacity-0'}`}
          >
            <div className="relative h-full md:grid md:grid-cols-[1.5fr_1fr]">
              {/* image */}
              <div className="absolute inset-0 md:relative md:inset-auto">
                <img
                  src={s.img}
                  alt=""
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchpriority={idx === 0 ? 'high' : undefined}
                  className={`h-full w-full object-cover ${s.pos} md:[mask-image:linear-gradient(to_right,transparent,black_26%)] md:ltr:[mask-image:linear-gradient(to_left,transparent,black_26%)] ${
                    active ? 'scale-100' : 'scale-105'
                  } transition-transform duration-[6500ms] ease-out`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-champagne via-champagne/55 to-transparent md:hidden" />
              </div>

              {/* copy */}
              <div className="relative z-10 flex h-full flex-col items-center justify-end px-6 pb-24 text-center md:justify-center md:pb-0 md:ps-4 lg:ps-10">
                <div className={`transition-all delay-300 duration-1000 ${active ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}>
                  {s.big ? (
                    <h1 className="flex items-start justify-center gap-1 text-[76px] font-semibold leading-none text-cocoa sm:text-[96px] lg:text-[120px]" style={{ fontFamily: "'El Messiri', serif" }}>
                      {t(s.title)}
                      <svg viewBox="0 0 40 40" className="mt-1 h-8 w-8 text-gold sm:h-12 sm:w-12" fill="currentColor" aria-hidden="true">
                        <path d="M20 0 C21.5 12 28 18.5 40 20 C28 21.5 21.5 28 20 40 C18.5 28 12 21.5 0 20 C12 18.5 18.5 12 20 0Z" />
                      </svg>
                    </h1>
                  ) : (
                    <h2 className="text-[44px] font-semibold leading-tight text-cocoa sm:text-6xl lg:text-7xl">{t(s.title)}</h2>
                  )}
                  <p className="mt-3 text-xl text-cocoa-soft sm:text-2xl">{t(s.sub)}</p>
                  <div className="mx-auto mt-5 flex items-center justify-center gap-3 text-gold">
                    <span className="h-px w-16 bg-gold/70 sm:w-24" />
                    <Diamond />
                    <span className="h-px w-16 bg-gold/70 sm:w-24" />
                  </div>
                  <Link to={s.to} tabIndex={active ? 0 : -1} className="btn-outline mt-7 bg-white/30 backdrop-blur-sm">
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                    {t('hero_cta')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )
      })}

      {/* controls */}
      <div className="absolute inset-x-0 bottom-5 z-20 flex items-center justify-center gap-4 md:inset-x-auto md:bottom-8 md:end-0 md:w-[40%]">
        <button type="button" onClick={() => go(-1)} aria-label={t('hero_prev')} className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/50 bg-white/30 text-cocoa backdrop-blur transition hover:bg-cocoa hover:text-ivory">
          <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
        </button>
        <div className="flex items-center gap-2">
          {SLIDES.map((s, idx) => (
            <button
              key={s.img}
              type="button"
              onClick={() => setI(idx)}
              aria-label={`${idx + 1}`}
              aria-current={idx === i}
              className={`h-2 rounded-full transition-all duration-500 ${idx === i ? 'w-7 bg-cocoa' : 'w-2 bg-cocoa/35'}`}
            />
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label={t('hero_next')} className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/50 bg-white/30 text-cocoa backdrop-blur transition hover:bg-cocoa hover:text-ivory">
          <ChevronRight className="h-5 w-5 rtl:rotate-180" />
        </button>
      </div>
    </section>
  )
}

const TILE_CLS = [
  'col-span-1 aspect-[4/3] md:col-span-2 lg:col-span-1',
  'col-span-1 aspect-[4/3] md:col-span-2 lg:col-span-1',
  'col-span-1 aspect-[4/3] md:col-span-2 lg:col-span-1',
  'col-span-1 aspect-[4/3] md:col-span-3 md:aspect-[2/1] lg:col-span-1 lg:aspect-[4/3]',
  'col-span-2 aspect-[8/3] md:col-span-3 md:aspect-[2/1] lg:col-span-1 lg:aspect-[4/3]',
]

function CategoryTiles() {
  const { tr } = useStore()
  return (
    <section className="container-x -mt-px py-4 sm:py-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-6 lg:grid-cols-5">
        {CATEGORIES.map((c, idx) => (
          <Reveal key={c.slug} delay={idx * 0.06} className={TILE_CLS[idx]}>
            <Link to={`/category/${c.slug}`} className="group relative block h-full w-full overflow-hidden rounded-2xl border border-white/70 shadow-card">
              <img src={c.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/10 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 text-white sm:p-4">
                <span className="text-base font-medium sm:text-lg">{tr(c.name)}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/70 transition group-hover:bg-white group-hover:text-cocoa">
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function TrustBar() {
  const { t } = useStore()
  const items = [
    { Icon: ShieldCheck, title: t('trust_pay_t'), sub: t('trust_pay_s') },
    { Icon: Truck, title: t('trust_ship_t'), sub: t('trust_ship_s') },
    { Icon: Gem, title: t('trust_quality_t'), sub: t('trust_quality_s') },
  ]
  return (
    <section className="container-x py-6 sm:py-10">
      <div className="grid grid-cols-3 divide-x divide-gold/30 rtl:divide-x-reverse">
        {items.map(({ Icon, title, sub }) => (
          <div key={title} className="flex flex-col items-center gap-2 px-1.5 text-center sm:flex-row sm:justify-center sm:gap-4 sm:px-4 sm:text-start">
            <Icon className="h-7 w-7 shrink-0 text-cocoa sm:h-10 sm:w-10" strokeWidth={1.3} />
            <div>
              <p className="text-[13px] font-semibold leading-tight text-cocoa sm:text-base">{title}</p>
              <p className="mt-0.5 text-[11px] leading-tight text-cocoa-soft sm:text-sm">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Grid({ items }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
      {items.map((p, idx) => (
        <Reveal key={p.id} delay={(idx % 4) * 0.07} className="h-full">
          <ProductCard product={p} />
        </Reveal>
      ))}
    </div>
  )
}

function Collections() {
  const { t, tr } = useStore()
  const cols = [
    { img: 'images/editorial-1.jpg', to: '/category/sets', title: { ar: 'مجموعة العروس', en: 'The Bridal Edit' }, sub: { ar: 'أطقم تكتمل بها إطلالتك', en: 'Sets that complete your look' } },
    { img: 'images/editorial-2.jpg', to: '/category/earrings', title: { ar: 'لمعة الألماس', en: 'Diamond Glow' }, sub: { ar: 'أقراط تضيء وجهك', en: 'Earrings that light up your face' } },
    { img: 'images/editorial-3.jpg', to: '/category/rings', title: { ar: 'خواتم الخطوبة', en: 'Engagement Rings' }, sub: { ar: 'بداية أجمل الحكايات', en: 'The start of the loveliest stories' } },
  ]
  return (
    <section className="container-x py-10 sm:py-14">
      <SectionTitle title={t('sec_collections')} subtitle={t('sec_collections_s')} />
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0">
        {cols.map((c, idx) => (
          <Reveal key={c.to} delay={idx * 0.1} className="w-[78%] shrink-0 snap-center sm:w-auto">
            <Link to={c.to} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl shadow-card">
              <img src={c.img} alt="" loading="lazy" className="h-full w-full object-cover transition duration-[1200ms] group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-cocoa/85 via-cocoa/15 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-6 text-center text-white">
                <span className="block font-display text-3xl font-semibold">{tr(c.title)}</span>
                <span className="mt-1 block text-sm text-white/85">{tr(c.sub)}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 border-b border-white/70 pb-0.5 text-sm">
                  {t('shop_collection')} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </span>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Promo() {
  const { t, fmt } = useStore()
  return (
    <section className="container-x py-6 sm:py-10">
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <Link to="/category/sets" className="group relative flex min-h-[300px] items-center overflow-hidden rounded-3xl shadow-soft sm:min-h-[340px]">
            <img src="images/hero-3.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[1500ms] group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-l from-cocoa/90 via-cocoa/60 to-cocoa/10 ltr:bg-gradient-to-r" />
            <span className="relative max-w-md p-7 text-ivory sm:p-12">
              <span className="inline-block rounded-full border border-gold-soft/70 px-4 py-1 text-xs tracking-widest text-gold-soft">{t('promo_tag')}</span>
              <span className="mt-4 block font-display text-3xl font-semibold leading-snug sm:text-5xl">{t('promo_title')}</span>
              <span className="mt-3 block text-sm leading-relaxed text-ivory/85 sm:text-base">{t('promo_text')}</span>
              <span className="btn mt-6 bg-ivory text-cocoa group-hover:bg-gold-soft">
                {t('promo_cta')} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </span>
            </span>
          </Link>
        </Reveal>
        <div className="grid gap-4">
          <Reveal delay={0.08}>
            <div className="card-surface flex h-full items-center gap-4 p-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-champagne-deep/70"><Gift className="h-7 w-7 text-gold-deep" strokeWidth={1.4} /></span>
              <div>
                <h3 className="text-xl font-semibold">{t('promo2_title')}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cocoa-soft">{t('promo2_text')}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="card-surface flex h-full items-center gap-4 p-6">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-champagne-deep/70"><Truck className="h-7 w-7 text-gold-deep" strokeWidth={1.4} /></span>
              <div>
                <h3 className="text-xl font-semibold">{t('promo3_title')}</h3>
                <p className="mt-1 text-sm leading-relaxed text-cocoa-soft">{t('promo3_text', { amount: fmt(FREE_SHIPPING_FROM), cur: t('currency') })}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Story() {
  const { t } = useStore()
  return (
    <section className="container-x py-12 sm:py-20">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="absolute -bottom-4 -end-4 h-full w-full rounded-[2rem] border border-gold/60" aria-hidden="true" />
          <img src="images/editorial-1.jpg" alt="" loading="lazy" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft" />
        </Reveal>
        <Reveal delay={0.1} className="text-center md:text-start">
          <p className="mb-3 flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.3em] text-gold-deep md:justify-start">
            <span className="h-px w-8 bg-gold" /> LOULOUH
          </p>
          <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">{t('sec_story')}</h2>
          <p className="mt-5 leading-8 text-cocoa-soft">{t('story_text1')}</p>
          <p className="mt-3 leading-8 text-cocoa-soft">{t('story_text2')}</p>
          <Link to="/about" className="btn-outline mt-7">
            {t('story_cta')} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

function Testimonials() {
  const { t } = useStore()
  const list = [1, 2, 3].map((n) => ({ text: t(`test${n}`), name: t(`test${n}_n`), city: t(`test${n}_c`) }))
  return (
    <section className="container-x py-10 sm:py-14">
      <SectionTitle title={t('sec_testimonials')} subtitle={t('sec_testimonials_s')} />
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
        {list.map((r, idx) => (
          <Reveal key={r.name} delay={idx * 0.1} className="w-[84%] shrink-0 snap-center md:w-auto">
            <figure className="card-surface relative h-full p-7">
              <Quote className="absolute end-6 top-6 h-8 w-8 text-gold/40" />
              <div className="flex gap-0.5 text-gold" aria-label="5/5">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
              </div>
              <blockquote className="mt-4 leading-8 text-cocoa">{r.text}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne-deep font-display text-lg font-semibold text-cocoa">
                  {r.name.trim().charAt(0)}
                </span>
                <span>
                  <span className="block font-medium">{r.name}</span>
                  <span className="block text-sm text-cocoa-light">{r.city}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Newsletter() {
  const { t } = useStore()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | ok | error

  const submit = (e) => {
    e.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
    setStatus(valid ? 'ok' : 'error')
    if (valid) setEmail('')
  }

  return (
    <section className="container-x pb-6 pt-10 sm:pt-16">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-gradient-to-br from-champagne via-[#F4DFCF] to-champagne-deep px-6 py-12 text-center shadow-soft sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -start-16 -top-16 h-56 w-56 rounded-full bg-white/40 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-20 -end-10 h-64 w-64 rounded-full bg-gold/20 blur-3xl" aria-hidden="true" />
          <div className="relative mx-auto max-w-xl">
            <Diamond className="mb-4" />
            <h2 className="text-3xl font-semibold sm:text-4xl">{t('news_title')}</h2>
            <p className="mt-3 text-cocoa-soft">{t('news_text')}</p>
            <form onSubmit={submit} noValidate className="mt-7 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); setStatus('idle') }}
                placeholder={t('news_placeholder')}
                aria-label={t('news_placeholder')}
                aria-invalid={status === 'error'}
                className={`field flex-1 text-center sm:text-start ${status === 'error' ? 'field-error' : ''}`}
              />
              <button type="submit" className="btn-solid">{t('news_btn')}</button>
            </form>
            <p className={`mt-3 min-h-[1.5rem] text-sm ${status === 'ok' ? 'text-gold-deep' : 'text-red-600'}`} role="status">
              {status === 'ok' && t('news_ok')}
              {status === 'error' && t('news_err')}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  const { t } = useStore()
  const best = [...PRODUCTS].filter((p) => p.bestSeller).sort((a, b) => b.popularity - a.popularity).slice(0, 4)
  const fresh = [...PRODUCTS].filter((p) => p.isNew).sort((a, b) => b.created.localeCompare(a.created)).slice(0, 4)

  return (
    <>
      <HeroSlider />
      <CategoryTiles />
      <TrustBar />
      <section className="container-x py-8 sm:py-12">
        <SectionTitle title={t('sec_best')} to="/shop?sort=popular" />
        <Grid items={best} />
      </section>
      <Collections />
      <Promo />
      <section className="container-x py-8 sm:py-12">
        <SectionTitle title={t('sec_new')} subtitle={t('sec_new_s')} to="/shop?sort=newest" />
        <Grid items={fresh} />
      </section>
      <Story />
      <Testimonials />
      <Newsletter />
    </>
  )
}
