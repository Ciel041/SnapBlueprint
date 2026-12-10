import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CornerHUD from '../components/hud/CornerHUD.jsx';
import FullscreenMenuOverlay from '../components/hud/FullscreenMenuOverlay.jsx';
import ScreenshotUploader from '../components/screenshot/ScreenshotUploader.jsx';
import BlueprintIndexSection from '../components/sections/BlueprintIndexSection.jsx';
import HeroBlueprintSection from '../components/sections/HeroBlueprintSection.jsx';
import MacropadFooterSection from '../components/sections/MacropadFooterSection.jsx';
import MonolithCardsSection from '../components/sections/MonolithCardsSection.jsx';
import PortalExploreSection from '../components/sections/PortalExploreSection.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useProjectProgress } from '../context/ProjectProgressContext.jsx';
import '../styles/builder.css';
import '../styles/studio3d.css';

/**
 * 5-section Hybrid 2D/3D Studio showcase page with CornerHUD and FullscreenMenuOverlay.
 */
export default function LandingStudioPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [ambientMotion, setAmbientMotion] = useState(true);
  const [uploaderOpen, setUploaderOpen] = useState(false);
  const navigate = useNavigate();
  const { user, demoLogin } = useAuth();
  const { addCustomProject } = useProjectProgress();

  const openWorkspace = (projectId) => navigate(`/workspace/${projectId}`);

  const handleTriggerAction = (action) => {
    if (!action) return;
    if (action.type === 'snap') setUploaderOpen(true);
    else if (action.type === 'workspace') openWorkspace(action.id || 'link-in-bio');
    else if (action.type === 'followups') navigate('/follow-ups');
    else if (action.type === 'admin') navigate(user?.role === 'admin' ? '/admin' : '/login');
  };

  const handleMenuSelect = (id) => {
    if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
    else if (id === 'blueprints') document.getElementById('blueprints')?.scrollIntoView({ behavior: 'smooth' });
    else if (id === 'snap') setUploaderOpen(true);
    else if (id === 'workspace') openWorkspace('link-in-bio');
    else if (id === 'followups') navigate('/follow-ups');
    else if (id === 'admin') navigate(user?.role === 'admin' ? '/admin' : '/login');
  };

  const handleMacropadKey = (keyId) => {
    if (keyId === 'snap') setUploaderOpen(true);
    else if (keyId === 'portfolio') openWorkspace('personal-portfolio');
    else if (keyId === 'saas') openWorkspace('saas-landing');
    else if (keyId === 'cafe') openWorkspace('local-cafe');
    else if (keyId === 'followups') navigate('/follow-ups');
    else if (keyId === 'admin') navigate(user?.role === 'admin' ? '/admin' : '/login');
    else if (keyId === 'start') openWorkspace('link-in-bio');
  };

  const handleProjectGenerated = (project) => {
    addCustomProject(project);
    setUploaderOpen(false);
    openWorkspace(project.id);
  };

  return (
    <div className="studio-page">
      <CornerHUD
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onOpenSnapModal={() => setUploaderOpen(true)}
        ambientMotion={ambientMotion}
        onToggleAmbient={() => setAmbientMotion((prev) => !prev)}
      />

      <FullscreenMenuOverlay
        isOpen={menuOpen}
        activeKey="home"
        onClose={() => setMenuOpen(false)}
        onSelect={handleMenuSelect}
      />

      <HeroBlueprintSection
        ambientMotion={ambientMotion}
        onDemoUser={() => { demoLogin('user'); navigate('/learn'); }}
        onDemoAdmin={() => { demoLogin('admin'); navigate('/admin'); }}
      />

      <MonolithCardsSection ambientMotion={ambientMotion} onTriggerAction={handleTriggerAction} />
      <BlueprintIndexSection ambientMotion={ambientMotion} onOpenProject={openWorkspace} />
      <PortalExploreSection ambientMotion={ambientMotion} onLaunchWorkspace={() => openWorkspace('link-in-bio')} />
      <MacropadFooterSection ambientMotion={ambientMotion} onTriggerKey={handleMacropadKey} />

      <ScreenshotUploader
        isOpen={uploaderOpen}
        onClose={() => setUploaderOpen(false)}
        onProjectGenerated={handleProjectGenerated}
      />
    </div>
  );
}
