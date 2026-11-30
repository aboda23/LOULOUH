import { METALS } from './data/products'

export function variantLabel(item, t, tr) {
  const parts = []
  if (item.size) parts.push(`${t('size')}: ${item.size}`)
  const metal = METALS.find((m) => m.id === item.metal)
  if (metal) parts.push(tr(metal.name))
  return parts.join(' · ')
}

export function formatDate(iso, lang) {
  try {
    return new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  } catch {
    return iso
  }
}
