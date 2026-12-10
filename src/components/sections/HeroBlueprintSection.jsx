import { lazy, useEffect, useRef } from 'react';
import LazyCanvas from '../webgl/LazyCanvas.jsx';

const HeroCenterpieceScene = lazy(() => import('../webgl/HeroCenterpieceScene.jsx'));
const GRID_CELLS = Array.from({ length: 160 }, (_, idx) => idx);

/**
 * Section 1: Zero-rerender blueprint grid, bold hollow Syne type, and 3D exploded UI centerpiece.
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
      className="studio-section studio-section--cream studio-hero"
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

      <div className="studio-hero__outline-wrap">
        <h1 className="studio-hero__outline">
          SNAP
          <br />
          BLUEPRINT
        </h1>
      </div>

      <div className="studio-canvas-layer">
        <LazyCanvas eager ambientMotion={ambientMotion} camera={{ position: [0, 0, 5.1], fov: 36 }}>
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
            className="studio-pill-cta studio-pill-cta--ink"
            onClick={onDemoAdmin}
          >
            DEMO ADMIN LOGIN
          </button>
        </div>
      </div>
    </section>
  );
}
