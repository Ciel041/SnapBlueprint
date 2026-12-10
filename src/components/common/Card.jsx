import { motion } from 'framer-motion';

/**
 * Clean white surface card with subtle border and optional hover lift.
 */
export default function Card({
  children,
  hoverLift = false,
  padding = 'md',
  className = '',
  ...rest
}) {
  const classes = `sb-card sb-card--pad-${padding} ${className}`.trim();

  if (hoverLift) {
    return (
      <motion.div
        className={classes}
        whileHover={{ y: -3, boxShadow: '0 10px 28px rgba(15, 23, 42, 0.08)' }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        {...rest}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
}
