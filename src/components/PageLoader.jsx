import { motion, AnimatePresence } from 'framer-motion'
import { easeOut } from './motion'

export default function PageLoader({ visible }) {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="page-loader"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: easeOut }}
        >
          <motion.div
            className="page-loader__mark"
            initial={{ opacity: 0, scale: 0.88, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: easeOut }}
          >
            <span className="page-loader__name">OMID</span>
            <motion.span
              className="page-loader__line"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: easeOut }}
            />
            <span className="page-loader__role">Full-Stack AI Engineer</span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
