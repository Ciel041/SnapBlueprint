import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function formatIstClock() {
  try {
    const formatted = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
    return `${formatted}, IST`;
  } catch {
    return '22:00, IST';
  }
}

/**
 * Fixed 4-corner Studio HUD with live IST clock, sine-wave 3D toggle, and Menu triggers.
 */
export default function CornerHUD({
  menuOpen = false,
  onToggleMenu,
  onOpenSnapModal,
  ambientMotion = true,
  onToggleAmbient,
}) {
  const [clock, setClock] = useState(formatIstClock);

  useEffect(() => {
    const id = setInterval(() => setClock(formatIstClock()), 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="studio-hud" role="region" aria-label="Studio navigation frame">
      <div className="studio-hud__row">
        <div className="studio-hud__chip">
          <span>SNAPBLUEPRINT STUDIO</span>
          <span className="studio-hud__hide-sm">· {clock}</span>
        </div>

        <div className="studio-hud__center">
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Layers size={16} strokeWidth={2.3} style={{ color: 'var(--studio-cobalt)' }} />
            <span className="studio-hud__wordmark">SnapBlueprint</span>
          </Link>
          <button
            type="button"
            className="studio-hud__wave-btn"
            onClick={onToggleAmbient}
            title={ambientMotion ? 'Pause ambient 3D motion' : 'Enable ambient 3D motion'}
            aria-label={ambientMotion ? 'Pause ambient 3D motion' : 'Enable ambient 3D motion'}
            aria-pressed={ambientMotion}
          >
            <svg width="18" height="14" viewBox="0 0 24 14" fill="none" aria-hidden="true">
              <motion.path
                d={ambientMotion ? 'M1 7 Q 4 1, 7 7 T 13 7 T 19 7 T 23 7' : 'M1 7 L 23 7'}
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                animate={ambientMotion ? { pathOffset: [0, 1] } : undefined}
                transition={ambientMotion ? { repeat: Infinity, duration: 2.2, ease: 'linear' } : undefined}
              />
            </svg>
          </button>
        </div>

        <div className="studio-hud__actions">
          <button type="button" className="studio-hud__pill" onClick={onOpenSnapModal}>
            SNAP A SITE
          </button>
          <button
            type="button"
            className="studio-hud__pill studio-hud__pill--ghost"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? 'CLOSE MENU' : 'MENU'}
          </button>
        </div>
      </div>

      <div className="studio-hud__row">
        <div className="studio-hud__chip studio-hud__hide-sm">
          <span>STEP-BY-STEP WEB ENGINE</span>
          <span>/ EST. 2026</span>
        </div>

        <div className="studio-hud__scroll" style={{ marginLeft: 'auto' }}>
          <span className="studio-hud__hide-sm">SCROLL DOWN TO DISCOVER</span>
          <span className="studio-hud__sq" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
