import { Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Check, MapPin, Package, Wallet } from 'lucide-react'
import { GOVERNORATES, getProduct } from '../data/products'
import { useStore } from '../context/StoreContext'
import { formatDate, variantLabel } from '../utils'

export default function OrderSuccess() {
  const { t, tr, lang, money, lastOrder: order } = useStore()
  if (!order) return <Navigate to="/" replace />

  const gov = GOVERNORATES.find((g) => g.id === order.customer.governorate)
  const items = order.items.map((i) => ({ ...i, product: getProduct(i.id) })).filter((i) => i.product)

  return (
    <div className="container-x py-10 sm:py-16">
      <div className="mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 16 }}
          className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-gold-soft to-gold-deep text-white shadow-soft"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-gold/30 [animation-iteration-count:2]" aria-hidden="true" />
          <Check className="relative h-11 w-11" strokeWidth={2.2} />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.6 }}>
          <h1 className="mt-7 text-4xl font-semibold sm:text-5xl">{t('success_title')}</h1>
          <p className="mx-auto mt-3 max-w-md leading-8 text-cocoa-soft">{t('success_text')}</p>
          <span className="mt-4 inline-block rounded-full border border-gold/50 px-4 py-1 text-xs tracking-widest text-gold-deep">{t('demo_order')}</span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="card-surface mx-auto mt-10 max-w-2xl p-5 sm:p-8"
      >
        <div className="grid grid-cols-2 gap-4 border-b border-gold/30 pb-6">
          <div>
            <p className="text-sm text-cocoa-light">{t('order_number')}</p>
            <p className="mt-1 font-display text-2xl font-semibold tracking-wider text-gold-deep" dir="ltr">{order.number}</p>
          </div>
          <div>
            <p className="text-sm text-cocoa-light">{t('order_date')}</p>
            <p className="mt-1 font-medium">{formatDate(order.date, lang)}</p>
          </div>
        </div>

        <ul className="space-y-4 py-6">
          {items.map((i) => (
            <li key={`${i.id}-${i.size}-${i.metal}`} className="flex items-center gap-4">
              <img src={i.product.images[0]} alt="" className="aspect-[4/5] w-16 shrink-0 rounded-xl object-cover" />
              <div className="min-w-0 flex-1">
                <p className="font-medium">{tr(i.product.name)}</p>
                <p className="text-sm text-cocoa-soft">{variantLabel(i, t, tr)}</p>
                <p className="text-sm text-cocoa-light">× {i.qty}</p>
              </div>
              <p className="font-semibold">{money(i.price * i.qty)}</p>
            </li>
          ))}
        </ul>

        <dl className="space-y-3 border-t border-gold/30 pt-5 text-[15px]">
          <div className="flex justify-between"><dt className="text-cocoa-soft">{t('subtotal')}</dt><dd>{money(order.subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-cocoa-soft">{t('shipping')}</dt><dd>{order.shipping ? money(order.shipping) : t('shipping_free')}</dd></div>
          <div className="flex items-baseline justify-between border-t border-gold/30 pt-4">
            <dt className="text-lg font-semibold">{t('total')}</dt>
            <dd className="text-2xl font-semibold text-gold-deep">{money(order.total)}</dd>
          </div>
        </dl>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="flex gap-3 rounded-2xl bg-champagne/60 p-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
            <div className="text-sm">
              <p className="font-medium">{t('delivery_to')}</p>
              <p className="mt-1 text-cocoa-soft">{order.customer.name}</p>
              <p className="text-cocoa-soft">{gov ? tr(gov) : ''}، {order.customer.address}</p>
              <p className="text-cocoa-soft" dir="ltr">{order.customer.phone}</p>
            </div>
          </div>
          <div className="flex gap-3 rounded-2xl bg-champagne/60 p-4">
            <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-gold-deep" />
            <div className="text-sm">
              <p className="font-medium">{t('payment_method')}</p>
              <p className="mt-1 text-cocoa-soft">{t('cod')}</p>
              <p className="mt-2 flex items-center gap-1.5 text-cocoa-light"><Package className="h-4 w-4" />{t('item_count', { n: items.reduce((n, i) => n + i.qty, 0) })}</p>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-8 text-center">
        <Link to="/" className="btn-solid">
          <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          {t('back_home')}
        </Link>
      </div>
    </div>
  )
}
