import { useState } from 'react'
import { Clock, Instagram, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import Reveal from '../components/Reveal'
import { useStore } from '../context/StoreContext'
import { INSTAGRAM_URL, WHATSAPP_URL } from '../constants'

export default function Contact() {
  const { t } = useStore()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const validate = (f) => {
    const e = {}
    if (f.name.trim().length < 2) e.name = t('err_required')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = t('err_email')
    if (f.message.trim().length < 5) e.message = t('err_message')
    return e
  }
  const set = (k) => (e) => {
    const next = { ...form, [k]: e.target.value }
    setForm(next)
    setSent(false)
    if (errors[k]) setErrors((p) => ({ ...p, [k]: validate(next)[k] }))
  }
  const submit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) {
      requestAnimationFrame(() => document.querySelector('[aria-invalid="true"]')?.focus())
      return
    }
    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }
  const err = (k) => ({ 'aria-invalid': errors[k] ? 'true' : undefined })
  const info = [
    { Icon: MapPin, label: t('contact_address') },
    { Icon: Phone, label: t('contact_phone'), ltr: true },
    { Icon: Mail, label: t('contact_email'), ltr: true },
    { Icon: Clock, label: t('contact_hours') },
  ]

  return (
    <div className="container-x py-10 sm:py-16">
      <div className="text-center">
        <h1 className="text-4xl font-semibold sm:text-6xl">{t('contact_title')}</h1>
        <p className="mx-auto mt-3 max-w-lg text-cocoa-soft">{t('contact_lead')}</p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.25fr] lg:gap-10">
        <Reveal y={14}>
          <div className="card-surface h-full p-6 sm:p-8">
            <h2 className="mb-5 text-2xl font-semibold">{t('contact_info')}</h2>
            <ul className="space-y-4">
              {info.map(({ Icon, label, ltr }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-champagne-deep/70"><Icon className="h-5 w-5 text-gold-deep" strokeWidth={1.5} /></span>
                  <span dir={ltr ? 'ltr' : undefined} className="text-cocoa">{label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="btn bg-[#25D366] text-white shadow-card hover:brightness-95">
                <MessageCircle className="h-5 w-5" />
                {t('whatsapp')}
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="btn-outline">
                <Instagram className="h-5 w-5" />
                {t('instagram')}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal y={14} delay={0.08}>
          <form onSubmit={submit} noValidate className="card-surface space-y-5 p-6 sm:p-8">
            <div>
              <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">{t('your_name')}</label>
              <input id="c-name" autoComplete="name" value={form.name} onChange={set('name')} className={`field ${errors.name ? 'field-error' : ''}`} {...err('name')} />
              {errors.name && <p className="mt-1.5 text-sm text-red-600" role="alert">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">{t('your_email')}</label>
              <input id="c-email" type="email" inputMode="email" autoComplete="email" dir="ltr" value={form.email} onChange={set('email')} className={`field ${errors.email ? 'field-error' : ''}`} {...err('email')} />
              {errors.email && <p className="mt-1.5 text-sm text-red-600" role="alert">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="c-msg" className="mb-1.5 block text-sm font-medium">{t('your_message')}</label>
              <textarea id="c-msg" rows={5} value={form.message} onChange={set('message')} className={`field ${errors.message ? 'field-error' : ''}`} {...err('message')} />
              {errors.message && <p className="mt-1.5 text-sm text-red-600" role="alert">{errors.message}</p>}
            </div>
            <button type="submit" className="btn-solid w-full sm:w-auto">
              <Send className="h-4 w-4 rtl:-scale-x-100" />
              {t('send')}
            </button>
            {sent && <p className="rounded-xl bg-champagne px-4 py-3 text-sm text-gold-deep" role="status">{t('sent_ok')}</p>}
          </form>
        </Reveal>
      </div>
    </div>
  )
}
