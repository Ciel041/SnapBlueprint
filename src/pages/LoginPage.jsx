import { Eye, EyeOff, ShieldCheck, User } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import BrandLogo from '../components/common/BrandLogo.jsx';
import Button from '../components/common/Button.jsx';
import Card from '../components/common/Card.jsx';
import HybridWebGLStage from '../components/webgl/HybridWebGLStage.jsx';
import SectionDepthTransition from '../components/webgl/SectionDepthTransition.jsx';
import { TAGLINE } from '../config/brandConfig.js';
import { useAuth } from '../context/AuthContext.jsx';
import '../styles/hybrid3d.css';

const ROLE_HOME = { admin: '/admin', user: '/learn' };

/**
 * Centered authentication card with Login/Sign-Up toggle and one-click Demo logins.
 */
export default function LoginPage() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const { login, signup, demoLogin } = useAuth();
  const navigate = useNavigate();
  const isSignup = mode === 'signup';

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

  const handleDemo = (demoRole) => {
    setError('');
    const signedIn = demoLogin(demoRole);
    navigate(ROLE_HOME[signedIn.role], { replace: true });
  };

  return (
    <div className="sb-login-page hybrid-stage-wrapper tex-paper">
      <HybridWebGLStage variant="login" />
      <SectionDepthTransition className="sb-login-card hybrid-foreground" style={{ margin: '0 auto' }}>
        <Card padding="lg" className="surface-glass-white">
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
            {isSignup && (
              <div className="sb-field">
                <label className="sb-label" htmlFor="auth-name">Full Name</label>
                <input id="auth-name" className="sb-input" type="text" placeholder="Alex Morgan"
                  value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
              </div>
            )}

            <div className="sb-field">
              <label className="sb-label" htmlFor="auth-email">Email Address</label>
              <input id="auth-email" className="sb-input" type="email" placeholder="you@example.com"
                value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </div>

            <div className="sb-field">
              <label className="sb-label" htmlFor="auth-password">Password</label>
              <div className="sb-input-wrap">
                <input id="auth-password" className="sb-input sb-input--with-action"
                  type={showPassword ? 'text' : 'password'} placeholder="Minimum 6 characters"
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isSignup ? 'new-password' : 'current-password'} />
                <button type="button" className="sb-input-action"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}>
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="sb-field">
              <span className="sb-label">Workspace Role</span>
              <div className="sb-segmented" style={{ marginBottom: 0 }}>
                {[{ id: 'user', label: 'Learner' }, { id: 'admin', label: 'Admin' }].map((opt) => (
                  <button key={opt.id} type="button" onClick={() => setRole(opt.id)}
                    className={`sb-segmented__btn ${role === opt.id ? 'is-active' : ''}`}>
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {error && <div className="sb-error-text" role="alert">{error}</div>}

            <Button type="submit" variant="primary" size="lg" fullWidth>
              {isSignup ? 'Create Account' : 'Sign In'}
            </Button>
          </form>

          <div className="sb-divider">or continue instantly</div>

          <div className="sb-demo-grid">
            <Button variant="secondary" size="md" onClick={() => handleDemo('admin')}>
              <ShieldCheck size={16} />
              <span>Login as Admin</span>
            </Button>
            <Button variant="secondary" size="md" onClick={() => handleDemo('user')}>
              <User size={16} />
              <span>Login as User</span>
            </Button>
          </div>
          <div style={{ textAlign: 'center', marginTop: 14 }}>
            <Link to="/" style={{ fontFamily: 'var(--font-hud)', fontSize: 11, color: 'var(--text-secondary)', textDecoration: 'underline' }}>
              ← BACK TO STUDIO SHOWCASE
            </Link>
          </div>
        </Card>
      </SectionDepthTransition>
    </div>
  );
}
