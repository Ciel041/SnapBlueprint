import { Camera, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Badge from '../components/common/Badge.jsx';
import Button from '../components/common/Button.jsx';
import BlueprintCard from '../components/gallery/BlueprintCard.jsx';
import BlueprintGallery from '../components/gallery/BlueprintGallery.jsx';
import ScreenshotUploader from '../components/screenshot/ScreenshotUploader.jsx';
import HybridWebGLStage from '../components/webgl/HybridWebGLStage.jsx';
import Interactive3DMenuOrb from '../components/webgl/Interactive3DMenuOrb.jsx';
import { useProjectProgress } from '../context/ProjectProgressContext.jsx';
import '../styles/builder.css';
import '../styles/dashboard.css';
import '../styles/hybrid3d.css';

/**
 * Learner Gallery page with Hybrid WebGL hero backdrop, AI Snap Mode, and 3D Menu Orb.
 */
export default function LearnGalleryPage() {
  const [uploaderOpen, setUploaderOpen] = useState(false);
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { customProjects, addCustomProject, userTasks } = useProjectProgress();

  const handleProjectGenerated = (project) => {
    addCustomProject(project);
    setUploaderOpen(false);
    navigate(`/learn/workspace/${project.id}`);
  };

  const resetFilters = () => {
    setDifficultyFilter('All');
    setSearchQuery('');
  };

  const countDone = (projectId) =>
    userTasks.filter((t) => t.projectId === projectId && t.status === 'completed').length;

  return (
    <div className="sb-gallery-page">
      <section
        className="sb-gallery-hero hybrid-stage-wrapper"
        style={{ backgroundColor: '#F8FAFC' }}
        aria-label="Blueprint starter hero"
      >
        <HybridWebGLStage variant="hero" />

        <div className="sb-gallery-hero__content hybrid-foreground">
          <Badge variant="accent" dot>
            Step-by-Step Website Builder
          </Badge>
          <h2 className="sb-gallery-hero__title">
            Upload a Screenshot or Pick a Blueprint
          </h2>
          <p className="sb-gallery-hero__sub">
            Snap any UI screenshot into a 5-step coding plan or start from a curated template below.
          </p>
        </div>

        <div className="sb-gallery-hero__actions hybrid-foreground">
          <Button variant="primary" size="lg" onClick={() => setUploaderOpen(true)}>
            <Camera size={17} />
            <span>Snap a Website (Upload Screenshot)</span>
          </Button>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Supports PNG, JPG, WEBP &amp; instant Sample Screenshots
          </span>
        </div>
      </section>

      {customProjects.length > 0 && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={16} style={{ color: 'var(--accent-primary)' }} />
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>
              Your Snapped Blueprints
            </h3>
            <Badge variant="accent">{customProjects.length}</Badge>
          </div>

          <div className="sb-gallery-grid">
            {customProjects.map((proj) => (
              <BlueprintCard key={proj.id} project={proj} completedCount={countDone(proj.id)} />
            ))}
          </div>
        </section>
      )}

      <BlueprintGallery
        difficultyFilter={difficultyFilter}
        onDifficultyChange={setDifficultyFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onResetFilters={resetFilters}
      />

      <Interactive3DMenuOrb
        onSnapScreenshot={() => setUploaderOpen(true)}
        onOpenFollowUps={() => navigate('/learn/follow-ups')}
        onResetFilters={resetFilters}
      />

      <ScreenshotUploader
        isOpen={uploaderOpen}
        onClose={() => setUploaderOpen(false)}
        onProjectGenerated={handleProjectGenerated}
      />
    </div>
  );
}
