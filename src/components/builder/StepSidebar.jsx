import { AnimatePresence, motion } from 'framer-motion';
import { Check, CheckCircle2, ChevronDown, ChevronUp, Lightbulb } from 'lucide-react';
import { useState } from 'react';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';

/**
 * Clickable 5-step guide with swatches, checklist, hint accordion, and Done sync.
 */
export default function StepSidebar({
  project,
  activeStepIndex = 0,
  onSelectStep,
  completedStepIds = new Set(),
  onToggleStepDone,
  className = '',
}) {
  const [hintOpen, setHintOpen] = useState(false);
  const [copiedHex, setCopiedHex] = useState('');

  const steps = project?.steps || [];
  const currentStep = steps[activeStepIndex] || steps[0];
  const colors = project?.designTokens?.colors || [];
  if (!currentStep) return null;

  const isDone = completedStepIds.has(currentStep.id);

  const handleCopyHex = async (hex) => {
    try {
      await navigator.clipboard?.writeText(hex);
    } catch {
      // Ignore clipboard permission denials cleanly
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex((curr) => (curr === hex ? '' : curr)), 1500);
  };

  return (
    <Card padding="sm" className={`sb-pane sb-pane--steps ${className}`.trim()}>
      <div className="sb-steps-list" role="list" aria-label="Blueprint steps">
        {steps.map((step, idx) => {
          const done = completedStepIds.has(step.id);
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => { setHintOpen(false); onSelectStep(idx); }}
              className={`sb-step-btn ${idx === activeStepIndex ? 'is-active' : ''}`.trim()}
            >
              <span className={`sb-step-btn__num ${done ? 'is-done' : ''}`.trim()}>
                {done ? <Check size={13} strokeWidth={2.5} /> : idx + 1}
              </span>
              <span className="sb-step-btn__meta">
                <span className="sb-step-btn__title">{step.title}</span>
                <span className="sb-step-btn__cat">{step.category}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, flex: 1 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 6 }}>
            <Badge variant="accent">{currentStep.category}</Badge>
            <Badge variant={isDone ? 'done' : 'neutral'} dot>{isDone ? 'Done' : 'Pending'}</Badge>
          </div>
          <h3 style={{ margin: '0 0 4px', fontSize: '0.95rem', fontWeight: 700 }}>{currentStep.title}</h3>
          <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{currentStep.goal}</p>
        </div>

        {colors.length > 0 && (
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
              Palette Swatches {copiedHex && <span style={{ color: 'var(--status-emerald-text)' }}>· Copied!</span>}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {colors.map((hex) => (
                <button key={hex} type="button" className="sb-swatch-btn" onClick={() => handleCopyHex(hex)} title={`Copy ${hex}`}>
                  <span className="sb-swatch-dot" style={{ width: 10, height: 10, backgroundColor: hex }} />
                  <span>{copiedHex === hex ? 'Copied!' : hex}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <ul className="sb-checklist">
          {(currentStep.checklist || []).map((item) => (
            <li key={item}>
              <CheckCircle2 size={14} style={{ color: 'var(--accent-primary)', marginTop: 2, flexShrink: 0 }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div>
          <Button variant="ghost" size="sm" onClick={() => setHintOpen((p) => !p)} aria-expanded={hintOpen} style={{ paddingLeft: 6, paddingRight: 8 }}>
            <Lightbulb size={14} /><span>Need a Hint</span>
            {hintOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </Button>
          <AnimatePresence initial={false}>
            {hintOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.16 }} style={{ overflow: 'hidden', marginTop: 6 }}
              >
                <div className="sb-hint-box">{currentStep.hint}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: 6 }}>
          <Button variant={isDone ? 'secondary' : 'primary'} size="md" fullWidth onClick={() => onToggleStepDone(currentStep)}>
            <Check size={15} />
            <span>{isDone ? 'Step Completed (Undo)' : 'Mark Step as Done'}</span>
          </Button>
        </div>
      </div>
    </Card>
  );
}
