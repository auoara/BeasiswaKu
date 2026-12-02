import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../../components/Icon';
import { Badge, Message } from '../../components/ui';
import { formatDate, getStatus } from '../../lib/status';
import { useAuth, useData } from '../../store';

export default function AdminDashboard() {
  const { items, remove, error } = useData();
  const { logout, demo } = useAuth();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [confirmId, setConfirmId] = useState(null);
  const [msg, setMsg] = useState('');

  const rows = items.filter((s) => `${s.nama} ${s.penyelenggara}`.toLowerCase().includes(q.trim().toLowerCase()));
  const count = (k) => items.filter((s) => getStatus(s).key === k).length;
  const stats = [['Total', items.length], ['Dibuka', count('open') + count('closing')], ['Segera dibuka', count('soon')], ['Berakhir', count('ended')]];

  const doDelete = async (s) => {
    try {
      await remove(s.id);
      setMsg(`“${s.nama}” dihapus.`);
    } catch (e) {
      setMsg(`Gagal menghapus: ${e.message}`);
    }
    setConfirmId(null);
  };

  return (
    <div className="min-h-screen bg-page">
      <header className="border-b border-line bg-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-3 py-3">
          <Link to="/" className="font-display text-lg font-extrabold">BeasiswaKu <span className="text-ink-soft">/ Admin</span></Link>
          <div className="flex gap-2">
            <Link to="/" className="btn btn-ghost btn-sm">Lihat situs</Link>
            <button type="button" className="btn btn-ghost btn-sm" onClick={async () => { await logout(); navigate('/admin/login'); }}>Keluar</button>
          </div>
        </div>
      </header>
      <main className="wrap py-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-[28px] font-extrabold">Kelola beasiswa</h1>
          <Link to="/admin/baru" className="btn btn-primary"><Icon name="plus" />Tambah beasiswa</Link>
        </div>
        {demo && <div className="mb-4"><Message kind="info">Mode demo: perubahan hanya tersimpan di browser ini. Isi file .env untuk memakai Supabase.</Message></div>}
        {error && <div className="mb-4"><Message kind="err">{error}</Message></div>}
        {msg && <div className="mb-4" role="status"><Message kind="info">{msg}</Message></div>}

        <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map(([l, n]) => <div key={l} className="rounded-[18px] border border-line bg-white p-4"><b className="block font-display text-[28px] font-extrabold leading-none">{n}</b><span className="text-sm text-ink-soft">{l}</span></div>)}
        </div>

        <input className="input mb-4 max-w-md" type="search" placeholder="Cari nama atau penyelenggara" aria-label="Cari beasiswa" value={q} onChange={(e) => setQ(e.target.value)} />

        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead><tr className="border-b border-line text-ink-soft"><th className="p-3">Nama</th><th className="p-3">Jenjang</th><th className="p-3">Tutup</th><th className="p-3">Status</th><th className="p-3 text-right">Aksi</th></tr></thead>
            <tbody>
              {rows.map((s) => {
                const st = getStatus(s);
                return (
                  <tr key={s.id} className="border-b border-line last:border-0">
                    <td className="p-3"><b>{s.nama}</b>{s.isDummy && <span className="ml-2 text-xs text-ink-soft">(dummy)</span>}<div className="text-ink-soft">{s.penyelenggara}</div></td>
                    <td className="p-3">{s.jenjang.join(', ')}</td>
                    <td className="p-3">{formatDate(s.tanggalTutup)}</td>
                    <td className="p-3"><Badge cls={st.cls} icon={st.icon}>{st.label}</Badge></td>
                    <td className="p-3 text-right">
                      {confirmId === s.id ? (
                        <span className="inline-flex gap-2"><button type="button" className="btn btn-sm btn-ghost" onClick={() => setConfirmId(null)}>Batal</button><button type="button" className="btn btn-sm btn-primary" onClick={() => doDelete(s)}>Ya, hapus</button></span>
                      ) : (
                        <span className="inline-flex gap-2"><Link to={`/admin/${s.id}/edit`} className="btn btn-sm btn-ghost">Ubah</Link><button type="button" className="btn btn-sm btn-ghost" onClick={() => setConfirmId(s.id)}>Hapus</button></span>
                      )}
                    </td>
                  </tr>
                );
              })}
              {rows.length === 0 && <tr><td colSpan="5" className="p-6 text-center text-ink-soft">Tidak ada data.</td></tr>}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
