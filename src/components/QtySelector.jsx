import { Minus, Plus } from 'lucide-react'

export default function QtySelector({ value, onChange, min = 1, max = 10, small = false }) {
  const btn = `flex items-center justify-center rounded-full text-cocoa transition hover:bg-champagne-deep disabled:opacity-35 ${
    small ? 'h-8 w-8' : 'h-10 w-10'
  }`
  return (
    <div className={`inline-flex items-center rounded-full border border-gold/40 bg-white/60 ${small ? 'p-0.5' : 'p-1'}`}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="-">
        <Minus className="h-4 w-4" />
      </button>
      <span className={`text-center font-medium tabular-nums ${small ? 'w-7 text-sm' : 'w-10'}`} aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="+">
        <Plus className="h-4 w-4" />
      </button>
    </div>
  )
}
