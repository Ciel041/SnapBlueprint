import { Eye, EyeOff, Lock, Moon, Sun, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import BrandLogo from '../components/common/BrandLogo.jsx';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import { TAGLINE } from '../config/brandConfig.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const ROLE_HOME = { admin: '/admin', user: '/learn' };

/**
 * Centered authentication card with password-protected Admin access,
 * Learner demo login, and Light/Dark mode toggle.
 */
export default function LoginPage() {
  const location = useLocation();
  const initialRole = new URLSearchParams(location.search).get('role') === 'admin' ? 'admin' : 'user';

  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState(initialRole === 'admin' ? 'admin@snapblueprint.dev' : '');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(initialRole);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const { login, signup, demoLogin } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const isSignup = mode === 'signup';
  const isAdminRole = role === 'admin';

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    try {
      const signedIn = isSignup ? signup(name, email, password, role) : login(email, password, role);
      navigate(ROLE_HOME[signedIn.role], { replace: true });
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    }
  };

  const handleLearnerDemo = () => {
    setError('');
    const signedIn = demoLogin('user');
    navigate(ROLE_HOME[signedIn.role], { replace: true });
  };

  return (
    <div className="sb-login-page tex-paper" style={{ position: 'relative' }}>
      <div style={{ position: 'fixed', top: 18, right: 18, zIndex: 20 }}>
        <button
          type="button"
          className="playful-theme-btn"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={14} /> : <Moon size={14} />}
          <span>{isDark ? 'LIGHT' : 'DARK'}</span>
        </button>
      </div>

      <div className="sb-login-card" style={{ margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <Card padding="lg">
          <div className="sb-login-brand">
            <BrandLogo size="lg" />
            <p className="sb-login-tagline">{TAGLINE}</p>
          </div>

          <div className="sb-segmented" role="tablist" aria-label="Authentication mode">
            {['login', 'signup'].map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={mode === item}
                className={`sb-segmented__btn ${mode === item ? 'is-active' : ''}`}
                onClick={() => switchMode(item)}
              >
                {item === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          <form className="sb-form" onSubmit={handleSubmit} noValidate>
            <div className="sb-field">
              <span className="sb-label">Workspace Role</span>
              <div className="sb-segmented" style={{ marginBottom: 0 }}>
                {[{ id: 'user', label: 'Learner' }, { id: 'admin', label: 'Admin (Password)' }].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setRole(opt.id);
                      setError('');
                      if (opt.id === 'admin' && !email) setEmail('admin@snapblueprint.dev');
                    }}
                    className={`sb-segmented__btn ${role === opt.id ? 'is-active' : ''}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {isSignup && (
              <div className="sb-field">
                <label className="sb-label" htmlFor="auth-name">Full Name</label>
                <input
                  id="auth-name"
                  className="sb-input"
                  type="text"
                  placeholder="Alex Morgan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                />
              </div>
            )}

            <div className="sb-field">
              <label className="sb-label" htmlFor="auth-email">Email Address</label>
              <input
                id="auth-email"
                className="sb-input"
                type="email"
                placeholder={isAdminRole ? 'admin@snapblueprint.dev' : 'you@example.com'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div className="sb-field">
              <label className="sb-label" htmlFor="auth-password">
                {isAdminRole ? 'Admin Access Password' : 'Password'}
              </label>
              <div className="sb-input-wrap">
                <input
                  id="auth-password"
                  className="sb-input sb-input--with-action"
                  type={showPassword ? 'text' : 'password'}
                  placeholder={isAdminRole ? 'Enter admin password' : 'Minimum 6 characters'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                />
                <button
                  type="button"
                  className="sb-input-action"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && <div className="sb-error-text" role="alert">{error}</div>}

            <Button type="submit" variant="primary" size="lg" fullWidth>
              {isAdminRole && <Lock size={15} />}
              <span>{isAdminRole ? 'Unlock Admin Console' : isSignup ? 'Create Account' : 'Sign In'}</span>
            </Button>
          </form>

          <div className="sb-divider">or try as a learner</div>

          <Button variant="secondary" size="md" fullWidth onClick={handleLearnerDemo}>
            <User size={16} />
            <span>Continue as Demo Learner</span>
          </Button>

          <div style={{ textAlign: 'center', marginTop: 14 }}>
            <Link to="/" style={{ fontFamily: 'var(--font-hud)', fontSize: 11, color: 'var(--text-secondary)', textDecoration: 'underline' }}>
              ← BACK TO STUDIO SHOWCASE
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
