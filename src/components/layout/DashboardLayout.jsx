import { AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useLocation, useNavigate, useOutlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import MotionWrapper from '../common/MotionWrapper.jsx';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';

const ROUTE_TITLES = {
  '/admin': 'Dashboard Overview',
  '/admin/follow-ups': 'Follow-Up List',
  '/learn': 'Blueprint Gallery',
  '/learn/follow-ups': 'My Follow-Up List',
  '/follow-ups': 'My Follow-Up List',
};

/**
 * Responsive application shell with desktop sidebar, tablet icon rail, and mobile drawer.
 */
export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpenPath, setMobileOpenPath] = useState(null);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const outlet = useOutlet();

  const mobileOpen = mobileOpenPath === location.pathname;
  const pageTitle = location.pathname.includes('/workspace/')
    ? 'Coding Workspace'
    : ROUTE_TITLES[location.pathname] || 'SnapBlueprint';

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className={`sb-shell ${collapsed ? 'is-collapsed' : ''}`.trim()}>
      <Sidebar
        role={user?.role}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        onCloseMobile={() => setMobileOpenPath(null)}
      />

      <div className="sb-content-wrap">
        <Topbar
          title={pageTitle}
          user={user}
          onOpenMobile={() => setMobileOpenPath(location.pathname)}
          onLogout={handleLogout}
        />

        <main className="sb-main">
          <AnimatePresence mode="wait">
            <MotionWrapper key={location.pathname}>{outlet}</MotionWrapper>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
