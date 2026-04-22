'use client';
import { useState } from 'react';
import Link from 'next/link';
import { signIn, signUp } from '@/lib/actions';

function Field({ label, value, onChange, type = 'text', error }) {
  return (
    <div className={`field ${error ? 'err' : ''}`}>
      <span className="field-label">{label}</span>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder=" " autoComplete={type === 'password' ? 'current-password' : type} />
      {error && <span className="field-err">{error}</span>}
    </div>
  );
}

export default function LoginPage() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', name: '', confirm: '' });
  const [errs, setErrs] = useState({});
  const [serverErr, setServerErr] = useState('');
  const [loading, setLoading] = useState(false);

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const submit = async e => {
    e.preventDefault();
    const newErrs = {};
    if (!form.email.includes('@')) newErrs.email = 'Invalid email';
    if (form.password.length < 6) newErrs.password = 'Minimum 6 characters';
    if (mode === 'signup') {
      if (!form.name) newErrs.name = 'Required';
      if (form.confirm !== form.password) newErrs.confirm = 'Passwords do not match';
    }
    setErrs(newErrs);
    if (Object.keys(newErrs).length) return;

    setLoading(true);
    setServerErr('');
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.set(k, v));
    const result = mode === 'login' ? await signIn(fd) : await signUp(fd);
    if (result?.error) setServerErr(result.error);
    setLoading(false);
  };

  return (
    <div className="login-page">
      <div className="login-art" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80)' }}>
        <div className="login-art-overlay" />
        <div className="login-art-text">
          <div className="eyebrow light">Private Client</div>
          <h2>A wardrobe, considered.</h2>
          <p>Members enjoy early access to collections, complimentary alterations and invitations to private events.</p>
        </div>
      </div>
      <div className="login-panel">
        <div className="login-inner">
          <Link href="/" className="wordmark" style={{ textDecoration:'none' }}>ARISTA ATTIRE</Link>
          <div className="login-switch">
            <button className={mode === 'login' ? 'on' : ''} onClick={() => { setMode('login'); setErrs({}); setServerErr(''); }}>Sign in</button>
            <button className={mode === 'signup' ? 'on' : ''} onClick={() => { setMode('signup'); setErrs({}); setServerErr(''); }}>Create account</button>
          </div>
          <h1>{mode === 'login' ? 'Welcome back.' : 'Join the house.'}</h1>
          <p className="login-lede">
            {mode === 'login'
              ? 'Access your orders, wishlist and private appointments.'
              : 'Create an account to track orders and save favourites.'}
          </p>
          <form className="login-form" onSubmit={submit}>
            {mode === 'signup' && <Field label="Full name" value={form.name} onChange={v => update('name', v)} error={errs.name} />}
            <Field label="Email" value={form.email} onChange={v => update('email', v)} error={errs.email} type="email" />
            <Field label="Password" value={form.password} onChange={v => update('password', v)} error={errs.password} type="password" />
            {mode === 'signup' && <Field label="Confirm password" value={form.confirm} onChange={v => update('confirm', v)} error={errs.confirm} type="password" />}
            {mode === 'login' && (
              <div className="login-row">
                <label className="check-row"><input type="checkbox" defaultChecked /> <span>Remember me</span></label>
                <button type="button" className="link-arrow sm">Forgot password?</button>
              </div>
            )}
            {serverErr && <p style={{ color:'#a44', fontSize:13, margin:0 }}>{serverErr}</p>}
            <button className="btn-solid full" type="submit" disabled={loading}>
              {loading ? '…' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>
          <div className="login-divider"><span>or continue with</span></div>
          <div className="login-social">
            <button>Apple</button>
            <button>Google</button>
          </div>
          <p className="login-fine">By continuing, you agree to our Terms of Service and Privacy Policy.</p>
        </div>
      </div>
    </div>
  );
}
