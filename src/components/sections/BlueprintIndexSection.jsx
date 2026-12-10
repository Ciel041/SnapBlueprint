import { ArrowUpRight } from 'lucide-react';
import { lazy, useState } from 'react';
import { DEFAULT_PROJECTS } from '../../config/defaultProjects.js';
import { useProjectProgress } from '../../context/ProjectProgressContext.jsx';
import LazyCanvas from '../webgl/LazyCanvas.jsx';

const DeskCoderScene = lazy(() => import('../webgl/DeskCoderScene.jsx'));

/**
 * Section 3: Matte Carbon Ink blueprint index overlapped by oversized 3D desk coder.
 */
export default function BlueprintIndexSection({ ambientMotion = true, onOpenProject }) {
  const { customProjects } = useProjectProgress();
  const [hoveredId, setHoveredId] = useState(null);
  const allProjects = [...customProjects, ...DEFAULT_PROJECTS];

  return (
    <section
      className="studio-section studio-section--ink tex-ink-matte studio-index"
      aria-label="Latest Blueprints Index"
    >
      <div className="studio-index__top">
        <h2 className="studio-index__heading">
          LATEST
          <br />
          <span className="studio-index__heading-accent">BLUEPRINTS</span> ↙
        </h2>
        <div className="studio-canvas-layer">
          <LazyCanvas ambientMotion={ambientMotion} camera={{ position: [0, 0.55, 5.2], fov: 40 }}>
            <DeskCoderScene />
          </LazyCanvas>
        </div>
      </div>

      <div className="studio-index__table" role="list">
        {allProjects.map((project) => {
          const isHovered = hoveredId === project.id;
          return (
            <button
              key={project.id}
              type="button"
              role="listitem"
              className="studio-index__row"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onOpenProject?.(project.id)}
            >
              <span style={{ fontWeight: 700, fontSize: '1.1rem' }}>{project.projectTitle}</span>
              <span style={{ fontFamily: 'var(--font-hud)', fontSize: 12, opacity: 0.85 }}>
                {project.source === 'screenshot-ai' ? 'Screenshot AI' : project.detectedType} · {project.difficulty}
              </span>
              <span style={{ fontFamily: 'var(--font-hud)', fontSize: '0.85rem', fontWeight: 700 }}>
                {project.steps?.length || 5} STEPS
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                {isHovered && <span className="studio-index__preview-pill">OPEN WORKSPACE</span>}
                <ArrowUpRight size={17} />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
