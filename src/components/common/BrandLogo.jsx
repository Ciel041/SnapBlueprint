import { Layers } from 'lucide-react';
import { BRAND_NAME } from '../../config/brandConfig.js';

const ICON_SIZES = {
  sm: 17,
  md: 19,
  lg: 22,
};

/**
 * Minimal geometric Layers brand mark with split SnapBlueprint wordmark.
 */
export default function BrandLogo({
  collapsed = false,
  size = 'md',
  className = '',
}) {
  const iconSize = ICON_SIZES[size] || ICON_SIZES.md;

  return (
    <span
      className={`sb-logo sb-logo--${size} ${className}`.trim()}
      aria-label={BRAND_NAME}
    >
      <span className="sb-logo__mark" aria-hidden="true">
        <Layers size={iconSize} strokeWidth={2.2} />
      </span>
      {!collapsed && (
        <span className="sb-logo__wordmark">
          <span className="sb-logo__snap">Snap</span>
          <span className="sb-logo__blueprint">Blueprint</span>
        </span>
      )}
    </span>
  );
}
