import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, XCircle } from 'lucide-react'
import { useUIStore } from '@/store/ui'

export function Toast() {
  const toast = useUIStore((s) => s.toast)
  const dismiss = useUIStore((s) => s.dismissToast)

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(dismiss, 3200)
    return () => clearTimeout(t)
  }, [toast, dismiss])

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.96 }}
          transition={{ duration: 0.18 }}
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2"
          role="status"
        >
          <div className="flex items-center gap-3 rounded-full border border-sand bg-white px-5 py-3 text-sm font-semibold shadow-xl shadow-ink/10">
            {toast.tone === 'error' ? (
              <XCircle className="h-5 w-5 text-[#b4463a]" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-meadow-600" aria-hidden="true" />
            )}
            {toast.message}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}