import { motion } from 'framer-motion';

export const fadeSlideVariants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.16, ease: 'easeIn' },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Reusable Framer Motion container supporting fadeSlide, stagger, and item presets.
 */
export default function MotionWrapper({
  mode = 'fadeSlide',
  className = '',
  children,
  ...rest
}) {
  if (mode === 'stagger') {
    return (
      <motion.div
        className={className}
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  if (mode === 'item') {
    return (
      <motion.div className={className} variants={staggerItem} {...rest}>
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={fadeSlideVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      {...rest}
    >
      {children}
    </motion.div>
  );
}
