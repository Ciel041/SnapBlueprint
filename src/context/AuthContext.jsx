import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../config/brandConfig.js';
import { getItem, removeItem, setItem } from '../services/storageService.js';

const AuthContext = createContext(null);

const DEMO_ACCOUNTS = {
  admin: {
    id: 'demo-admin',
    name: 'Demo Admin',
    email: 'admin@snapblueprint.dev',
    role: 'admin',
  },
  user: {
    id: 'demo-user',
    name: 'Demo User',
    email: 'learner@snapblueprint.dev',
    role: 'user',
  },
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
 * Provides authenticated user state and session actions persisted to localStorage.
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
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!/\S+@\S+\.\S+/.test(cleanEmail)) {
        throw new Error('Please enter a valid email address.');
      }
      if (String(password || '').length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }
      return persistUser({
        id: `usr-${Date.now()}`,
        name: nameFromEmail(cleanEmail),
        email: cleanEmail,
        role: normalizeRole(role),
      });
    },
    [persistUser],
  );

  const signup = useCallback(
    (name, email, password, role = 'user') => {
      const cleanName = String(name || '').trim();
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (cleanName.length < 2) {
        throw new Error('Please enter your full name.');
      }
      if (!/\S+@\S+\.\S+/.test(cleanEmail)) {
        throw new Error('Please enter a valid email address.');
      }
      if (String(password || '').length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }
      return persistUser({
        id: `usr-${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        role: normalizeRole(role),
      });
    },
    [persistUser],
  );

  const demoLogin = useCallback(
    (role = 'user') => {
      const target = DEMO_ACCOUNTS[normalizeRole(role)];
      return persistUser({ ...target });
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

/**
 * Access the current SnapBlueprint auth context.
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return ctx;
}

export default AuthContext;
