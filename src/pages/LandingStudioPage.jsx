import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CornerHUD from '../components/hud/CornerHUD.jsx';
import FullscreenMenuOverlay from '../components/hud/FullscreenMenuOverlay.jsx';
import PlayfulScrollRail from '../components/playful/PlayfulScrollRail.jsx';
import ScreenshotUploader from '../components/screenshot/ScreenshotUploader.jsx';
import BlueprintIndexSection from '../components/sections/BlueprintIndexSection.jsx';
import HeroBlueprintSection from '../components/sections/HeroBlueprintSection.jsx';
import MacropadFooterSection from '../components/sections/MacropadFooterSection.jsx';
import MonolithCardsSection from '../components/sections/MonolithCardsSection.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useProjectProgress } from '../context/ProjectProgressContext.jsx';
import '../styles/builder.css';
import '../styles/studio3d.css';

/**
 * 4-section Playful Studio showcase:
 * 1. Hero -> 2. Blueprint Index -> 3. About Us & Swipeable Card Stack -> 4. Contact Deck.
 */
export default function LandingStudioPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [uploaderOpen, setUploaderOpen] = useState(false);
  const [toyResetCount, setToyResetCount] = useState(0);
  const navigate = useNavigate();
  const { user, demoLogin } = useAuth();
  const { addCustomProject } = useProjectProgress();

  const openWorkspace = useCallback((projectId) => navigate(`/workspace/${projectId}`), [navigate]);
  const openAdminGate = useCallback(() => {
    navigate(user?.role === 'admin' ? '/admin' : '/login?role=admin');
  }, [navigate, user?.role]);

  const handleTriggerAction = (action) => {
    if (!action) return;
    if (action.type === 'snap') setUploaderOpen(true);
    else if (action.type === 'workspace') openWorkspace(action.id || 'link-in-bio');
  };

  const handleMenuSelect = (id) => {
    if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
    else if (id === 'index') document.getElementById('index')?.scrollIntoView({ behavior: 'smooth' });
    else if (id === 'cards') document.getElementById('cards')?.scrollIntoView({ behavior: 'smooth' });
    else if (id === 'snap') setUploaderOpen(true);
    else if (id === 'workspace') openWorkspace('link-in-bio');
    else if (id === 'contacts') document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' });
    else if (id === 'admin') openAdminGate();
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
      />

      <PlayfulScrollRail />

      <FullscreenMenuOverlay
        isOpen={menuOpen}
        activeKey="home"
        onClose={() => setMenuOpen(false)}
        onSelect={handleMenuSelect}
      />

      <HeroBlueprintSection
        toyResetCount={toyResetCount}
        onResetToys={() => setToyResetCount((prev) => prev + 1)}
        onDemoUser={() => { demoLogin('user'); navigate('/learn'); }}
        onOpenAdmin={openAdminGate}
      />

      <BlueprintIndexSection onOpenProject={openWorkspace} />
      <MonolithCardsSection onTriggerAction={handleTriggerAction} />
      <MacropadFooterSection keyboardDisabled={uploaderOpen || menuOpen} />

      <ScreenshotUploader
        isOpen={uploaderOpen}
        onClose={() => setUploaderOpen(false)}
        onProjectGenerated={handleProjectGenerated}
      />
    </div>
  );
}
