import { Link } from 'react-router-dom'
import { ArrowRight, Gem, Heart, Sparkles, Hammer } from 'lucide-react'
import Reveal from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import { useStore } from '../context/StoreContext'

export default function About() {
  const { t } = useStore()
  const values = [
    { Icon: Hammer, t: t('val1_t'), s: t('val1_s') },
    { Icon: Gem, t: t('val2_t'), s: t('val2_s') },
    { Icon: Sparkles, t: t('val3_t'), s: t('val3_s') },
    { Icon: Heart, t: t('val4_t'), s: t('val4_s') },
  ]
  const palette = [
    { c: '#FCF7F1', n: { ar: 'عاجي', en: 'Ivory' } },
    { c: '#F6E6D8', n: { ar: 'شامبين', en: 'Champagne' } },
    { c: '#E4CDB7', n: { ar: 'بيج دافئ', en: 'Warm beige' } },
    { c: '#C4976B', n: { ar: 'ذهبي ناعم', en: 'Soft gold' } },
    { c: '#4A2E22', n: { ar: 'بني داكن', en: 'Dark brown' } },
  ]
  const { tr } = useStore()

  return (
    <div>
      <section className="relative overflow-hidden">
        <img src="images/hero-2.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa/85 via-cocoa/50 to-cocoa/30" />
        <div className="container-x relative py-20 text-center text-ivory sm:py-28">
          <p className="mb-3 text-xs tracking-[0.35em] text-gold-soft">LOULOUH</p>
          <h1 className="text-5xl font-semibold sm:text-7xl">{t('about_title')}</h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ivory/90 sm:text-2xl">{t('about_lead')}</p>
        </div>
      </section>

      <section className="container-x py-14 sm:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal className="relative mx-auto w-full max-w-md">
            <div className="absolute -bottom-4 -start-4 h-full w-full rounded-[2rem] border border-gold/60" aria-hidden="true" />
            <img src="images/editorial-1.jpg" alt="" loading="lazy" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft" />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-3xl font-semibold sm:text-4xl">{t('sec_story')}</h2>
            <div className="mt-5 space-y-4 leading-8 text-cocoa-soft">
              <p>{t('about_p1')}</p>
              <p>{t('about_p2')}</p>
              <p>{t('about_p3')}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-champagne/60 py-14 sm:py-20">
        <div className="container-x">
          <SectionTitle title={t('identity')} />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {values.map(({ Icon, t: title, s }, idx) => (
              <Reveal key={title} delay={idx * 0.08} className="h-full">
                <div className="card-surface h-full p-5 text-center sm:p-7">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-champagne-deep/70"><Icon className="h-7 w-7 text-gold-deep" strokeWidth={1.4} /></span>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-cocoa-soft">{s}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="mx-auto flex max-w-2xl overflow-hidden rounded-2xl border border-gold/30 shadow-card">
              {palette.map((p) => (
                <div key={p.c} className="flex h-24 flex-1 items-end justify-center pb-2 text-[11px] sm:h-28 sm:text-xs" style={{ background: p.c, color: p.c === '#4A2E22' ? '#FCF7F1' : '#4A2E22' }}>
                  {tr(p.n)}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x py-14 sm:py-20">
        <div className="grid grid-cols-3 gap-3 sm:gap-6">
          {['editorial-2', 'editorial-3', 'editorial-1'].map((n, idx) => (
            <Reveal key={n} delay={idx * 0.1} className={idx === 1 ? 'mt-8 sm:mt-14' : ''}>
              <img src={`images/${n}.jpg`} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover shadow-card sm:rounded-3xl" />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/shop" className="btn-solid">
            {t('continue_shopping')} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
      </section>
    </div>
  )
}
