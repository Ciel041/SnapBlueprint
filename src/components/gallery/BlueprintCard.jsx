import { ArrowRight, Layers } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';

const DIFFICULTY_VARIANT = {
  Beginner: 'done',
  'Beginner–Intermediate': 'accent',
  Intermediate: 'progress',
};

/**
 * Clean blueprint card showing difficulty, color palette dots, live progress, and launch CTA.
 */
export default function BlueprintCard({ project, completedCount = 0 }) {
  const navigate = useNavigate();
  const totalSteps = project.steps?.length || 5;
  const pct = totalSteps > 0 ? Math.round((completedCount / totalSteps) * 100) : 0;
  const colors = project.designTokens?.colors || [];
  const diffVariant = DIFFICULTY_VARIANT[project.difficulty] || 'neutral';

  return (
    <Card hoverLift className="sb-blueprint-card">
      <div>
        <div className="sb-blueprint-card__top">
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <Badge variant={diffVariant}>{project.difficulty}</Badge>
            <Badge variant="neutral">{totalSteps} Steps</Badge>
            {project.source === 'screenshot-ai' && <Badge variant="accent">Screenshot AI</Badge>}
          </div>

          <div className="sb-swatch-row" aria-label="Color palette">
            {colors.slice(0, 4).map((hex) => (
              <span
                key={hex}
                className="sb-swatch-dot"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
        </div>

        <h3 className="sb-blueprint-card__title">{project.projectTitle}</h3>
        <p className="sb-blueprint-card__desc">{project.description}</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: 6 }}>
            <span style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>
              <Layers size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
              {project.detectedType}
            </span>
            <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
              {completedCount} / {totalSteps} Done
            </span>
          </div>
          <div className="sb-progress-track">
            <div className="sb-progress-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>

        <Button
          variant="primary"
          size="md"
          fullWidth
          onClick={() => navigate(`/learn/workspace/${project.id}`)}
        >
          <span>{completedCount > 0 ? 'Continue' : 'Start Blueprint'}</span>
          <ArrowRight size={15} />
        </Button>
      </div>
    </Card>
  );
}
