import { motion } from 'framer-motion';

/**
 * Tactile architectural paper card with physical studio shadow and optional 2px hover lift.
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
        whileHover={{
          y: -2,
          boxShadow: '0 2px 6px rgba(17, 18, 22, 0.07), 0 18px 38px -12px rgba(17, 18, 22, 0.18)',
        }}
        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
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
