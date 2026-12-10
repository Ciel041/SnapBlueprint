import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../config/brandConfig.js';
import { getItem, setItem } from '../services/storageService.js';
import { useAuth } from './AuthContext.jsx';

const ProjectProgressContext = createContext(null);

const INITIAL_USER_TASKS = [
  { id: 't-1', projectId: 'bp-link', projectTitle: 'Link-in-Bio', source: 'blueprint', stepTitle: 'Set up hero avatar & bio container', category: 'HTML', status: 'completed', completedAt: '2026-12-08T10:15:00.000Z', userNote: 'Used semantic header and centered stack.' },
  { id: 't-2', projectId: 'bp-link', projectTitle: 'Link-in-Bio', source: 'blueprint', stepTitle: 'Style pill link buttons with hover lift', category: 'CSS', status: 'completed', completedAt: '2026-12-08T14:40:00.000Z', userNote: 'Added 1px subtle border and transition.' },
  { id: 't-3', projectId: 'bp-link', projectTitle: 'Link-in-Bio', source: 'blueprint', stepTitle: 'Add click copy-link feedback toast', category: 'JS', status: 'in-progress', completedAt: null, userNote: 'Check clipboard fallback in Safari.' },
  { id: 't-4', projectId: 'bp-saas', projectTitle: 'SaaS Landing Page', source: 'blueprint', stepTitle: 'Build responsive 3-tier pricing grid', category: 'Responsive', status: 'pending', completedAt: null, userNote: '' },
  { id: 't-5', projectId: 'ai-hero', projectTitle: 'Screenshot AI: Studio Hero', source: 'screenshot-ai', stepTitle: 'Match split hero typography scale', category: 'CSS', status: 'completed', completedAt: '2026-12-09T09:20:00.000Z', userNote: 'Matched Inter 700 heading hierarchy.' },
  { id: 't-6', projectId: 'ai-hero', projectTitle: 'Screenshot AI: Studio Hero', source: 'screenshot-ai', stepTitle: 'Wire mobile drawer navigation toggle', category: 'JS', status: 'in-progress', completedAt: null, userNote: 'Need Escape key handler.' },
  { id: 't-7', projectId: 'bp-cafe', projectTitle: 'Local Café', source: 'blueprint', stepTitle: 'Publish static preview bundle', category: 'Deploy', status: 'pending', completedAt: null, userNote: 'Verify favicon and OpenGraph meta.' },
];

const INITIAL_LEARNER_RECORDS = [
  { id: 'lr-1', learnerName: 'Maya Lin', activeProject: 'SaaS Landing Page', source: 'blueprint', completedSteps: 6, totalSteps: 8, status: 'needs-followup', lastActivity: '12 mins ago', adminNote: 'Pricing grid breaks below 400px — review flex wrap.', verified: false },
  { id: 'lr-2', learnerName: 'Jordan Brooks', activeProject: 'Screenshot AI: Studio Hero', source: 'screenshot-ai', completedSteps: 5, totalSteps: 5, status: 'done', lastActivity: '38 mins ago', adminNote: 'Clean responsive layout verified.', verified: true },
  { id: 'lr-3', learnerName: 'Elena Alvarez', activeProject: 'Link-in-Bio', source: 'blueprint', completedSteps: 3, totalSteps: 5, status: 'in-progress', lastActivity: '1 hour ago', adminNote: '', verified: false },
  { id: 'lr-4', learnerName: 'Noah Patel', activeProject: 'Local Café', source: 'blueprint', completedSteps: 4, totalSteps: 7, status: 'needs-followup', lastActivity: '2 hours ago', adminNote: 'Menu image aspect ratio needs object-fit: cover.', verified: false },
  { id: 'lr-5', learnerName: 'Sofia Rossi', activeProject: 'Personal Portfolio', source: 'blueprint', completedSteps: 6, totalSteps: 6, status: 'done', lastActivity: '4 hours ago', adminNote: 'Approved for showcase.', verified: true },
  { id: 'lr-6', learnerName: 'Liam Chen', activeProject: 'Screenshot AI: Bento Grid', source: 'screenshot-ai', completedSteps: 3, totalSteps: 6, status: 'needs-followup', lastActivity: '5 hours ago', adminNote: 'Check mobile column collapse on Step 4.', verified: false },
];

function mergeProjectTasks(existingTasks, project) {
  const byId = new Map(existingTasks.map((t) => [t.id, t]));
  const title = project.projectTitle || project.title || 'Untitled Blueprint';
  const incoming = project.steps.map((step, idx) => {
    const id = step.taskId || `${project.id}-${step.id || idx + 1}`;
    const prevTask = byId.get(id);
    return {
      id,
      projectId: project.id,
      projectTitle: title,
      source: project.source === 'screenshot-ai' ? 'screenshot-ai' : 'blueprint',
      stepTitle: step.title || step.stepTitle || `Step ${idx + 1}`,
      category: step.category || 'HTML',
      status: prevTask?.status || step.status || 'pending',
      completedAt: prevTask?.completedAt || null,
      userNote: prevTask?.userNote ?? step.userNote ?? '',
    };
  });
  const incomingIds = new Set(incoming.map((t) => t.id));
  return [...incoming, ...existingTasks.filter((t) => !incomingIds.has(t.id))];
}

function readInitialProgress() {
  const stored = getItem(STORAGE_KEYS.PROGRESS, null);
  return stored && Array.isArray(stored.userTasks) && Array.isArray(stored.learnerRecords)
    ? stored
    : { userTasks: INITIAL_USER_TASKS, learnerRecords: INITIAL_LEARNER_RECORDS };
}

/**
 * Synchronized progress & custom AI projects store persisted to localStorage.
 */
export function ProjectProgressProvider({ children }) {
  const { user } = useAuth();
  const [progress, setProgress] = useState(readInitialProgress);
  const [customProjects, setCustomProjects] = useState(() => {
    const stored = getItem(STORAGE_KEYS.CUSTOM_PROJECTS, []);
    return Array.isArray(stored) ? stored : [];
  });

  useEffect(() => { setItem(STORAGE_KEYS.PROGRESS, progress); }, [progress]);
  useEffect(() => { setItem(STORAGE_KEYS.CUSTOM_PROJECTS, customProjects); }, [customProjects]);

  const toggleStepStatus = useCallback((taskId) => {
    setProgress((prev) => {
      let projectId = null;
      const userTasks = prev.userTasks.map((task) => {
        if (task.id !== taskId) return task;
        projectId = task.projectId;
        const done = task.status !== 'completed';
        return { ...task, status: done ? 'completed' : 'pending', completedAt: done ? new Date().toISOString() : null };
      });
      const learnerRecords = prev.learnerRecords.map((rec) => {
        if (!projectId || rec.projectId !== projectId) return rec;
        const completedSteps = userTasks.filter((t) => t.projectId === projectId && t.status === 'completed').length;
        const nextStatus = rec.status === 'needs-followup' ? 'needs-followup' : completedSteps >= rec.totalSteps ? 'done' : 'in-progress';
        return { ...rec, completedSteps, status: nextStatus, lastActivity: 'Just now' };
      });
      return { userTasks, learnerRecords };
    });
  }, []);

  const updateUserNote = useCallback((taskId, note) => {
    setProgress((prev) => ({
      ...prev,
      userTasks: prev.userTasks.map((t) => (t.id === taskId ? { ...t, userNote: note } : t)),
    }));
  }, []);

  const syncProjectSteps = useCallback((project) => {
    if (!project || !Array.isArray(project.steps)) return;
    setProgress((prev) => ({ ...prev, userTasks: mergeProjectTasks(prev.userTasks, project) }));
  }, []);

  const addCustomProject = useCallback((project) => {
    if (!project?.id) return;
    setCustomProjects((prev) => [project, ...prev.filter((p) => p.id !== project.id)]);
    setProgress((prev) => {
      const userTasks = Array.isArray(project.steps) ? mergeProjectTasks(prev.userTasks, project) : prev.userTasks;
      const record = {
        id: `lr-${project.id}`, projectId: project.id, learnerName: user?.name || 'Demo User',
        activeProject: project.projectTitle, source: 'screenshot-ai', completedSteps: 0,
        totalSteps: project.steps?.length || 5, status: 'in-progress', lastActivity: 'Just now',
        adminNote: project.isDemoAI ? 'Generated in Demo AI Mode' : 'Generated via Vision AI', verified: false,
      };
      return { userTasks, learnerRecords: [record, ...prev.learnerRecords.filter((r) => r.id !== record.id)] };
    });
  }, [user?.name]);

  const patchLearner = useCallback((id, patch) => {
    setProgress((prev) => ({
      ...prev,
      learnerRecords: prev.learnerRecords.map((r) => (r.id === id ? { ...r, ...patch, lastActivity: 'Just now' } : r)),
    }));
  }, []);

  const updateAdminNote = useCallback((id, adminNote) => patchLearner(id, { adminNote }), [patchLearner]);
  const flagForFollowUp = useCallback((id) => patchLearner(id, { status: 'needs-followup', verified: false }), [patchLearner]);
  const markLearnerVerified = useCallback((id) => patchLearner(id, { status: 'done', verified: true }), [patchLearner]);

  const value = useMemo(() => ({
    userTasks: progress.userTasks,
    learnerRecords: progress.learnerRecords,
    customProjects,
    completedCount: progress.userTasks.filter((t) => t.status === 'completed').length,
    pendingFollowUpsCount: progress.learnerRecords.filter((r) => r.status === 'needs-followup').length,
    toggleStepStatus, updateUserNote, syncProjectSteps, addCustomProject,
    updateAdminNote, flagForFollowUp, markLearnerVerified,
  }), [progress, customProjects, toggleStepStatus, updateUserNote, syncProjectSteps, addCustomProject, updateAdminNote, flagForFollowUp, markLearnerVerified]);

  return <ProjectProgressContext.Provider value={value}>{children}</ProjectProgressContext.Provider>;
}

/**
 * Access synchronized user tasks, custom AI projects, admin records, and actions.
 */
export function useProjectProgress() {
  const ctx = useContext(ProjectProgressContext);
  if (!ctx) throw new Error('useProjectProgress must be used within a ProjectProgressProvider.');
  return ctx;
}

export default ProjectProgressContext;
