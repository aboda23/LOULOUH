import { Link } from 'react-router-dom'
import { Gem } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function NotFound() {
  const { t } = useStore()
  return (
    <div className="container-x py-24 text-center">
      <Gem className="mx-auto h-12 w-12 text-gold" strokeWidth={1.2} />
      <h1 className="mt-5 text-4xl font-semibold">{t('nf_title')}</h1>
      <p className="mt-3 text-cocoa-soft">{t('nf_text')}</p>
      <Link to="/shop" className="btn-solid mt-8">{t('continue_shopping')}</Link>
    </div>
  )
}
