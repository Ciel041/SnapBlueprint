import { AnimatePresence, motion } from 'framer-motion';
import { Check, CheckCircle2, ChevronDown, ChevronUp, Flag, MessageSquare, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';

const STATUS_META = {
  completed: { label: 'Done', variant: 'done' },
  done: { label: 'Done', variant: 'done' },
  'in-progress': { label: 'In Progress', variant: 'progress' },
  pending: { label: 'Pending', variant: 'neutral' },
  'needs-followup': { label: 'Needs Follow-Up', variant: 'followup' },
};

const SOURCE_META = {
  blueprint: { label: 'Starter Blueprint', variant: 'neutral' },
  'screenshot-ai': { label: 'Screenshot AI', variant: 'accent' },
};

function formatTime(iso) {
  if (!iso) return 'Not completed yet';
  const date = new Date(iso);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

/**
 * Expandable User checklist row or Admin learner review row with inline note editor.
 */
export default function FollowUpRow({ mode = 'user', item, onToggleStep, onSaveNote, onFlagFollowUp, onMarkVerified }) {
  const isAdmin = mode === 'admin';
  const savedNote = isAdmin ? item.adminNote || '' : item.userNote || '';
  const [expanded, setExpanded] = useState(false);
  const [draft, setDraft] = useState(savedNote);
  const [justSaved, setJustSaved] = useState(false);

  const statusInfo = STATUS_META[item.status] || STATUS_META.pending;
  const sourceInfo = SOURCE_META[item.source] || SOURCE_META.blueprint;
  const isDone = item.status === 'completed' || item.status === 'done';
  const pct = isAdmin && item.totalSteps > 0 ? Math.round((item.completedSteps / item.totalSteps) * 100) : 0;

  const toggleExpand = () => {
    if (!expanded) setDraft(savedNote);
    setExpanded((prev) => !prev);
  };

  const handleSave = (event) => {
    event.preventDefault();
    onSaveNote(item.id, draft.trim());
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
  };

  return (
    <Card padding="sm">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, flex: '1 1 280px', minWidth: 0 }}>
          {!isAdmin && (
            <button
              type="button" role="checkbox" aria-checked={isDone}
              aria-label={`Mark ${item.stepTitle} as ${isDone ? 'pending' : 'completed'}`}
              onClick={() => onToggleStep(item.id)}
              style={{
                width: 22, height: 22, borderRadius: 6, marginTop: 2, flexShrink: 0, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                border: isDone ? '1px solid var(--accent-primary)' : '1px solid var(--border-strong)',
                backgroundColor: isDone ? 'var(--accent-primary)' : 'var(--bg-surface)', color: '#FFFFFF',
              }}
            >
              {isDone && <Check size={14} strokeWidth={2.5} />}
            </button>
          )}

          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
              <span style={{ fontWeight: 600, fontSize: '0.9375rem', color: isDone && !isAdmin ? 'var(--text-muted)' : 'var(--text-primary)', textDecoration: isDone && !isAdmin ? 'line-through' : 'none' }}>
                {isAdmin ? item.learnerName : item.stepTitle}
              </span>
              <Badge variant={sourceInfo.variant}>{sourceInfo.label}</Badge>
              {!isAdmin && <Badge variant="neutral">{item.category}</Badge>}
              {isAdmin && item.verified && <Badge variant="done"><ShieldCheck size={12} /> Verified</Badge>}
            </div>

            <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              {isAdmin ? `${item.activeProject} · Last activity ${item.lastActivity}` : `${item.projectTitle} · ${formatTime(item.completedAt)}`}
            </div>

            {isAdmin && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8, maxWidth: 280 }}>
                <div style={{ flex: 1, height: 6, borderRadius: 999, backgroundColor: 'var(--bg-surface-muted)', overflow: 'hidden' }}>
                  <div style={{ width: `${pct}%`, height: '100%', backgroundColor: item.status === 'needs-followup' ? 'var(--status-rose)' : 'var(--accent-primary)' }} />
                </div>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {item.completedSteps} / {item.totalSteps}
                </span>
              </div>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
          <Badge variant={statusInfo.variant} dot>{statusInfo.label}</Badge>
          {isAdmin && (
            <>
              <Button variant="secondary" size="sm" onClick={() => onFlagFollowUp(item.id)} disabled={item.status === 'needs-followup'}>
                <Flag size={13} /><span>Flag Follow-Up</span>
              </Button>
              <Button variant="primary" size="sm" onClick={() => onMarkVerified(item.id)} disabled={item.status === 'done' && item.verified}>
                <CheckCircle2 size={13} /><span>Mark Verified</span>
              </Button>
            </>
          )}
          <Button variant="ghost" size="sm" onClick={toggleExpand} aria-expanded={expanded}>
            <MessageSquare size={14} /><span>{savedNote ? 'Note' : 'Add Note'}</span>
            {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </Button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.form
            onSubmit={handleSave}
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }} style={{ overflow: 'hidden' }}
          >
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              <input
                type="text" className="sb-input" style={{ flex: '1 1 240px', height: 36 }}
                placeholder={isAdmin ? 'Add review feedback or blocker note...' : 'Add a personal follow-up reminder...'}
                value={draft} onChange={(e) => setDraft(e.target.value)}
                aria-label={isAdmin ? 'Admin Follow-Up Note' : 'Follow-Up Note'}
              />
              <Button type="submit" variant="primary" size="sm">Save Note</Button>
              {justSaved && <Badge variant="done">Saved</Badge>}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </Card>
  );
}
