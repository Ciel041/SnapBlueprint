import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { lazy } from 'react';
import LazyCanvas from '../webgl/LazyCanvas.jsx';

const MonolithScene = lazy(() => import('../webgl/MonolithScene.jsx'));

const STARTER_ROWS = [
  { label: 'Link-in-Bio Profile Card', action: { type: 'workspace', id: 'link-in-bio' } },
  { label: 'Personal Portfolio Website', action: { type: 'workspace', id: 'personal-portfolio' } },
  { label: 'Product / SaaS Landing Page', action: { type: 'workspace', id: 'saas-landing' } },
  { label: 'Local Café / Restaurant Page', action: { type: 'workspace', id: 'local-cafe' } },
  { label: 'Step-by-Step Deployment', action: { type: 'workspace', id: 'link-in-bio' } },
];

const ENGINE_ROWS = [
  { label: 'Screenshot-to-Website AI', action: { type: 'snap' } },
  { label: 'Design Token Extractor', action: { type: 'snap' } },
  { label: 'Live <iframe srcdoc> Preview', action: { type: 'workspace', id: 'saas-landing' } },
  { label: 'Follow-Up Progress Tracker', action: { type: 'followups' } },
  { label: 'Admin Analytics Dashboard', action: { type: 'admin' } },
];

/**
 * Section 2: Dual tilted white capability cards over 3D matte-black monoliths on cobalt.
 */
export default function MonolithCardsSection({ ambientMotion = true, onTriggerAction }) {
  return (
    <section
      id="blueprints"
      className="studio-section studio-section--cobalt studio-monoliths"
      aria-label="Starter blueprints and AI snap capabilities"
    >
      <div className="studio-canvas-layer">
        <LazyCanvas ambientMotion={ambientMotion} camera={{ position: [0, 0, 6.8], fov: 40 }}>
          <MonolithScene />
        </LazyCanvas>
      </div>

      <div className="studio-tilted-grid">
        <motion.div
          className="studio-tilted-card"
          initial={{ rotate: -3 }}
          whileHover={{ rotate: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="studio-card-pixel-title">STARTER BLUEPRINTS</h2>
          <div>
            {STARTER_ROWS.map((row) => (
              <button
                key={row.label}
                type="button"
                className="studio-divider-row"
                onClick={() => onTriggerAction?.(row.action)}
              >
                <span>{row.label}</span>
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="studio-tilted-card"
          initial={{ rotate: 2.5 }}
          whileHover={{ rotate: 0, y: -6 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="studio-card-pixel-title">AI SNAP ENGINE</h2>
          <div>
            {ENGINE_ROWS.map((row) => (
              <button
                key={row.label}
                type="button"
                className="studio-divider-row"
                onClick={() => onTriggerAction?.(row.action)}
              >
                <span>{row.label}</span>
                <ArrowUpRight size={15} />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
