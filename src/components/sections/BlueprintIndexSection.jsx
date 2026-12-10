import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { DEFAULT_PROJECTS } from '../../config/defaultProjects.js';
import { useProjectProgress } from '../../context/ProjectProgressContext.jsx';

const ROW_ACCENTS = ['#FFD23F', '#FF6B2C', '#10B981', '#8B5CF6'];

/**
 * Section 3: Zero-lag Playful Blueprint Arcade Index with tactile hover pills.
 */
export default function BlueprintIndexSection({ onOpenProject }) {
  const reduceMotion = useReducedMotion();
  const { customProjects } = useProjectProgress();
  const [hoveredId, setHoveredId] = useState(null);
  const allProjects = [...customProjects, ...DEFAULT_PROJECTS];

  return (
    <section
      id="index"
      className="studio-section studio-section--ink tex-ink-matte studio-index"
      aria-label="Latest Blueprints Index"
    >
      <div className="studio-index__top" style={{ minHeight: 160 }}>
        <h2 className="studio-index__heading">
          BLUEPRINT
          <br />
          <span className="studio-index__heading-accent">ARCADE</span> ↙
        </h2>
      </div>

      <div className="studio-index__table" role="list">
        {allProjects.map((project, idx) => {
          const isHovered = hoveredId === project.id;
          const badgeColor = ROW_ACCENTS[idx % ROW_ACCENTS.length];
          return (
            <motion.button
              key={project.id}
              type="button"
              role="listitem"
              className="studio-index__row"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.22,
                delay: Math.min(idx * 0.035, 0.16),
                ease: [0.23, 1, 0.32, 1],
              }}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onOpenProject?.(project.id)}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: '1.1rem' }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    background: badgeColor,
                    flexShrink: 0,
                  }}
                />
                {project.projectTitle}
              </span>
              <span style={{ fontFamily: 'var(--font-hud)', fontSize: 12, opacity: 0.9 }}>
                {project.source === 'screenshot-ai' ? 'Screenshot AI' : project.detectedType} · {project.difficulty}
              </span>
              <span style={{ fontFamily: 'var(--font-hud)', fontSize: '0.85rem', fontWeight: 700 }}>
                {project.steps?.length || 5} STEPS
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                {isHovered && (
                  <span
                    className="studio-index__preview-pill"
                    style={{ background: badgeColor, color: '#18181B' }}
                  >
                    PLAY NOW
                  </span>
                )}
                <ArrowUpRight size={17} />
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
