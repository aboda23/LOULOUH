import { Link } from 'react-router-dom'

export function ShellMark({ className = 'h-7 w-9' }) {
  return (
    <svg viewBox="0 0 64 44" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M8 34 Q8 8 32 6 Q56 8 56 34" />
      <path d="M8 34 Q14 28 20 34 Q26 28 32 34 Q38 28 44 34 Q50 28 56 34" />
      <path d="M32 34 L32 8 M32 34 L21 11 M32 34 L43 11 M32 34 L12 20 M32 34 L52 20" opacity=".8" />
      <circle cx="32" cy="39.5" r="2.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Logo({ className = '', compact = false, onClick }) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="لؤلؤة LOULOUH"
      className={`group inline-flex flex-col items-center text-cocoa ${className}`}
    >
      <ShellMark className={compact ? 'h-4 w-6' : 'h-5 w-7 sm:h-6 sm:w-8'} />
      <span
        className={`-mt-0.5 font-semibold leading-none ${compact ? 'text-2xl' : 'text-[28px] sm:text-[34px]'}`}
        style={{ fontFamily: "'El Messiri', serif" }}
      >
        لؤلؤة
      </span>
      <span className="mt-0.5 flex items-center gap-1.5 font-display text-[9px] font-medium tracking-[0.38em] text-cocoa-soft sm:text-[10px]">
        <span className="h-px w-3 bg-gold" />
        LOULOUH
        <span className="h-px w-3 bg-gold" />
      </span>
    </Link>
  )
}
