import { AnimatePresence, motion } from 'framer-motion'
import { useLocation, Outlet } from 'react-router-dom'


export default function PageTransition() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.32, ease: 'easeOut' } }}
        exit={{ opacity: 0, y: -6, transition: { duration: 0.22, ease: 'easeIn' } }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  )
}