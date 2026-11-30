import { Link } from 'react-router-dom'
import { Heart, ShoppingBag, X } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function ProductCard({ product, onRemove, priority = false }) {
  const { t, tr, money, isWished, toggleWishlist, addToCart } = useStore()
  const wished = isWished(product.id)
  const hasSecond = product.images.length > 1

  const quickAdd = () => {
    const size = product.sizes.length ? product.sizes[Math.floor(product.sizes.length / 2)] : null
    addToCart(product, { size, metal: 'yellow' })
  }

  const badge = product.oldPrice
    ? { text: t('sale'), cls: 'bg-cocoa text-ivory' }
    : product.isNew
      ? { text: t('new_tag'), cls: 'bg-gold text-white' }
      : null

  return (
    <article className="group card-surface flex h-full flex-col overflow-hidden transition-shadow duration-500 hover:shadow-soft">
      <div className="relative aspect-[4/5] overflow-hidden bg-champagne">
        <Link to={`/product/${product.id}`} aria-label={tr(product.name)} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={tr(product.name)}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105 md:group-hover:opacity-0"
          />
          {hasSecond && (
            <img
              src={product.images[1]}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 hidden h-full w-full scale-105 object-cover opacity-0 transition-all duration-700 md:block md:group-hover:scale-100 md:group-hover:opacity-100"
            />
          )}
        </Link>

        {badge && !onRemove && (
          <span className={`absolute start-3 top-3 rounded-full px-3 py-1 text-[11px] font-medium tracking-wide ${badge.cls}`}>
            {badge.text}
          </span>
        )}

        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            aria-label={t('remove_from_wishlist')}
            className="absolute start-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 text-cocoa shadow-card backdrop-blur transition hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? t('remove_from_wishlist') : t('add_to_wishlist')}
          aria-pressed={wished}
          className="absolute end-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/75 text-cocoa shadow-card backdrop-blur transition hover:bg-white active:scale-90"
        >
          <Heart className={`h-[18px] w-[18px] transition ${wished ? 'fill-gold-deep text-gold-deep' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center px-3 pb-4 pt-3.5 text-center sm:px-4">
        <Link to={`/product/${product.id}`} className="line-clamp-1 text-[15px] font-medium text-cocoa hover:text-gold-deep sm:text-base">
          {tr(product.name)}
        </Link>
        <p className="mt-1 flex flex-wrap items-baseline justify-center gap-x-2 text-[15px] font-semibold text-cocoa">
          <span>{money(product.price)}</span>
          {product.oldPrice && <span className="text-xs font-normal text-cocoa-light line-through">{money(product.oldPrice)}</span>}
        </p>
        <button type="button" onClick={quickAdd} className="btn-soft mt-3 w-full max-w-[220px] min-h-[42px] text-sm">
          <ShoppingBag className="h-4 w-4" />
          {t('add_to_cart')}
        </button>
      </div>
    </article>
  )
}
