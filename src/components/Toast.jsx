import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useStore } from '../context/StoreContext'

export default function Toast() {
  const { toast } = useStore()
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4 md:bottom-8" role="status" aria-live="polite">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.25 }}
            className="flex items-center gap-2.5 rounded-full bg-cocoa px-5 py-3 text-sm text-ivory shadow-soft"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold">
              <Check className="h-3 w-3" />
            </span>
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
