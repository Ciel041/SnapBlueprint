import { ArrowUpRight } from 'lucide-react';
import { lazy } from 'react';
import LazyCanvas from '../webgl/LazyCanvas.jsx';

const PortalScene = lazy(() => import('../webgl/PortalScene.jsx'));

/**
 * Section 4: Cream "Create & Explore" section with 3D open architectural portal.
 */
export default function PortalExploreSection({ ambientMotion = true, onLaunchWorkspace }) {
  return (
    <section
      className="studio-section studio-section--cream studio-portal"
      aria-label="Create and explore portal"
    >
      <div className="studio-portal__grid">
        <div>
          <h2 className="studio-portal__title">
            CREATE &amp;
            <br />
            EXPLORE
          </h2>
          <p className="studio-pixel-copy" style={{ maxWidth: 380 }}>
            Create and explore in our web-based website builder engine
          </p>
        </div>

        <div className="studio-portal__stage">
          <LazyCanvas ambientMotion={ambientMotion} camera={{ position: [0, 0.2, 5.2], fov: 42 }}>
            <PortalScene />
          </LazyCanvas>
        </div>
      </div>

      <div style={{ textAlign: 'center', position: 'relative', zIndex: 2, marginTop: 24 }}>
        <button type="button" className="studio-pill-cta" onClick={onLaunchWorkspace}>
          <span>JOIN OUR ENGINE · LAUNCH WORKSPACE</span>
          <ArrowUpRight size={15} />
        </button>
      </div>
    </section>
  );
}
