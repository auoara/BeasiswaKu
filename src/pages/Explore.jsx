import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon';
import ScholarshipCard from '../components/ScholarshipCard';
import { EmptyState, PageHead } from '../components/ui';
import { byDeadline, getStatus, STATUS } from '../lib/status';
import { JENJANG, KATEGORI, KATEGORI_LABEL } from '../lib/ui';
import { useData, useStore } from '../store';

function Chips({ label, options, value, onPick }) {
  return (
    <div className="border-t border-line py-3.5">
      <span className="mb-2.5 block text-sm font-bold">{label}</span>
      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onPick(o)} className={`chip ${value === o ? 'chip-on' : ''}`}>{o}</button>
        ))}
      </div>
    </div>
  );
}

export default function Explore() {
  const { items, loading, error } = useData();
  const { compare, clearCompare } = useStore();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [open, setOpen] = useState(false);

  const q = params.get('q') || '';
  const jenjang = params.get('jenjang') || 'Semua';
  const pendanaan = params.get('pendanaan') || 'Semua';
  const kategori = params.get('kategori') || 'Semua';
  const status = params.get('status') || 'Semua';

  const set = (k, v) => {
    const n = new URLSearchParams(params);
    if (!v || v === 'Semua') n.delete(k);
    else n.set(k, v);
    setParams(n, { replace: true });
  };

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    return items
      .filter((s) => !t || `${s.nama} ${s.penyelenggara} ${s.kategori} ${s.jenjang.join(' ')}`.toLowerCase().includes(t))
      .filter((s) => jenjang === 'Semua' || s.jenjang.includes(jenjang))
      .filter((s) => pendanaan === 'Semua' || s.pendanaan === pendanaan)
      .filter((s) => kategori === 'Semua' || s.kategori === kategori)
      .filter((s) => status === 'Semua' || getStatus(s).label === status)
      .sort(byDeadline);
  }, [items, q, jenjang, pendanaan, kategori, status]);

  const filterCount = [jenjang, pendanaan, kategori, status].filter((v) => v !== 'Semua').length;

  return (
    <div className="wrap py-6 pb-12 md:py-10 md:pb-[72px]">
      <PageHead title="Jelajahi beasiswa">Cari dengan kata kunci, lalu persempit dengan filter.</PageHead>

      <div className="mb-6 flex gap-3">
        <div className="flex min-h-[56px] flex-1 items-center gap-2.5 rounded-2xl border-[1.5px] border-line bg-white pl-4 pr-2 focus-within:border-indigo focus-within:ring-4 focus-within:ring-indigo-light">
          <Icon name="search" className="text-ink-soft" />
          <label htmlFor="xq" className="sr-only">Cari beasiswa</label>
          <input id="xq" type="search" value={q} onChange={(e) => set('q', e.target.value)} placeholder="Cari nama, penyelenggara, atau kategori" className="min-h-[52px] min-w-0 flex-1 bg-transparent text-base outline-none" />
          {q && <button type="button" aria-label="Hapus pencarian" onClick={() => set('q', '')} className="grid h-11 w-11 place-items-center rounded-[10px] text-ink-soft hover:bg-indigo-light"><Icon name="x" /></button>}
        </div>
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="btn btn-ghost lg:hidden">
          <Icon name="filter" />Filter
          {filterCount > 0 && <span className="grid h-[22px] min-w-[22px] place-items-center rounded-full bg-indigo px-1.5 text-xs font-bold text-white">{filterCount}</span>}
        </button>
      </div>

      <div className="grid items-start gap-7 lg:grid-cols-[280px_1fr]">
        <aside aria-label="Filter beasiswa" className={`rounded-[22px] border border-line bg-white p-[22px] lg:sticky lg:top-[92px] lg:block ${open ? 'block' : 'hidden'}`}>
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-lg font-bold">Filter</h2>
            <button type="button" className="link" onClick={() => setParams({}, { replace: true })}>Atur ulang</button>
          </div>
          <Chips label="Jenjang" options={['Semua', ...JENJANG]} value={jenjang} onPick={(v) => set('jenjang', v)} />
          <Chips label="Pendanaan" options={['Semua', 'Penuh', 'Sebagian']} value={pendanaan} onPick={(v) => set('pendanaan', v)} />
          <div className="border-t border-line py-3.5">
            <label htmlFor="selKat" className="mb-2.5 block text-sm font-bold">Kategori penyelenggara</label>
            <select id="selKat" className="input" value={kategori} onChange={(e) => set('kategori', e.target.value)}>
              <option value="Semua">Semua kategori</option>
              {KATEGORI.map((k) => <option key={k} value={k}>{KATEGORI_LABEL[k]}</option>)}
            </select>
          </div>
          <div className="border-t border-line py-3.5">
            <label htmlFor="selStat" className="mb-2.5 block text-sm font-bold">Status pendaftaran</label>
            <select id="selStat" className="input" value={status} onChange={(e) => set('status', e.target.value)}>
              <option value="Semua">Semua status</option>
              {Object.values(STATUS).map((s) => <option key={s.label} value={s.label}>{s.label}</option>)}
            </select>
          </div>
        </aside>

        <section aria-label="Daftar beasiswa">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-xl font-extrabold">{list.length} beasiswa ditemukan</h2>
            <span className="text-sm text-ink-soft">Diurutkan dari deadline terdekat</span>
          </div>
          {loading && <p className="text-ink-soft">Memuat data…</p>}
          {error && <p className="text-bad-fg">{error}</p>}
          {!loading && list.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2">
              {list.map((s) => <ScholarshipCard key={s.id} s={s} withCompare />)}
            </div>
          )}
          {!loading && list.length === 0 && (
            <EmptyState icon="search" title="Belum ada beasiswa yang cocok" action={<button className="btn btn-primary" onClick={() => setParams({}, { replace: true })}>Hapus semua filter</button>}>
              Coba kurangi filter atau gunakan kata kunci yang lebih umum, misalnya nama penyelenggara.
            </EmptyState>
          )}
        </section>
      </div>

      {compare.length > 0 && (
        <div role="region" aria-label="Perbandingan" className="sticky bottom-[78px] z-20 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[20px] bg-indigo-dark py-3 pl-5 pr-3 text-white shadow-2xl md:bottom-[18px]">
          <span className="font-semibold">{compare.length} dari 3 beasiswa dipilih{compare.length < 2 ? ', pilih minimal 2' : ''}</span>
          <div className="flex gap-2">
            <button type="button" className="btn btn-sm border-white/40 text-white hover:bg-white/10" onClick={clearCompare}>Kosongkan</button>
            <button type="button" className="btn btn-amber btn-sm" disabled={compare.length < 2} onClick={() => navigate('/bandingkan')}><Icon name="scale" />Bandingkan</button>
          </div>
        </div>
      )}
      <span className="hidden"><Link to="/" /></span>
    </div>
  );
}
