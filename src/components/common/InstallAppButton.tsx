import { Download, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useInstallPrompt } from '@/hooks/useInstallPrompt'

/**
 * A small floating prompt that lets visitors install the site as an app
 * (PWA). Only appears when the browser reports the app is installable and the
 * visitor has not dismissed it.
 */
export function InstallAppButton() {
  const { canInstall, install, dismiss, dismissed } = useInstallPrompt()

  return (
    <AnimatePresence>
      {canInstall && !dismissed && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-gold/40 bg-black/85 py-1.5 pl-4 pr-1.5 backdrop-blur-md shadow-glow"
        >
          <button
            type="button"
            onClick={install}
            className="flex items-center gap-2 text-sm font-medium text-gold-light transition hover:text-gold"
          >
            <Download className="h-4 w-4" />
            Install app
          </button>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss install prompt"
            className="flex h-7 w-7 items-center justify-center rounded-full text-white/50 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
