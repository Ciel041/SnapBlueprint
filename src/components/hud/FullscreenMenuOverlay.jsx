import { ArrowUpRight } from 'lucide-react';
import { useEffect } from 'react';
import { TAGLINE } from '../../config/brandConfig.js';

const MENU_ITEMS = [
  { id: 'home', label: 'HOME', desc: 'Playful Interactive Studio' },
  { id: 'index', label: 'INDEX', desc: 'Blueprint Arcade' },
  { id: 'cards', label: 'ABOUT & CARDS', desc: 'Swipeable App Highlights' },
  { id: 'snap', label: 'SNAP AI', desc: 'Screenshot-to-Website Upload' },
  { id: 'workspace', label: 'WORKSPACE', desc: 'Split-Screen Live Code & Preview' },
  { id: 'contacts', label: 'CONTACTS', desc: 'Direct Contact Links Deck' },
  { id: 'admin', label: 'ADMIN', desc: 'Password-Protected Console' },
];

/**
 * Zero-lag pure CSS compositor-only fullscreen menu overlay.
 */
export default function FullscreenMenuOverlay({
  isOpen = false,
  activeKey = 'home',
  onClose,
  onSelect,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <div
      className={`studio-menu-overlay tex-paper ${isOpen ? 'is-open' : ''}`}
      role="dialog"
      aria-modal={isOpen}
      aria-hidden={!isOpen}
      aria-label="Studio navigation menu"
    >
      <div className="studio-menu-inner">
        <nav className="studio-menu-links" aria-label="Full screen menu">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              tabIndex={isOpen ? 0 : -1}
              className={`studio-menu-link ${activeKey === item.id ? 'is-active' : ''}`}
              onClick={() => {
                onClose?.();
                onSelect?.(item.id);
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <aside className="studio-menu-aside tex-card-paper">
          <div style={{ fontFamily: 'var(--font-hud)', fontSize: 11, color: 'var(--c-cobalt)', fontWeight: 700, marginBottom: 8 }}>
            SNAPBLUEPRINT ENGINE
          </div>
          <p className="studio-pixel-copy" style={{ marginBottom: 14 }}>{TAGLINE}</p>
          <div className="studio-rule" />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
            {MENU_ITEMS.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <strong style={{ color: 'var(--text-primary)' }}>{item.label}</strong>
                <span>{item.desc}</span>
              </div>
            ))}
          </div>
          <button
            type="button"
            tabIndex={isOpen ? 0 : -1}
            className="studio-pill-cta studio-pill-cta--cobalt"
            style={{ marginTop: 16 }}
            onClick={() => {
              onClose?.();
              onSelect?.('workspace');
            }}
          >
            <span>LAUNCH WORKSPACE</span>
            <ArrowUpRight size={14} />
          </button>
        </aside>
      </div>
    </div>
  );
}
