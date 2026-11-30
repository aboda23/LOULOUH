import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { TRANSLATIONS } from '../data/translations'
import { FREE_SHIPPING_FROM, GOVERNORATES, getProduct } from '../data/products'

const StoreContext = createContext(null)

const KEYS = {
  cart: 'loulouh.cart',
  wishlist: 'loulouh.wishlist',
  lang: 'loulouh.lang',
  order: 'loulouh.lastOrder',
}

function load(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
function save(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage may be unavailable (private mode) — the app keeps working in memory */
  }
}

export const cartKey = (id, size, metal) => `${id}|${size || '-'}|${metal || '-'}`

export function StoreProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = load(KEYS.lang, 'ar')
    return saved === 'en' ? 'en' : 'ar'
  })
  const [cart, setCart] = useState(() =>
    load(KEYS.cart, []).filter((i) => i && getProduct(i.id) && i.qty > 0),
  )
  const [wishlist, setWishlist] = useState(() => load(KEYS.wishlist, []).filter((id) => getProduct(id)))
  const [lastOrder, setLastOrder] = useState(() => load(KEYS.order, null))
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  // persistence
  useEffect(() => save(KEYS.cart, cart), [cart])
  useEffect(() => save(KEYS.wishlist, wishlist), [wishlist])
  useEffect(() => save(KEYS.lang, lang), [lang])
  useEffect(() => save(KEYS.order, lastOrder), [lastOrder])

  // direction + language on <html>
  useEffect(() => {
    const el = document.documentElement
    el.lang = lang
    el.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = lang === 'ar' ? 'لؤلؤة | LOULOUH — مجوهرات فاخرة' : 'LOULOUH | لؤلؤة — Fine Jewelry'
  }, [lang])

  // keep tabs in sync
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === KEYS.cart) setCart(load(KEYS.cart, []))
      if (e.key === KEYS.wishlist) setWishlist(load(KEYS.wishlist, []))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const t = useCallback(
    (key, vars) => {
      let s = TRANSLATIONS[lang][key] ?? TRANSLATIONS.ar[key] ?? key
      if (vars) for (const k of Object.keys(vars)) s = s.replaceAll(`{${k}}`, vars[k])
      return s
    },
    [lang],
  )
  const tr = useCallback((obj) => (obj ? obj[lang] ?? obj.ar : ''), [lang])
  const fmt = useCallback((n) => Number(n).toLocaleString('en-US'), [])
  const money = useCallback((n) => `${fmt(n)} ${TRANSLATIONS[lang].currency}`, [fmt, lang])

  const showToast = useCallback((message) => {
    clearTimeout(toastTimer.current)
    setToast({ id: Date.now(), message })
    toastTimer.current = setTimeout(() => setToast(null), 2200)
  }, [])

  const toggleLang = useCallback(() => setLang((l) => (l === 'ar' ? 'en' : 'ar')), [])

  // ---- cart ----
  const addToCart = useCallback(
    (product, { qty = 1, size = null, metal = 'yellow', silent = false } = {}) => {
      const key = cartKey(product.id, size, metal)
      setCart((prev) => {
        const found = prev.find((i) => i.key === key)
        if (found) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(10, i.qty + qty) } : i))
        return [...prev, { key, id: product.id, qty, size, metal }]
      })
      if (!silent) showToast(TRANSLATIONS[lang].toast_added)
    },
    [lang, showToast],
  )
  const updateQty = useCallback((key, qty) => {
    setCart((prev) =>
      prev.flatMap((i) => (i.key !== key ? [i] : qty <= 0 ? [] : [{ ...i, qty: Math.min(10, qty) }])),
    )
  }, [])
  const removeFromCart = useCallback(
    (key) => {
      setCart((prev) => prev.filter((i) => i.key !== key))
      showToast(TRANSLATIONS[lang].toast_removed)
    },
    [lang, showToast],
  )
  const clearCart = useCallback(() => setCart([]), [])

  const cartItems = useMemo(
    () => cart.map((i) => ({ ...i, product: getProduct(i.id) })).filter((i) => i.product),
    [cart],
  )
  const cartCount = useMemo(() => cartItems.reduce((n, i) => n + i.qty, 0), [cartItems])
  const subtotal = useMemo(() => cartItems.reduce((s, i) => s + i.product.price * i.qty, 0), [cartItems])

  const shippingFor = useCallback(
    (govId) => {
      if (subtotal === 0) return 0
      if (subtotal >= FREE_SHIPPING_FROM) return 0
      const g = GOVERNORATES.find((x) => x.id === govId)
      return g ? g.fee : null // null => unknown yet
    },
    [subtotal],
  )

  // ---- wishlist ----
  const isWished = useCallback((id) => wishlist.includes(id), [wishlist])
  const toggleWishlist = useCallback(
    (id) => {
      const has = wishlist.includes(id)
      setWishlist((prev) => (has ? prev.filter((x) => x !== id) : [...prev, id]))
      showToast(TRANSLATIONS[lang][has ? 'toast_wish_remove' : 'toast_wish_add'])
    },
    [wishlist, lang, showToast],
  )

  // ---- orders (simulated) ----
  const placeOrder = useCallback(
    (customer) => {
      const fee = shippingFor(customer.governorate) ?? 0
      const order = {
        number: `LL-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toISOString(),
        customer,
        items: cartItems.map((i) => ({
          id: i.id,
          qty: i.qty,
          size: i.size,
          metal: i.metal,
          price: i.product.price,
        })),
        subtotal,
        shipping: fee,
        total: subtotal + fee,
      }
      setLastOrder(order)
      setCart([])
      return order
    },
    [cartItems, subtotal, shippingFor],
  )

  const value = {
    lang, isAr: lang === 'ar', toggleLang, t, tr, fmt, money,
    cart: cartItems, cartCount, subtotal, addToCart, updateQty, removeFromCart, clearCart, shippingFor,
    wishlist, isWished, toggleWishlist,
    lastOrder, placeOrder,
    toast, showToast,
  }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>')
  return ctx
}

// Accept Arabic-Indic digits in phone fields
export const normalizeDigits = (s) =>
  String(s)
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
