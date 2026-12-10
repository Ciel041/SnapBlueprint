import { motion } from 'framer-motion';
import { useReducedMotionPref } from './WebGLErrorBoundary.jsx';

/**
 * Z-depth perspective transition bridging 3D backdrop stages and 2D cards/modals.
 */
export default function SectionDepthTransition({ className = '', style, children }) {
  const reducedMotion = useReducedMotionPref();

  if (reducedMotion) {
    return (
      <motion.div
        className={className}
        style={style}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div style={{ perspective: 1200, width: '100%' }}>
      <motion.div
        className={className}
        style={{ transformOrigin: 'center top', ...style }}
        initial={{ opacity: 0, rotateX: 5, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, rotateX: 0, scale: 1, y: 0 }}
        exit={{ opacity: 0, rotateX: -3, scale: 0.99, y: 6 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
