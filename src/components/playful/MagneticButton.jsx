import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useRef } from 'react';

/**
 * Playful magnetic button wrapper: subtly attracts toward fine pointers using
 * compositor-only motion values (zero React re-renders per mousemove).
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.22,
  maxOffset = 7,
  onClick,
  type = 'button',
  ...props
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 280, damping: 20, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 280, damping: 20, mass: 0.45 });

  const isFinePointer = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const handleMouseMove = (event) => {
    if (reduceMotion || !isFinePointer() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, dx)));
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, dy)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type={type}
      className={className}
      style={reduceMotion ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
