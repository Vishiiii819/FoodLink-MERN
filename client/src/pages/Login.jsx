import { ArrowRight, HeartHandshake, LockKeyhole } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getApiError } from '../api/client';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function update(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(form);
      navigate(location.state?.from || '/dashboard', { replace: true });
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page page-width">
      <section className="auth-visual"><div className="auth-visual-mark"><HeartHandshake size={32} /></div><span className="eyebrow eyebrow-light">WELCOME BACK</span><h1>Good to see you doing good.</h1><p>Sign in to find available food donations and manage your NGO pickups.</p><div className="auth-visual-bottom">FoodLink · Every meal matters</div></section>
      <section className="auth-form-wrap"><div className="auth-form-card"><span className="eyebrow">NGO PORTAL</span><h2>Sign in to FoodLink</h2><p className="auth-subtitle">Use your registered NGO email address.</p>{error ? <div className="alert alert-error">{error}</div> : null}<form onSubmit={submit}><label className="field"><span>Email address</span><input name="email" type="email" value={form.email} onChange={update} placeholder="name@organization.org" autoComplete="email" required /></label><label className="field"><span>Password</span><input name="password" type="password" value={form.password} onChange={update} placeholder="Enter your password" autoComplete="current-password" required /></label><button className="button button-primary button-full submit-button" disabled={submitting}>{submitting ? 'Signing in...' : 'Sign in'} <ArrowRight size={17} /></button></form><p className="auth-switch">New to FoodLink? <Link to="/register">Register your NGO</Link></p><div className="auth-note"><LockKeyhole size={15} /> Your account is protected with password hashing and token-based authentication.</div></div></section>
    </main>
  );
}
