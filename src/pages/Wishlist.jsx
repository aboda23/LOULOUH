import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { getProduct } from '../data/products'
import { useStore } from '../context/StoreContext'

export default function Wishlist() {
  const { t, wishlist, toggleWishlist } = useStore()
  const items = wishlist.map(getProduct).filter(Boolean)

  return (
    <div className="container-x py-8 sm:py-12">
      <h1 className="mb-8 text-center text-4xl font-semibold sm:text-5xl">{t('wishlist_title')}</h1>
      {items.length ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} onRemove={() => toggleWishlist(p.id)} />
          ))}
        </div>
      ) : (
        <div className="mx-auto max-w-md py-16 text-center">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-champagne-deep/60">
            <Heart className="h-9 w-9 text-gold-deep" strokeWidth={1.3} />
          </span>
          <h2 className="mt-6 text-3xl font-semibold">{t('wishlist_empty')}</h2>
          <p className="mt-2 text-cocoa-soft">{t('wishlist_empty_s')}</p>
          <Link to="/shop" className="btn-solid mt-8">{t('continue_shopping')}</Link>
        </div>
      )}
    </div>
  )
}
