import { Layers, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext.jsx';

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
 * Zero-blur 4-corner Studio HUD with live clock, Light/Dark mode switch, Snap AI, and Menu triggers.
 */
export default function CornerHUD({
  menuOpen = false,
  onToggleMenu,
  onOpenSnapModal,
}) {
  const [clock, setClock] = useState(formatIstClock);
  const { isDark, toggleTheme } = useTheme();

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
        </div>

        <div className="studio-hud__actions">
          <button
            type="button"
            className="playful-theme-btn"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun size={14} /> : <Moon size={14} />}
            <span className="studio-hud__hide-sm">{isDark ? 'LIGHT' : 'DARK'}</span>
          </button>
          <button type="button" className="studio-hud__pill" onClick={onOpenSnapModal}>
            SNAP A SITE
          </button>
          <button
            type="button"
            className="studio-hud__pill studio-hud__pill--ghost"
            onClick={onToggleMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </div>

      <div className="studio-hud__row">
        <div className="studio-hud__chip studio-hud__hide-sm">
          <span>PLAYFUL WEB ENGINE</span>
          <span>/ EST. 2026</span>
        </div>

        <div className="studio-hud__scroll" style={{ marginLeft: 'auto' }}>
          <span className="studio-hud__hide-sm">SCROLL DOWN TO PLAY</span>
          <span className="studio-hud__sq" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
