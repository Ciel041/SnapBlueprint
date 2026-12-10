const VALID_VARIANTS = new Set([
  'done',
  'progress',
  'followup',
  'neutral',
  'accent',
]);

/**
 * Soft-tinted status pill supporting done, progress, followup, neutral, and accent.
 */
export default function Badge({
  variant = 'neutral',
  dot = false,
  className = '',
  children,
}) {
  const safeVariant = VALID_VARIANTS.has(variant) ? variant : 'neutral';

  return (
    <span className={`sb-badge sb-badge--${safeVariant} ${className}`.trim()}>
      {dot && <span className="sb-badge__dot" aria-hidden="true" />}
      <span>{children}</span>
    </span>
  );
}
