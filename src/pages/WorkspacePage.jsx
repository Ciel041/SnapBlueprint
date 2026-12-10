import { ArrowLeft, ListChecks } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CodeEditor from '../components/builder/CodeEditor.jsx';
import LivePreviewFrame from '../components/builder/LivePreviewFrame.jsx';
import StepSidebar from '../components/builder/StepSidebar.jsx';
import Badge from '../components/common/Badge.jsx';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import DesignTokensBar from '../components/screenshot/DesignTokensBar.jsx';
import { DEFAULT_PROJECTS } from '../config/defaultProjects.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useProjectProgress } from '../context/ProjectProgressContext.jsx';
import { getItem, setItem } from '../services/storageService.js';
import '../styles/builder.css';
import '../styles/dashboard.css';

const WORKSPACE_CODE_KEY = 'snapblueprint_workspace_code';
const MOBILE_TABS = [
  { id: 'steps', label: 'Steps' },
  { id: 'code', label: 'Code' },
  { id: 'preview', label: 'Preview' },
];

/**
 * Interactive 3-pane workspace resolving both default blueprints and AI screenshot projects.
 */
export default function WorkspacePage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { userTasks, customProjects, syncProjectSteps, toggleStepStatus } = useProjectProgress();
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [mobileTab, setMobileTab] = useState('steps');
  const [savedCodeMap, setSavedCodeMap] = useState(() => getItem(WORKSPACE_CODE_KEY, {}));

  const project = useMemo(() => {
    const all = [...customProjects, ...DEFAULT_PROJECTS];
    return all.find((p) => p.id === projectId || p.slug === projectId) || null;
  }, [customProjects, projectId]);

  useEffect(() => {
    if (!project?.steps?.length) return;
    const existingIds = new Set(userTasks.map((t) => t.id));
    if (project.steps.some((step) => !existingIds.has(`${project.id}-${step.id}`))) {
      syncProjectSteps({ ...project, title: project.projectTitle });
    }
  }, [project, userTasks, syncProjectSteps]);

  if (!project) {
    return (
      <Card style={{ textAlign: 'center', padding: '40px 24px' }}>
        <h2 style={{ margin: '0 0 8px', fontSize: '1.125rem' }}>Blueprint not found</h2>
        <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          The requested blueprint could not be located.
        </p>
        <Button variant="primary" size="md" onClick={() => navigate('/learn')}>
          <ArrowLeft size={15} /><span>Back to Blueprint Gallery</span>
        </Button>
      </Card>
    );
  }

  const currentStep = project.steps[activeStepIndex] || project.steps[0];
  const currentCode = savedCodeMap?.[project.id]?.[currentStep.id] || currentStep.starterCode;
  const completedStepIds = new Set(
    userTasks
      .filter((t) => t.projectId === project.id && t.status === 'completed')
      .map((t) => t.id.replace(`${project.id}-`, '')),
  );

  const persistMap = (nextMap) => {
    setSavedCodeMap(nextMap);
    setItem(WORKSPACE_CODE_KEY, nextMap);
  };

  const handleCodeChange = (nextCode) => {
    persistMap({
      ...savedCodeMap,
      [project.id]: { ...(savedCodeMap[project.id] || {}), [currentStep.id]: nextCode },
    });
  };

  const handleResetStep = () => {
    const projectEdits = { ...(savedCodeMap[project.id] || {}) };
    delete projectEdits[currentStep.id];
    persistMap({ ...savedCodeMap, [project.id]: projectEdits });
  };

  return (
    <div className="sb-workspace-page">
      <div className="sb-workspace-bar">
        <div className="sb-workspace-bar__left">
          <Button variant="secondary" size="sm" onClick={() => navigate(user ? '/learn' : '/')}>
            <ArrowLeft size={14} /><span>{user ? 'Gallery' : 'Studio'}</span>
          </Button>
          <h2 className="sb-workspace-title">{project.projectTitle}</h2>
          <Badge variant="neutral">{project.difficulty}</Badge>
          {project.source === 'screenshot-ai' && <Badge variant="accent">Screenshot AI</Badge>}
          <Badge variant={completedStepIds.size === project.steps.length ? 'done' : 'accent'}>
            {completedStepIds.size} / {project.steps.length} Done
          </Badge>
        </div>

        <Button variant="ghost" size="sm" onClick={() => navigate(user ? '/learn/follow-ups' : '/follow-ups')}>
          <ListChecks size={14} /><span>My Follow-Up List</span>
        </Button>
      </div>

      <DesignTokensBar project={project} />

      <div className="sb-mobile-tabs">
        <div className="sb-file-tabs" role="tablist" aria-label="Workspace panels">
          {MOBILE_TABS.map((tab) => (
            <button
              key={tab.id} type="button" role="tab" aria-selected={mobileTab === tab.id}
              className={`sb-file-tab ${mobileTab === tab.id ? 'is-active' : ''}`}
              onClick={() => setMobileTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="sb-workspace-grid">
        <StepSidebar
          project={project} activeStepIndex={activeStepIndex} onSelectStep={setActiveStepIndex}
          completedStepIds={completedStepIds} onToggleStepDone={(s) => toggleStepStatus(`${project.id}-${s.id}`)}
          className={mobileTab !== 'steps' ? 'is-mobile-hidden' : ''}
        />
        <CodeEditor
          code={currentCode} onChange={handleCodeChange} onResetStep={handleResetStep} slug={project.slug}
          className={mobileTab !== 'code' ? 'is-mobile-hidden' : ''}
        />
        <LivePreviewFrame
          code={currentCode}
          referenceImage={project.referenceImage}
          className={mobileTab !== 'preview' ? 'is-mobile-hidden' : ''}
        />
      </div>
    </div>
  );
}
