import { useState } from 'react'
import { apiFetch } from '../api.js';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (data.token) localStorage.setItem('token', data.token);
      nav('/');
    } catch (err) {
      console.error('Login error', err);
      alert('Login failed');
    }
  };

  return (
    <form onSubmit={submit} className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">Log in</h1>
      <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" className="w-full mb-2 p-2 border" />
      <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" className="w-full mb-4 p-2 border" />
      <button type="submit" className="btn">Sign in</button>
    </form>
  );
}