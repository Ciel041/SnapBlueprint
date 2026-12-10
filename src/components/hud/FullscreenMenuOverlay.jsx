import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useEffect } from 'react';
import { TAGLINE } from '../../config/brandConfig.js';

const MENU_ITEMS = [
  { id: 'home', label: 'HOME', desc: 'Interactive 2D/3D Studio Showcase' },
  { id: 'blueprints', label: 'BLUEPRINTS', desc: '4 Built-In Step-by-Step Tracks' },
  { id: 'snap', label: 'SNAP AI', desc: 'Screenshot-to-Website Generator' },
  { id: 'workspace', label: 'WORKSPACE', desc: 'Split-Screen Live Code & Preview' },
  { id: 'followups', label: 'FOLLOW-UPS', desc: 'Synchronized Completion Checklist' },
  { id: 'admin', label: 'ADMIN', desc: 'Analytics & Learner Review Console' },
];

/**
 * Full-screen textured paper overlay with giant poster navigation links.
 */
export default function FullscreenMenuOverlay({
  isOpen = false,
  activeKey = 'home',
  onClose,
  onSelect,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="studio-menu-overlay tex-paper"
          role="dialog"
          aria-modal="true"
          aria-label="Studio navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        >
          <div className="studio-menu-inner">
            <nav className="studio-menu-links" aria-label="Full screen menu">
              {MENU_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  className={`studio-menu-link ${activeKey === item.id ? 'is-active' : ''}`}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: idx * 0.04 }}
                  onClick={() => {
                    onClose?.();
                    onSelect?.(item.id);
                  }}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <motion.aside
              className="studio-menu-aside tex-card-paper"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.12 }}
            >
              <div style={{ fontFamily: 'var(--font-hud)', fontSize: 11, color: 'var(--c-cobalt)', fontWeight: 700, marginBottom: 8 }}>
                SNAPBLUEPRINT ENGINE
              </div>
              <p className="studio-pixel-copy" style={{ marginBottom: 14 }}>{TAGLINE}</p>
              <div className="studio-rule" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                {MENU_ITEMS.map((item) => (
                  <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <strong style={{ color: 'var(--c-ink)' }}>{item.label}</strong>
                    <span>{item.desc}</span>
                  </div>
                ))}
              </div>
              <button
                type="button"
                className="studio-pill-cta studio-pill-cta--cobalt"
                style={{ marginTop: 16 }}
                onClick={() => { onClose?.(); onSelect?.('workspace'); }}
              >
                <span>LAUNCH WORKSPACE</span>
                <ArrowUpRight size={14} />
              </button>
            </motion.aside>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
