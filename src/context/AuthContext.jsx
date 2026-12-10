import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../config/brandConfig.js';
import { getItem, removeItem, setItem } from '../services/storageService.js';

const AuthContext = createContext(null);

/**
 * Password required for Admin console access.
 * Change this value to customize your admin password.
 */
export const ADMIN_ACCESS_PASSWORD = 'admin2026';

const DEMO_USER_ACCOUNT = {
  id: 'demo-user',
  name: 'Demo Learner',
  email: 'learner@snapblueprint.dev',
  role: 'user',
};

function normalizeRole(role) {
  return role === 'admin' ? 'admin' : 'user';
}

function isValidStoredUser(value) {
  return Boolean(
    value &&
      typeof value === 'object' &&
      typeof value.email === 'string' &&
      value.email.length > 0 &&
      (value.role === 'admin' || value.role === 'user'),
  );
}

function nameFromEmail(email) {
  const local = email.split('@')[0] || 'Member';
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function readInitialUser() {
  const stored = getItem(STORAGE_KEYS.AUTH, null);
  return isValidStoredUser(stored) ? stored : null;
}

/**
 * Provides authenticated user state with password-protected Admin access.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(readInitialUser);

  const persistUser = useCallback((nextUser) => {
    setItem(STORAGE_KEYS.AUTH, nextUser);
    setUser(nextUser);
    return nextUser;
  }, []);

  const login = useCallback(
    (email, password, role = 'user') => {
      const targetRole = normalizeRole(role);
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!/\S+@\S+\.\S+/.test(cleanEmail)) {
        throw new Error('Please enter a valid email address.');
      }
      if (targetRole === 'admin') {
        if (String(password || '') !== ADMIN_ACCESS_PASSWORD) {
          throw new Error('Incorrect admin password. Access denied.');
        }
      } else if (String(password || '').length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }
      return persistUser({
        id: `usr-${Date.now()}`,
        name: targetRole === 'admin' ? 'Admin' : nameFromEmail(cleanEmail),
        email: cleanEmail,
        role: targetRole,
      });
    },
    [persistUser],
  );

  const signup = useCallback(
    (name, email, password, role = 'user') => {
      const targetRole = normalizeRole(role);
      const cleanName = String(name || '').trim();
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (cleanName.length < 2) {
        throw new Error('Please enter your full name.');
      }
      if (!/\S+@\S+\.\S+/.test(cleanEmail)) {
        throw new Error('Please enter a valid email address.');
      }
      if (targetRole === 'admin') {
        if (String(password || '') !== ADMIN_ACCESS_PASSWORD) {
          throw new Error('Incorrect admin password. Admin accounts require the admin password.');
        }
      } else if (String(password || '').length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }
      return persistUser({
        id: `usr-${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        role: targetRole,
      });
    },
    [persistUser],
  );

  const demoLogin = useCallback(
    (role = 'user') => {
      if (normalizeRole(role) === 'admin') {
        throw new Error('Admin access requires a password.');
      }
      return persistUser({ ...DEMO_USER_ACCOUNT });
    },
    [persistUser],
  );

  const logout = useCallback(() => {
    removeItem(STORAGE_KEYS.AUTH);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      login,
      signup,
      demoLogin,
      logout,
    }),
    [user, login, signup, demoLogin, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return ctx;
}

export default AuthContext;
