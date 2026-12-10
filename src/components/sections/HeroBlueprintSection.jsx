import { lazy, useState } from 'react';
import LazyCanvas from '../webgl/LazyCanvas.jsx';

const HeroCenterpieceScene = lazy(() => import('../webgl/HeroCenterpieceScene.jsx'));
const GRID_CELLS = Array.from({ length: 96 }, (_, idx) => idx);

/**
 * Section 1: Editorial cream hero with interactive orange grid, outline typography & 3D center.
 */
export default function HeroBlueprintSection({ ambientMotion = true, onDemoUser, onDemoAdmin }) {
  const [hoveredCell, setHoveredCell] = useState(null);
  const [cursor, setCursor] = useState(null);

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCursor({ x: Math.round(event.clientX - rect.left), y: Math.round(event.clientY - rect.top) });
  };

  return (
    <section
      className="studio-section studio-section--cream studio-hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => { setHoveredCell(null); setCursor(null); }}
      aria-label="SnapBlueprint Editorial Hero"
    >
      <div className="studio-hero__grid" aria-hidden="true">
        {GRID_CELLS.map((cell) => (
          <div
            key={cell}
            className={`studio-hero__cell ${hoveredCell === cell ? 'is-lit' : ''}`}
            onMouseEnter={() => setHoveredCell(cell)}
          />
        ))}
      </div>

      {cursor && (
        <div className="studio-hero__crosshair" style={{ left: cursor.x, top: cursor.y }}>
          + {cursor.x}, {cursor.y}
        </div>
      )}

      <div className="studio-hero__outline-wrap">
        <h1 className="studio-hero__outline">
          SNAP
          <br />
          BLUEPRINT
        </h1>
      </div>

      <div className="studio-canvas-layer">
        <LazyCanvas ambientMotion={ambientMotion} camera={{ position: [0, 0, 5.2], fov: 38 }}>
          <HeroCenterpieceScene />
        </LazyCanvas>
      </div>

      <div className="studio-hero__editorial">
        <p className="studio-pixel-copy">
          interactive platform specialized in step-by-step web design &amp; AI screenshot building
        </p>
        <div className="studio-rule" />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="studio-pill-cta" onClick={onDemoUser}>
            DEMO USER LOGIN
          </button>
          <button
            type="button"
            className="studio-pill-cta"
            style={{ background: 'var(--studio-ink)', color: 'var(--studio-white)' }}
            onClick={onDemoAdmin}
          >
            DEMO ADMIN LOGIN
          </button>
        </div>
      </div>
    </section>
  );
}
