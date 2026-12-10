import { motion } from 'framer-motion';
import { ClipboardList } from 'lucide-react';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import FollowUpFilters from './FollowUpFilters.jsx';
import FollowUpRow from './FollowUpRow.jsx';

function matchesSourceFilter(item, sourceFilter, isAdmin) {
  if (sourceFilter === 'all') return true;
  if (sourceFilter.startsWith('source:')) {
    return item.source === sourceFilter.slice(7);
  }
  if (sourceFilter.startsWith('project:')) {
    const projectName = isAdmin ? item.activeProject : item.projectTitle;
    return projectName === sourceFilter.slice(8);
  }
  return true;
}

function matchesSearch(item, query, isAdmin) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const fields = isAdmin
    ? [item.learnerName, item.activeProject, item.adminNote]
    : [item.stepTitle, item.projectTitle, item.category, item.userNote];
  return fields.some((val) => String(val || '').toLowerCase().includes(q));
}

/**
 * Overall progress bar, filter bar, staggered FollowUpRow list, and empty state.
 */
export default function FollowUpList({
  mode = 'user',
  items = [],
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  sourceFilter,
  onSourceChange,
  onResetFilters,
  onToggleStep,
  onSaveNote,
  onFlagFollowUp,
  onMarkVerified,
}) {
  const isAdmin = mode === 'admin';
  const totalCount = items.length;
  const doneCount = items.filter((i) => i.status === 'completed' || i.status === 'done').length;
  const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const projectOptions = Array.from(
    new Set(items.map((i) => (isAdmin ? i.activeProject : i.projectTitle)).filter(Boolean)),
  );

  const filtered = items.filter(
    (item) =>
      (statusFilter === 'all' || item.status === statusFilter) &&
      matchesSourceFilter(item, sourceFilter, isAdmin) &&
      matchesSearch(item, searchQuery, isAdmin),
  );

  return (
    <div className="sb-page-stack">
      <Card>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 10 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--text-primary)' }}>
              {isAdmin ? 'Learner Review Completion' : 'What Is Done Progress'}
            </div>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: 2 }}>
              {doneCount} of {totalCount} {isAdmin ? 'learners verified or done' : 'steps completed'}
            </div>
          </div>
          <Badge variant={pct === 100 ? 'done' : 'accent'}>{pct}% Complete</Badge>
        </div>

        <div style={{ height: 8, borderRadius: 999, backgroundColor: 'var(--bg-surface-muted)', overflow: 'hidden' }}>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: '100%', borderRadius: 999, backgroundColor: pct === 100 ? 'var(--status-emerald)' : 'var(--accent-primary)' }}
          />
        </div>
      </Card>

      <FollowUpFilters
        mode={mode}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        statusFilter={statusFilter}
        onStatusChange={onStatusChange}
        sourceFilter={sourceFilter}
        onSourceChange={onSourceChange}
        projectOptions={projectOptions}
      />

      {filtered.length === 0 ? (
        <Card style={{ textAlign: 'center', padding: '40px 24px' }}>
          <ClipboardList size={28} style={{ color: 'var(--text-muted)', marginBottom: 10 }} />
          <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
            No matching follow-up items
          </div>
          <p style={{ margin: '0 0 16px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Try clearing your search or switching the active status filter.
          </p>
          <Button variant="secondary" size="sm" onClick={onResetFilters}>
            Reset Filters
          </Button>
        </Card>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {filtered.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: Math.min(idx * 0.04, 0.24) }}
            >
              <FollowUpRow
                mode={mode}
                item={item}
                onToggleStep={onToggleStep}
                onSaveNote={onSaveNote}
                onFlagFollowUp={onFlagFollowUp}
                onMarkVerified={onMarkVerified}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
