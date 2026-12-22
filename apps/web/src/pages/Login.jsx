import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';

export default function Login() {
  const { user, signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@campustrack.local');
  const [password, setPassword] = useState('ChangeMe123!');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  if (user) return <Navigate to="/" replace />;
  async function submit(event) {
    event.preventDefault(); setError(''); setBusy(true);
    try { await signIn(email, password); navigate('/'); }
    catch (err) { setError(err.response?.data?.error || 'Unable to sign in. Check the API and credentials.'); }
    finally { setBusy(false); }
  }
  return <div className="login-page"><div className="login-art"><div className="brand brand-light"><span className="brand-mark">C</span><span>CampusTrack<small>STUDENT PORTAL</small></span></div><div className="art-copy"><span className="eyebrow">ONE CONNECTED CAMPUS</span><h1>Better visibility.<br/>Better outcomes.</h1><p>Keep student records, courses and attendance connected in one clear workspace.</p></div><div className="art-foot">A modern campus operations workspace</div></div><div className="login-panel"><form className="login-form" onSubmit={submit}><span className="eyebrow">WELCOME BACK</span><h2>Sign in to CampusTrack</h2><p className="muted">Use your administrator credentials to access the demo workspace.</p>{error && <div className="alert">{error}</div>}<label>Email address<input type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></label><label>Password<input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label><button className="primary-button full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in →'}</button><div className="demo-hint">Demo login is prefilled. Change the seeded password before deploying publicly.</div></form></div></div>;
}
