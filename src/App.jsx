import { AnimatePresence } from 'framer-motion';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import DashboardLayout from './components/layout/DashboardLayout.jsx';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { ProjectProgressProvider } from './context/ProjectProgressContext.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import FollowUpPage from './pages/FollowUpPage.jsx';
import LandingStudioPage from './pages/LandingStudioPage.jsx';
import LearnGalleryPage from './pages/LearnGalleryPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import WorkspacePage from './pages/WorkspacePage.jsx';

const ROLE_HOME = { admin: '/admin', user: '/learn' };

function ProtectedRoute({ allowedRole, children }) {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={ROLE_HOME[user.role] || '/'} replace />;
  }
  return children;
}

function GuestRoute({ children }) {
  const { user, isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to={ROLE_HOME[user.role] || '/learn'} replace /> : children;
}

function AppRoutes() {
  const location = useLocation();
  const sectionKey = location.pathname === '/'
    ? 'studio'
    : location.pathname === '/login'
      ? 'guest'
      : location.pathname.startsWith('/admin')
        ? 'admin'
        : 'app';

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={sectionKey}>
        <Route path="/" element={<LandingStudioPage />} />
        <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />

        <Route element={<DashboardLayout />}>
          <Route path="/workspace/:projectId" element={<WorkspacePage />} />
          <Route path="/follow-ups" element={<FollowUpPage />} />
        </Route>

        <Route path="/admin" element={<ProtectedRoute allowedRole="admin"><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="follow-ups" element={<FollowUpPage />} />
        </Route>

        <Route path="/learn" element={<ProtectedRoute allowedRole="user"><DashboardLayout /></ProtectedRoute>}>
          <Route index element={<LearnGalleryPage />} />
          <Route path="workspace/:projectId" element={<WorkspacePage />} />
          <Route path="follow-ups" element={<FollowUpPage />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

/**
 * Root application router, auth provider, and animated route boundaries.
 */
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProjectProgressProvider>
          <AppRoutes />
        </ProjectProgressProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
