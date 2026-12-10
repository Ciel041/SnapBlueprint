import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Home,
  LayoutDashboard,
  LayoutGrid,
  ListChecks,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo.jsx';

const NAV_BY_ROLE = {
  admin: [
    { to: '/', label: 'Studio Home', icon: Home, end: true },
    { to: '/admin', label: 'Dashboard Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/follow-ups', label: 'Follow-Up List', icon: ListChecks },
  ],
  user: [
    { to: '/', label: 'Studio Home', icon: Home, end: true },
    { to: '/learn', label: 'Blueprint Gallery', icon: LayoutGrid, end: true },
    { to: '/learn/follow-ups', label: 'My Follow-Up List', icon: ListChecks },
  ],
  guest: [
    { to: '/', label: 'Studio Home', icon: Home, end: true },
    { to: '/workspace/link-in-bio', label: 'Coding Workspace', icon: Code2 },
    { to: '/follow-ups', label: 'Follow-Up List', icon: ListChecks },
  ],
};

/**
 * Collapsible fixed left sidebar with role-based navigation and mobile drawer support.
 */
export default function Sidebar({
  role = 'guest',
  collapsed = false,
  mobileOpen = false,
  onToggleCollapse,
  onCloseMobile,
}) {
  const navItems = NAV_BY_ROLE[role] || NAV_BY_ROLE.guest;

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="sb-sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onCloseMobile}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <aside
        className={`sb-sidebar ${mobileOpen ? 'is-mobile-open' : ''}`.trim()}
        aria-label="Primary navigation"
      >
        <div className="sb-sidebar__header">
          <BrandLogo collapsed={collapsed && !mobileOpen} size="sm" />
          <button
            type="button"
            className="sb-sidebar__mobile-close"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sb-sidebar__nav">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onCloseMobile}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                `sb-nav-link ${isActive ? 'is-active' : ''}`.trim()
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="sb-nav-link__pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="sb-nav-link__content">
                    <Icon size={18} strokeWidth={2} />
                    <span className="sb-nav-link__label">{label}</span>
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sb-sidebar__footer">
          <button
            type="button"
            className="sb-collapse-btn"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            <span className="sb-collapse-btn__label">Collapse</span>
          </button>
        </div>
      </aside>
    </>
  );
}
