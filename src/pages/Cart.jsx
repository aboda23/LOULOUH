import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react'
import QtySelector from '../components/QtySelector'
import { FREE_SHIPPING_FROM } from '../data/products'
import { useStore } from '../context/StoreContext'
import { variantLabel } from '../utils'

export default function Cart() {
  const { t, tr, money, fmt, cart, cartCount, subtotal, updateQty, removeFromCart, clearCart } = useStore()

  if (!cart.length) {
    return (
      <div className="container-x py-20 text-center sm:py-28">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-champagne-deep/60">
          <ShoppingBag className="h-9 w-9 text-gold-deep" strokeWidth={1.3} />
        </span>
        <h1 className="mt-6 text-4xl font-semibold">{t('cart_empty')}</h1>
        <p className="mt-2 text-cocoa-soft">{t('cart_empty_s')}</p>
        <Link to="/shop" className="btn-solid mt-8">{t('continue_shopping')}</Link>
      </div>
    )
  }

  const remaining = Math.max(0, FREE_SHIPPING_FROM - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100)
  const freeShip = remaining === 0

  return (
    <div className="container-x py-8 sm:py-12">
      <div className="mb-7 flex items-end justify-between gap-3">
        <div>
          <h1 className="text-4xl font-semibold sm:text-5xl">{t('cart_title')}</h1>
          <p className="mt-1 text-cocoa-soft">{t('item_count', { n: cartCount })}</p>
        </div>
        <button type="button" onClick={clearCart} className="text-sm text-cocoa-soft underline underline-offset-4 hover:text-gold-deep">
          {t('clear_cart')}
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
        <ul className="space-y-4">
          {cart.map((item) => (
            <li key={item.key} className="card-surface flex gap-4 p-3 sm:gap-5 sm:p-4">
              <Link to={`/product/${item.id}`} className="block w-24 shrink-0 sm:w-32">
                <img src={item.product.images[0]} alt={tr(item.product.name)} className="aspect-[4/5] w-full rounded-xl object-cover" />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link to={`/product/${item.id}`} className="block text-base font-medium leading-snug hover:text-gold-deep sm:text-lg">
                      {tr(item.product.name)}
                    </Link>
                    <p className="mt-1 text-sm text-cocoa-soft">{variantLabel(item, t, tr)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.key)}
                    aria-label={`${t('remove')} ${tr(item.product.name)}`}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-cocoa-soft transition hover:bg-champagne hover:text-red-600"
                  >
                    <Trash2 className="h-[18px] w-[18px]" />
                  </button>
                </div>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                  <QtySelector small value={item.qty} onChange={(v) => updateQty(item.key, v)} min={1} />
                  <div className="text-end">
                    <p className="font-semibold text-gold-deep">{money(item.product.price * item.qty)}</p>
                    {item.qty > 1 && <p className="text-xs text-cocoa-light">{money(item.product.price)} × {item.qty}</p>}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="card-surface p-6">
            <h2 className="mb-5 text-2xl font-semibold">{t('order_summary')}</h2>

            <div className="mb-5 rounded-xl bg-champagne/70 p-4">
              <p className="text-sm text-cocoa">
                {freeShip ? t('free_ship_done') : t('free_ship_left', { amount: fmt(remaining), cur: t('currency') })}
              </p>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/80" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
                <div className="h-full rounded-full bg-gradient-to-r from-gold-soft to-gold-deep transition-all duration-700" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <dl className="space-y-3 text-[15px]">
              <div className="flex justify-between"><dt className="text-cocoa-soft">{t('subtotal')}</dt><dd className="font-medium">{money(subtotal)}</dd></div>
              <div className="flex justify-between">
                <dt className="text-cocoa-soft">{t('shipping')}</dt>
                <dd className="text-sm font-medium">{freeShip ? t('shipping_free') : t('shipping_calc')}</dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-gold/30 pt-4 text-lg">
                <dt className="font-semibold">{t('total')}</dt>
                <dd className="text-2xl font-semibold text-gold-deep">{money(subtotal)}</dd>
              </div>
            </dl>

            <Link to="/checkout" className="btn-solid mt-6 w-full">{t('checkout')}</Link>
            <Link to="/shop" className="btn-outline mt-3 w-full">
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              {t('continue_shopping')}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
