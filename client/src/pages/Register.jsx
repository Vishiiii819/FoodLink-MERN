import { ArrowRight, HeartHandshake } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getApiError } from '../api/client';

const initialForm = {
  organizationName: '',
  contactName: '',
  email: '',
  phone: '',
  address: '',
  password: '',
  confirmPassword: ''
};

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function update(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('The passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const { confirmPassword, ...details } = form;
      await register(details);
      navigate('/dashboard', { replace: true });
    } catch (requestError) {
      setError(getApiError(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page register-page page-width">
      <section className="auth-visual"><div className="auth-visual-mark"><HeartHandshake size={32} /></div><span className="eyebrow eyebrow-light">JOIN THE FOODLINK COMMUNITY</span><h1>Let's make good food go further.</h1><p>Register your NGO to discover local food donations and coordinate pickups.</p><div className="auth-visual-bottom">FoodLink · Every meal matters</div></section>
      <section className="auth-form-wrap"><div className="auth-form-card auth-register-card"><span className="eyebrow">NGO REGISTRATION</span><h2>Create your NGO account</h2><p className="auth-subtitle">Set up your organization profile to get started.</p>{error ? <div className="alert alert-error">{error}</div> : null}<form onSubmit={submit}><div className="form-grid"><label className="field field-full"><span>Organization name</span><input name="organizationName" value={form.organizationName} onChange={update} minLength="2" maxLength="100" placeholder="Organization or trust name" required /></label><label className="field field-full"><span>Contact person</span><input name="contactName" value={form.contactName} onChange={update} minLength="2" maxLength="80" placeholder="Full name" required /></label><label className="field field-full"><span>Email address</span><input name="email" type="email" value={form.email} onChange={update} placeholder="name@organization.org" required /></label><label className="field"><span>Phone number</span><input name="phone" type="tel" value={form.phone} onChange={update} placeholder="+91 98765 43210" required /></label><label className="field"><span>Organization address</span><input name="address" value={form.address} onChange={update} minLength="8" maxLength="300" placeholder="Area, city, PIN code" required /></label><label className="field"><span>Password</span><input name="password" type="password" value={form.password} onChange={update} minLength="8" maxLength="72" autoComplete="new-password" placeholder="At least 8 characters" required /></label><label className="field"><span>Confirm password</span><input name="confirmPassword" type="password" value={form.confirmPassword} onChange={update} minLength="8" maxLength="72" autoComplete="new-password" placeholder="Enter password again" required /></label></div><button className="button button-primary button-full submit-button" disabled={submitting}>{submitting ? 'Creating account...' : 'Create NGO account'} <ArrowRight size={17} /></button></form><p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p></div></section>
    </main>
  );
}
