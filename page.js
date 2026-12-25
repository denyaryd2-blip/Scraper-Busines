'use client';
import { useState } from 'react';
export default function Login() {
  const [password, set] = useState(''), [error, setError] = useState('');
  async function submit(e) {
    e.preventDefault();
    const r = await fetch('/api/auth', { method: 'POST', body: JSON.stringify({ password }) });
    if (r.ok) location.href = '/'; else setError((await r.json()).error || 'تعذر الدخول');
  }
  return <main><h1>تسجيل الدخول</h1><form className="row" onSubmit={submit}>
    <input type="password" aria-label="كلمة المرور" placeholder="كلمة المرور" value={password} onChange={e => set(e.target.value)} />
    <button className="go">دخول</button></form><p className="err">{error}</p></main>;
}
