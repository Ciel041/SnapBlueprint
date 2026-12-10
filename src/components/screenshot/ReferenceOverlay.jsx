import { Columns, Eye, Layers } from 'lucide-react';
import { useState } from 'react';
import Button from '../common/Button.jsx';

/**
 * Optional screenshot comparison bar + overlay / side-by-side preview wrapper.
 */
export default function ReferenceOverlay({ referenceImage, frameWidth = '100%', children }) {
  const [compareOpen, setCompareOpen] = useState(false);
  const [viewMode, setViewMode] = useState('overlay');
  const [opacity, setOpacity] = useState(45);

  if (!referenceImage) {
    return (
      <div className="sb-preview-stage">
        <div className="sb-preview-frame-wrap" style={{ width: frameWidth }}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, paddingTop: 10 }}>
        <Button
          variant={compareOpen ? 'primary' : 'secondary'}
          size="sm"
          onClick={() => setCompareOpen((prev) => !prev)}
          aria-pressed={compareOpen}
        >
          <Eye size={13} />
          <span>Compare with Screenshot</span>
        </Button>

        {compareOpen && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <div className="sb-file-tabs" role="tablist" aria-label="Comparison mode">
              <button
                type="button"
                className={`sb-file-tab ${viewMode === 'overlay' ? 'is-active' : ''}`}
                onClick={() => setViewMode('overlay')}
              >
                <Layers size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                Overlay
              </button>
              <button
                type="button"
                className={`sb-file-tab ${viewMode === 'side' ? 'is-active' : ''}`}
                onClick={() => setViewMode('side')}
              >
                <Columns size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                Side-by-Side
              </button>
            </div>

            {viewMode === 'overlay' && (
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                <span>Opacity {opacity}%</span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={opacity}
                  onChange={(e) => setOpacity(Number(e.target.value))}
                  aria-label="Screenshot overlay opacity"
                  style={{ width: 84, accentColor: 'var(--accent-primary)' }}
                />
              </label>
            )}
          </div>
        )}
      </div>

      <div className="sb-preview-stage" style={{ gap: 12, flexWrap: viewMode === 'side' && compareOpen ? 'wrap' : 'nowrap' }}>
        <div
          className="sb-preview-frame-wrap"
          style={{
            position: 'relative',
            width: compareOpen && viewMode === 'side' ? 'min(100%, 420px)' : frameWidth,
            flex: compareOpen && viewMode === 'side' ? '1 1 260px' : '0 1 auto',
          }}
        >
          {children}
          {compareOpen && viewMode === 'overlay' && (
            <img
              src={referenceImage}
              alt="Reference screenshot overlay"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                objectPosition: 'top center',
                opacity: opacity / 100,
                pointerEvents: 'none',
                backgroundColor: 'rgba(248, 250, 252, 0.2)',
              }}
            />
          )}
        </div>

        {compareOpen && viewMode === 'side' && (
          <div style={{ flex: '1 1 220px', minWidth: 200, background: '#FFFFFF', border: '1px solid var(--border-subtle)', borderRadius: 10, padding: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              Reference Screenshot
            </span>
            <img
              src={referenceImage}
              alt="Reference screenshot side panel"
              style={{ width: '100%', height: 'auto', maxHeight: 400, objectFit: 'contain', borderRadius: 6 }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
