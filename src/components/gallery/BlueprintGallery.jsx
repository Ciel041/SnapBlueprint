import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useState } from 'react';
import { DEFAULT_PROJECTS } from '../../config/defaultProjects.js';
import { useProjectProgress } from '../../context/ProjectProgressContext.jsx';
import Button from '../common/Button.jsx';
import Card from '../common/Card.jsx';
import MotionWrapper from '../common/MotionWrapper.jsx';
import BlueprintCard from './BlueprintCard.jsx';

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate'];

/**
 * Filterable grid of built-in and AI screenshot blueprints synced with progress store.
 */
export default function BlueprintGallery({
  projects = DEFAULT_PROJECTS,
  difficultyFilter: controlledDiff,
  onDifficultyChange,
  searchQuery: controlledSearch,
  onSearchChange,
  onResetFilters,
}) {
  const [localDiff, setLocalDiff] = useState('All');
  const [localSearch, setLocalSearch] = useState('');
  const { userTasks } = useProjectProgress();

  const difficulty = controlledDiff ?? localDiff;
  const setDifficulty = onDifficultyChange ?? setLocalDiff;
  const search = controlledSearch ?? localSearch;
  const setSearch = onSearchChange ?? setLocalSearch;

  const resetFilters = () => {
    setDifficulty('All');
    setSearch('');
    onResetFilters?.();
  };

  const countCompletedForProject = (projectId) =>
    userTasks.filter((t) => t.projectId === projectId && t.status === 'completed').length;

  const q = search.trim().toLowerCase();
  const filtered = projects.filter((proj) => {
    const matchesDiff =
      difficulty === 'All' || proj.difficulty.toLowerCase().includes(difficulty.toLowerCase());
    const matchesQuery =
      !q ||
      proj.projectTitle.toLowerCase().includes(q) ||
      proj.description.toLowerCase().includes(q) ||
      proj.detectedType.toLowerCase().includes(q);
    return matchesDiff && matchesQuery;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="sb-gallery-filters">
        <div className="sb-range-pills" role="tablist" aria-label="Filter blueprints by difficulty">
          {DIFFICULTIES.map((tab) => {
            const active = difficulty === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                className={`sb-range-pill ${active ? 'is-active' : ''}`}
                onClick={() => setDifficulty(tab)}
              >
                {active && (
                  <motion.span
                    layoutId="galleryDifficultyPill"
                    className="sb-range-pill__bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="sb-range-pill__label">{tab}</span>
              </button>
            );
          })}
        </div>

        <div className="sb-input-wrap" style={{ flex: '1 1 240px', maxWidth: 320 }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: 12, color: 'var(--text-muted)', pointerEvents: 'none' }}
          />
          <input
            type="search"
            className="sb-input sb-input--with-action"
            style={{ paddingLeft: 36, height: 38 }}
            placeholder="Search blueprints..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search blueprints"
          />
          {search && (
            <button
              type="button"
              className="sb-input-action"
              onClick={() => setSearch('')}
              aria-label="Clear blueprint search"
            >
              <X size={15} />
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card style={{ textAlign: 'center', padding: '36px 24px' }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>No matching blueprints</div>
          <p style={{ margin: '0 0 14px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Clear your search or reset difficulty filters to view all blueprints.
          </p>
          <Button variant="secondary" size="sm" onClick={resetFilters}>
            Reset Filters
          </Button>
        </Card>
      ) : (
        <MotionWrapper mode="stagger" className="sb-gallery-grid">
          {filtered.map((project) => (
            <MotionWrapper mode="item" key={project.id}>
              <BlueprintCard
                project={project}
                completedCount={countCompletedForProject(project.id)}
              />
            </MotionWrapper>
          ))}
        </MotionWrapper>
      )}
    </div>
  );
}
