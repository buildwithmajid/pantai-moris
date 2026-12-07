import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLocation, Outlet } from 'react-router-dom'

/**
 * Transisi halaman editorial yang ringkas, halus, dan bebas beban GPU (Opsi 1).
 */
export default function PageTransition() {
  const location = useLocation()
  const reduced = useReducedMotion()

  if (reduced) {
    return <Outlet />
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0, y: -4, transition: { duration: 0.16, ease: 'easeIn' } }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  )
}
