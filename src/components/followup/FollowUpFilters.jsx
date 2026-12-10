import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';

const STATUS_TABS = {
  user: [
    { id: 'all', label: 'All' },
    { id: 'completed', label: 'Done' },
    { id: 'in-progress', label: 'In Progress' },
    { id: 'pending', label: 'Pending' },
  ],
  admin: [
    { id: 'all', label: 'All' },
    { id: 'done', label: 'Done' },
    { id: 'needs-followup', label: 'Needs Follow-Up' },
    { id: 'in-progress', label: 'In Progress' },
  ],
};

/**
 * Search bar, animated status filter pills, and project/source dropdown.
 */
export default function FollowUpFilters({
  mode = 'user',
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  sourceFilter,
  onSourceChange,
  projectOptions = [],
}) {
  const tabs = STATUS_TABS[mode] || STATUS_TABS.user;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <div className="sb-input-wrap" style={{ flex: '1 1 240px' }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: 12, color: 'var(--text-muted)', pointerEvents: 'none' }}
          />
          <input
            type="search"
            className="sb-input sb-input--with-action"
            style={{ paddingLeft: 36 }}
            placeholder={mode === 'admin' ? 'Search learner, project, or note...' : 'Search steps, projects, or notes...'}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search follow-up items"
          />
          {searchQuery && (
            <button
              type="button"
              className="sb-input-action"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <select
          className="sb-input"
          style={{ flex: '0 1 230px', cursor: 'pointer' }}
          value={sourceFilter}
          onChange={(e) => onSourceChange(e.target.value)}
          aria-label="Filter by project or source"
        >
          <option value="all">All Projects & Sources</option>
          <option value="source:blueprint">Source: Starter Blueprint</option>
          <option value="source:screenshot-ai">Source: Screenshot AI</option>
          {projectOptions.map((project) => (
            <option key={project} value={`project:${project}`}>
              {project}
            </option>
          ))}
        </select>
      </div>

      <div className="sb-range-pills" role="tablist" aria-label="Status filter" style={{ alignSelf: 'flex-start', flexWrap: 'wrap' }}>
        {tabs.map((tab) => {
          const active = statusFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`sb-range-pill ${active ? 'is-active' : ''}`}
              onClick={() => onStatusChange(tab.id)}
            >
              {active && (
                <motion.span
                  layoutId={`followUpStatusPill-${mode}`}
                  className="sb-range-pill__bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span className="sb-range-pill__label">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
