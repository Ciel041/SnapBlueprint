import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, LogIn, LogOut, Menu, Moon, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext.jsx';
import Badge from '../common/Badge.jsx';
import Button from '../common/Button.jsx';

function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'SB';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

/**
 * Sticky header displaying page title, Light/Dark mode toggle, and user menu.
 */
export default function Topbar({ title, user, onOpenMobile, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const roleLabel = user?.role === 'admin' ? 'Admin' : 'User';
  const roleVariant = user?.role === 'admin' ? 'accent' : 'done';
  const initials = getInitials(user?.name);

  return (
    <header className="sb-topbar">
      <div className="sb-topbar__left">
        <button
          type="button"
          className="sb-topbar__menu-btn"
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>
        <h1 className="sb-topbar__title">{title}</h1>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          type="button"
          className="playful-theme-btn"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={14} /> : <Moon size={14} />}
          <span>{isDark ? 'Light' : 'Dark'}</span>
        </button>

        {!user ? (
          <Button variant="primary" size="sm" onClick={() => navigate('/login')}>
            <LogIn size={14} />
            <span>Sign In</span>
          </Button>
        ) : (
          <div className="sb-user-menu" ref={menuRef}>
            <button
              type="button"
              className="sb-user-trigger"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
            >
              <span className="sb-avatar" aria-hidden="true">
                {initials}
              </span>
              <span className="sb-user-trigger__name">{user?.name || 'Member'}</span>
              <Badge variant={roleVariant}>{roleLabel}</Badge>
              <ChevronDown size={15} />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  className="sb-user-dropdown"
                  role="menu"
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                >
                  <div className="sb-user-dropdown__meta">
                    <div className="sb-user-dropdown__name">{user?.name}</div>
                    <div className="sb-user-dropdown__email">{user?.email}</div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="sb-user-dropdown__logout"
                    onClick={() => {
                      setMenuOpen(false);
                      onLogout();
                    }}
                  >
                    <LogOut size={15} />
                    <span>Logout</span>
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </header>
  );
}
