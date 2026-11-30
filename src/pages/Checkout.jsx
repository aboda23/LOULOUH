import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Banknote, Lock, ShoppingBag } from 'lucide-react'
import { GOVERNORATES } from '../data/products'
import { normalizeDigits, useStore } from '../context/StoreContext'
import { variantLabel } from '../utils'

const PHONE_RE = /^01[0125][0-9]{8}$/

function Field({ id, label, error, children, optional }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {optional && <span className="ms-1 font-normal text-cocoa-light">*</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600" role="alert">{error}</p>}
    </div>
  )
}

export default function Checkout() {
  const { t, tr, isAr, money, cart, subtotal, shippingFor, placeOrder } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', governorate: '', address: '', notes: '' })
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)

  const validate = (f) => {
    const e = {}
    if (f.name.trim().length < 3) e.name = t('err_name')
    if (!PHONE_RE.test(normalizeDigits(f.phone).replace(/[\s-]/g, ''))) e.phone = t('err_phone')
    if (!f.governorate) e.governorate = t('err_gov')
    if (f.address.trim().length < 10) e.address = t('err_address')
    return e
  }

  const set = (k) => (e) => {
    const next = { ...form, [k]: e.target.value }
    setForm(next)
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: validate(next)[k] }))
  }
  const blur = (k) => () => setErrors((prev) => ({ ...prev, [k]: validate(form)[k] }))

  const fee = shippingFor(form.governorate)
  const total = subtotal + (fee || 0)

  const submit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) {
      requestAnimationFrame(() => document.querySelector('[aria-invalid="true"]')?.focus())
      return
    }
    setBusy(true)
    // simulate a short network round-trip
    setTimeout(() => {
      placeOrder({
        name: form.name.trim(),
        phone: normalizeDigits(form.phone).replace(/[\s-]/g, ''),
        governorate: form.governorate,
        address: form.address.trim(),
        notes: form.notes.trim(),
      })
      navigate('/order-success', { replace: true })
    }, 700)
  }

  if (!cart.length) {
    return (
      <div className="container-x py-24 text-center">
        <ShoppingBag className="mx-auto h-12 w-12 text-gold" strokeWidth={1.2} />
        <h1 className="mt-5 text-4xl font-semibold">{t('cart_empty')}</h1>
        <p className="mt-2 text-cocoa-soft">{t('cart_empty_s')}</p>
        <Link to="/shop" className="btn-solid mt-8">{t('continue_shopping')}</Link>
      </div>
    )
  }

  const inputCls = (k) => `field ${errors[k] ? 'field-error' : ''}`
  const a11y = (k) => ({ 'aria-invalid': errors[k] ? 'true' : undefined, 'aria-describedby': errors[k] ? `${k}-error` : undefined })

  return (
    <div className="container-x py-8 sm:py-12">
      <h1 className="mb-8 text-center text-4xl font-semibold sm:text-5xl">{t('checkout_title')}</h1>

      <form onSubmit={submit} noValidate className="grid gap-8 lg:grid-cols-[1fr_400px] lg:items-start">
        <div className="space-y-6">
          <section className="card-surface p-5 sm:p-7">
            <h2 className="mb-5 text-2xl font-semibold">{t('customer_info')}</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field id="name" label={t('full_name')} error={errors.name}>
                  <input id="name" name="name" autoComplete="name" value={form.name} onChange={set('name')} onBlur={blur('name')} className={inputCls('name')} {...a11y('name')} />
                </Field>
              </div>
              <Field id="phone" label={t('phone')} error={errors.phone}>
                <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder={t('phone_ph')} value={form.phone} onChange={set('phone')} onBlur={blur('phone')} className={`${inputCls('phone')} ${isAr ? 'text-end' : ''}`} {...a11y('phone')} />
              </Field>
              <Field id="governorate" label={t('governorate')} error={errors.governorate}>
                <select id="governorate" name="governorate" autoComplete="address-level1" value={form.governorate} onChange={set('governorate')} onBlur={blur('governorate')} className={inputCls('governorate')} {...a11y('governorate')}>
                  <option value="">{t('choose_gov')}</option>
                  {GOVERNORATES.map((g) => <option key={g.id} value={g.id}>{tr(g)}</option>)}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field id="address" label={t('address')} error={errors.address}>
                  <textarea id="address" name="address" rows={3} autoComplete="street-address" placeholder={t('address_ph')} value={form.address} onChange={set('address')} onBlur={blur('address')} className={inputCls('address')} {...a11y('address')} />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field id="notes" label={t('notes')}>
                  <textarea id="notes" name="notes" rows={2} value={form.notes} onChange={set('notes')} className="field" />
                </Field>
              </div>
            </div>
          </section>

          <section className="card-surface p-5 sm:p-7">
            <h2 className="mb-4 text-2xl font-semibold">{t('payment')}</h2>
            <label className="flex cursor-pointer items-center gap-4 rounded-2xl border border-gold-deep bg-champagne/60 p-4">
              <input type="radio" name="payment" checked readOnly className="h-5 w-5 accent-[#A47649]" />
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/70"><Banknote className="h-6 w-6 text-gold-deep" strokeWidth={1.4} /></span>
              <span>
                <span className="block font-medium">{t('cod')}</span>
                <span className="block text-sm text-cocoa-soft">{t('cod_s')}</span>
              </span>
            </label>
            <p className="mt-4 flex items-start gap-2 text-sm text-cocoa-light"><Lock className="mt-0.5 h-4 w-4 shrink-0" />{t('secure_note')}</p>
          </section>
        </div>

        <aside className="card-surface p-5 sm:p-7 lg:sticky lg:top-28">
          <h2 className="mb-5 text-2xl font-semibold">{t('order_summary')}</h2>
          <ul className="max-h-72 space-y-4 overflow-y-auto pe-1">
            {cart.map((item) => (
              <li key={item.key} className="flex gap-3">
                <div className="relative w-16 shrink-0">
                  <img src={item.product.images[0]} alt="" className="aspect-[4/5] w-full rounded-lg object-cover" />
                  <span className="absolute -end-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-cocoa px-1 text-[11px] text-ivory">{item.qty}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-medium">{tr(item.product.name)}</p>
                  <p className="text-xs text-cocoa-soft">{variantLabel(item, t, tr)}</p>
                </div>
                <p className="text-sm font-semibold">{money(item.product.price * item.qty)}</p>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-3 border-t border-gold/30 pt-5 text-[15px]">
            <div className="flex justify-between"><dt className="text-cocoa-soft">{t('subtotal')}</dt><dd className="font-medium">{money(subtotal)}</dd></div>
            <div className="flex justify-between">
              <dt className="text-cocoa-soft">{t('shipping')}</dt>
              <dd className="font-medium">{fee === null ? '—' : fee === 0 ? t('shipping_free') : money(fee)}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-gold/30 pt-4">
              <dt className="text-lg font-semibold">{t('total')}</dt>
              <dd className="text-2xl font-semibold text-gold-deep">{money(total)}</dd>
            </div>
          </dl>

          <button type="submit" disabled={busy} className="btn-solid mt-6 w-full">
            {busy ? (
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory" aria-hidden="true" />
            ) : (
              <Lock className="h-4 w-4" />
            )}
            {t('place_order')} · {money(total)}
          </button>
        </aside>
      </form>
    </div>
  )
}
