import { lazy, useEffect, useRef } from 'react';
import LazyCanvas from '../webgl/LazyCanvas.jsx';

const HeroCenterpieceScene = lazy(() => import('../webgl/HeroCenterpieceScene.jsx'));
const GRID_CELLS = Array.from({ length: 160 }, (_, idx) => idx);

/**
 * Section 1: 3-Color Poster Hero — Cotton paper grain, huge stacked display subject,
 * interactive cobalt drafting grid, and oversized 3D exploded blueprint centerpiece.
 */
export default function HeroBlueprintSection({ ambientMotion = true, onDemoUser, onDemoAdmin }) {
  const sectionRef = useRef(null);
  const crosshairRef = useRef(null);
  const coordRef = useRef(null);
  const rectRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const updateRect = () => {
      if (sectionRef.current) rectRef.current = sectionRef.current.getBoundingClientRect();
    };
    updateRect();
    window.addEventListener('resize', updateRect, { passive: true });
    return () => {
      window.removeEventListener('resize', updateRect);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    if (sectionRef.current) rectRef.current = sectionRef.current.getBoundingClientRect();
  };

  const handleMouseMove = (event) => {
    const rect = rectRef.current;
    if (!rect || !crosshairRef.current) return;
    const x = Math.round(event.clientX - rect.left);
    const y = Math.round(event.clientY - rect.top);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!crosshairRef.current) return;
      crosshairRef.current.style.opacity = '1';
      crosshairRef.current.style.transform = `translate3d(${x + 12}px, ${y + 12}px, 0)`;
      if (coordRef.current) coordRef.current.textContent = `+ ${x}, ${y}`;
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (crosshairRef.current) crosshairRef.current.style.opacity = '0';
  };

  return (
    <section
      ref={sectionRef}
      className="studio-section studio-section--cream tex-paper studio-hero"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="SnapBlueprint Editorial Hero"
    >
      <div className="studio-hero__grid" aria-hidden="true">
        {GRID_CELLS.map((cell) => (
          <div key={cell} className="studio-hero__cell" />
        ))}
      </div>

      <div ref={crosshairRef} className="studio-hero__crosshair" style={{ opacity: 0 }} aria-hidden="true">
        <span ref={coordRef}>+ 0, 0</span>
      </div>

      <div className="studio-hero__poster-wrap studio-enter">
        <h1 className="studio-hero__poster">
          SNAP
          <span className="studio-hero__poster-accent">BLUEPRINT</span>
        </h1>
      </div>

      <div className="studio-canvas-layer">
        <LazyCanvas eager ambientMotion={ambientMotion} camera={{ position: [0, 0, 4.75], fov: 36 }}>
          <HeroCenterpieceScene />
        </LazyCanvas>
      </div>

      <div className="studio-hero__bottom">
        <div className="studio-hero__editorial tex-card-paper studio-enter studio-enter--d1">
          <p className="studio-pixel-copy">
            Turn any screenshot or starter template into a step-by-step website inside a live preview workspace.
          </p>
          <div className="studio-rule" />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="studio-pill-cta studio-pill-cta--cobalt" onClick={onDemoUser}>
              TRY DEMO LEARNER
            </button>
            <button
              type="button"
              className="studio-pill-cta studio-pill-cta--ink"
              onClick={onDemoAdmin}
            >
              OPEN ADMIN CONSOLE
            </button>
          </div>
        </div>

        <div className="studio-palette-bar studio-enter studio-enter--d2" aria-label="3-color design palette">
          <span className="studio-palette-chip">
            <span className="studio-palette-swatch" style={{ background: '#F2ECE1' }} />
            PAPER
          </span>
          <span className="studio-palette-chip">
            <span className="studio-palette-swatch" style={{ background: '#111216' }} />
            INK
          </span>
          <span className="studio-palette-chip">
            <span className="studio-palette-swatch" style={{ background: '#0047FF' }} />
            COBALT
          </span>
        </div>
      </div>
    </section>
  );
}
