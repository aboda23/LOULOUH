import { NavLink, useLocation } from 'react-router-dom'
import { Gem, Heart, Home, ShoppingBag } from 'lucide-react'
import { useStore } from '../context/StoreContext'

// Mobile-only tab bar. Hidden where a page has its own sticky action bar.
const HIDDEN_ON = ['/product/', '/checkout', '/order-success']

export default function BottomNav() {
  const { t, cartCount, wishlist } = useStore()
  const { pathname } = useLocation()
  if (HIDDEN_ON.some((p) => pathname.startsWith(p))) return null

  const items = [
    { to: '/', label: t('nav_home'), Icon: Home, end: true },
    { to: '/shop', label: t('nav_shop'), Icon: Gem },
    { to: '/wishlist', label: t('nav_wishlist'), Icon: Heart, count: wishlist.length },
    { to: '/cart', label: t('nav_cart'), Icon: ShoppingBag, count: cartCount },
  ]

  return (
    <nav
      aria-label="tabs"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-ivory/92 pb-safe backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-4">
        {items.map(({ to, label, Icon, end, count }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={end}
              className={({ isActive }) =>
                `relative flex min-h-[58px] flex-col items-center justify-center gap-0.5 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-gold-deep' : 'text-cocoa-soft'
                }`
              }
            >
              <span className="relative">
                <Icon className="h-[22px] w-[22px]" />
                {count > 0 && (
                  <span className="absolute -end-2 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-cocoa px-1 text-[9px] font-semibold text-ivory">
                    {count}
                  </span>
                )}
              </span>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
