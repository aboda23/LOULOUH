import { Link } from 'react-router-dom'
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Logo from './Logo'
import { CATEGORIES } from '../data/products'
import { useStore } from '../context/StoreContext'
import { INSTAGRAM_URL, WHATSAPP_URL } from '../constants'

export default function Footer() {
  const { t, tr, toggleLang } = useStore()
  const col = 'text-sm text-cocoa-soft transition hover:text-gold-deep'
  const head = 'mb-4 font-display text-lg font-semibold text-cocoa'

  return (
    <footer className="mt-20 border-t border-gold/25 bg-champagne/70 pb-24 pt-14 md:pb-8">
      <div className="container-x">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col items-center text-center sm:items-start sm:text-start">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cocoa-soft">{t('foot_about')}</p>
            <div className="mt-5 flex gap-2">
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 transition hover:bg-cocoa hover:text-ivory">
                <Instagram className="h-5 w-5" />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 transition hover:bg-cocoa hover:text-ivory">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="text-center sm:text-start">
            <h3 className={head}>{t('nav_categories')}</h3>
            <ul className="space-y-2.5">
              {CATEGORIES.map((c) => (
                <li key={c.slug}><Link to={`/category/${c.slug}`} className={col}>{tr(c.name)}</Link></li>
              ))}
            </ul>
          </div>

          <div className="text-center sm:text-start">
            <h3 className={head}>{t('foot_links')}</h3>
            <ul className="space-y-2.5">
              <li><Link to="/" className={col}>{t('nav_home')}</Link></li>
              <li><Link to="/shop" className={col}>{t('nav_all')}</Link></li>
              <li><Link to="/about" className={col}>{t('nav_about')}</Link></li>
              <li><Link to="/contact" className={col}>{t('nav_contact')}</Link></li>
              <li><Link to="/wishlist" className={col}>{t('nav_wishlist')}</Link></li>
            </ul>
          </div>

          <div className="text-center sm:text-start">
            <h3 className={head}>{t('foot_help')}</h3>
            <ul className="space-y-3 text-sm text-cocoa-soft">
              <li className="flex items-center justify-center gap-2.5 sm:justify-start"><MapPin className="h-4 w-4 shrink-0 text-gold-deep" />{t('contact_address')}</li>
              <li className="flex items-center justify-center gap-2.5 sm:justify-start"><Phone className="h-4 w-4 shrink-0 text-gold-deep" /><span dir="ltr">{t('contact_phone')}</span></li>
              <li className="flex items-center justify-center gap-2.5 sm:justify-start"><Mail className="h-4 w-4 shrink-0 text-gold-deep" />{t('contact_email')}</li>
              <li className="flex items-center justify-center gap-2.5 sm:justify-start"><Clock className="h-4 w-4 shrink-0 text-gold-deep" />{t('contact_hours')}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gold/25 pt-6 text-xs text-cocoa-light sm:flex-row">
          <p>© 2026 {t('brandEn')} — {t('foot_rights')}</p>
          <p>{t('foot_demo')}</p>
          <button type="button" onClick={toggleLang} className="rounded-full border border-gold/40 px-3.5 py-1.5 text-cocoa hover:bg-white/60">
            {t('lang_switch')}
          </button>
        </div>
      </div>
    </footer>
  )
}
