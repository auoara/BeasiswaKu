import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Logo } from '../../components/Layout';
import { Message } from '../../components/ui';
import { useAuth } from '../../store';

export default function AdminLogin() {
  const { admin, login, demo } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (admin) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-page p-4">
      <form onSubmit={submit} className="card grid w-full max-w-[420px] gap-4 p-7">
        <Link to="/" aria-label="Kembali ke beranda"><Logo /></Link>
        <h1 className="text-2xl font-extrabold">Masuk admin</h1>
        {demo && <Message kind="info">Mode demo: gunakan admin@beasiswaku.test / admin123. Ini hanya untuk mencoba tampilan dan tidak aman.</Message>}
        {error && <Message kind="err">{error}</Message>}
        <div>
          <label htmlFor="em" className="label">Email</label>
          <input id="em" className="input" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label htmlFor="pw" className="label">Kata sandi</label>
          <input id="pw" className="input" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type="submit" className="btn btn-primary w-full" disabled={busy}>{busy ? 'Memproses…' : 'Masuk'}</button>
        <Link to="/" className="link justify-center">Kembali ke situs</Link>
      </form>
    </div>
  );
}
