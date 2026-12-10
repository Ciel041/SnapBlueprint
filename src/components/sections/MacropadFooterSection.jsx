import { lazy, useState } from 'react';
import LazyCanvas from '../webgl/LazyCanvas.jsx';

const MacropadDeskScene = lazy(() => import('../webgl/MacropadDeskScene.jsx'));

const QUICK_KEYS = [
  { id: 'snap', label: 'Snap AI' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'saas', label: 'SaaS' },
  { id: 'cafe', label: 'Café' },
  { id: 'followups', label: 'Follow-Ups' },
  { id: 'admin', label: 'Admin' },
  { id: 'start', label: 'START BUILDING' },
];

/**
 * Section 5: Interactive 3D mechanical macropad desk footer with retro LCD readout.
 */
export default function MacropadFooterSection({ ambientMotion = true, onTriggerKey }) {
  const [hoverMessage, setHoverMessage] = useState('READY // HOVER ANY KEYCAP OR PRESS START');

  return (
    <footer className="studio-section studio-section--cream studio-macropad" aria-label="Interactive Macropad Desk">
      <div className="studio-macropad__inner">
        <div className="studio-macropad__bar">
          <div>
            <h2 className="studio-card-pixel-title" style={{ marginBottom: 4 }}>
              TACTILE STUDIO MACROPAD
            </h2>
            <p style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              Click any 3D keycap below to jump straight into Snap AI, Blueprints, Follow-Ups, or Admin.
            </p>
          </div>

          <div className="studio-lcd" role="status" aria-live="polite">
            <span className="studio-hud__sq" aria-hidden="true" />
            <span>{hoverMessage}</span>
          </div>
        </div>

        <div className="studio-macropad__stage">
          <LazyCanvas
            interactive
            ambientMotion={ambientMotion}
            camera={{ position: [0, 1.45, 5.2], fov: 40 }}
            fallback={
              <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center', height: '100%' }}>
                <div className="studio-pixel-copy">2D Macropad Fallback (Reduced Motion)</div>
                <div className="studio-macropad__keys-fallback">
                  {QUICK_KEYS.map((key) => (
                    <button
                      key={key.id}
                      type="button"
                      className="studio-pill-cta"
                      style={key.id === 'start' ? { background: 'var(--studio-orange)', color: '#FFFFFF' } : undefined}
                      onClick={() => onTriggerKey?.(key.id)}
                    >
                      {key.label}
                    </button>
                  ))}
                </div>
              </div>
            }
          >
            <MacropadDeskScene onHoverKey={setHoverMessage} onTriggerKey={onTriggerKey} />
          </LazyCanvas>
        </div>

        <div className="studio-macropad__keys-fallback" aria-label="Accessible quick launch keys">
          {QUICK_KEYS.map((key) => (
            <button
              key={key.id}
              type="button"
              className="studio-pill-cta"
              style={key.id === 'start' ? { background: 'var(--studio-orange)', color: '#FFFFFF' } : undefined}
              onClick={() => onTriggerKey?.(key.id)}
            >
              {key.label}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
