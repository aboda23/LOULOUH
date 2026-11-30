import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export function Diamond({ className = '' }) {
  return <span className={`inline-block h-2 w-2 rotate-45 bg-gold ${className}`} aria-hidden="true" />
}

export default function SectionTitle({ title, subtitle, to, className = '' }) {
  const { t } = useStore()
  return (
    <div className={`mb-7 sm:mb-10 ${className}`}>
      <h2 className="ornament-title text-[28px] font-semibold leading-tight text-cocoa sm:text-4xl">
        <Diamond className="sm:hidden" />
        <span>{title}</span>
        <Diamond className="sm:hidden" />
      </h2>
      {subtitle && <p className="mt-2 text-center text-sm text-cocoa-soft sm:text-base">{subtitle}</p>}
      {to && (
        <div className="mt-3 text-center">
          <Link to={to} className="inline-flex items-center gap-1.5 text-sm font-medium text-gold-deep underline-offset-4 hover:underline">
            {t('view_all')} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
      )}
    </div>
  )
}
