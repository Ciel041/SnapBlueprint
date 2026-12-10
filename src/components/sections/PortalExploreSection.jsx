import { ArrowUpRight } from 'lucide-react';
import { lazy } from 'react';
import LazyCanvas from '../webgl/LazyCanvas.jsx';

const PortalScene = lazy(() => import('../webgl/PortalScene.jsx'));

/**
 * Section 4: Cotton Paper "Create & Explore" section with oversized 3D carbon/cobalt portal.
 */
export default function PortalExploreSection({ ambientMotion = true, onLaunchWorkspace }) {
  return (
    <section
      className="studio-section studio-section--cream tex-paper studio-portal"
      aria-label="Create and explore portal"
    >
      <div className="studio-portal__grid">
        <div>
          <h2 className="studio-portal__title">
            CREATE &amp;
            <br />
            <span className="studio-portal__title-accent">EXPLORE</span>
          </h2>
          <p className="studio-pixel-copy" style={{ maxWidth: 400 }}>
            Write HTML, CSS, and JavaScript side by side with an instant sandboxed preview and screenshot compare overlay.
          </p>
        </div>

        <div className="studio-portal__stage">
          <LazyCanvas ambientMotion={ambientMotion} camera={{ position: [0, 0.2, 5.0], fov: 42 }}>
            <PortalScene />
          </LazyCanvas>
        </div>
      </div>

      <div style={{ textAlign: 'center', position: 'relative', zIndex: 2, marginTop: 24 }}>
        <button type="button" className="studio-pill-cta studio-pill-cta--cobalt" onClick={onLaunchWorkspace}>
          <span>LAUNCH WORKSPACE</span>
          <ArrowUpRight size={15} />
        </button>
      </div>
    </section>
  );
}
