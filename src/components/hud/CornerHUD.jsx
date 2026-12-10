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
    return '17:55, IST';
  }
}

/**
 * Fixed 4-corner 3-Color Studio HUD with live IST clock, 3D motion toggle, and Menu triggers.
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
            <Layers size={16} strokeWidth={2.4} style={{ color: 'var(--c-cobalt)' }} />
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
              <path
                d={ambientMotion ? 'M2 7 Q 5 1, 8 7 T 14 7 T 20 7 L 22 7' : 'M2 7 L 22 7'}
                stroke={ambientMotion ? '#F2ECE1' : '#0047FF'}
                strokeWidth="2"
                strokeLinecap="round"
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
