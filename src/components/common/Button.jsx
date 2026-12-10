import { motion } from 'framer-motion';

const VALID_VARIANTS = new Set(['primary', 'secondary', 'ghost']);
const VALID_SIZES = new Set(['sm', 'md', 'lg']);

/**
 * Tactile action button with Framer Motion tap feedback.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const safeVariant = VALID_VARIANTS.has(variant) ? variant : 'primary';
  const safeSize = VALID_SIZES.has(size) ? size : 'md';
  const classes = [
    'sb-btn',
    `sb-btn--${safeVariant}`,
    `sb-btn--${safeSize}`,
    fullWidth ? 'sb-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <motion.button
      type={type}
      disabled={disabled}
      className={classes}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.1 }}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
