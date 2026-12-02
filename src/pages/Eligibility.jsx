import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import { Avatar, Badge, EmptyState, Message, PageHead } from '../components/ui';
import { evaluate, RESULT } from '../lib/eligibility';
import { byDeadline } from '../lib/status';
import { JENJANG } from '../lib/ui';
import { useData, useStore } from '../store';

function Segmented({ label, options, value, onChange }) {
  return (
    <div>
      <span className="label">{label}</span>
      <div className="grid auto-cols-fr grid-flow-col gap-1 rounded-[14px] bg-indigo-light p-1" role="group" aria-label={label}>
        {options.map(([v, l]) => (
          <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)} className={`min-h-[44px] rounded-[11px] text-[15px] font-bold text-indigo ${value === v ? 'bg-white shadow-[0_2px_8px_-2px_rgba(31,42,115,.35)]' : ''}`}>{l}</button>
        ))}
      </div>
    </div>
  );
}

export default function Eligibility() {
  const { items } = useData();
  const { startPrep } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({ status: 'aktif', jenjang: 'S1', semester: '3', ipk: '' });
  const [done, setDone] = useState(false);
  const [tab, setTab] = useState('all');
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const results = useMemo(() => {
    const f = { ...form, semester: parseInt(form.semester, 10) || 1 };
    return items
      .map((s) => ({ s, ...evaluate(s, f) }))
      .sort((a, b) => RESULT[a.state].rank - RESULT[b.state].rank || byDeadline(a.s, b.s));
  }, [items, form]);

  const count = { ok: 0, warn: 0, bad: 0 };
  results.forEach((r) => { count[r.state] += 1; });
  const tabs = [['all', 'Semua', results.length], ['ok', 'Sesuai', count.ok], ['warn', 'Perlu diperiksa', count.warn], ['bad', 'Tidak sesuai', count.bad]];
  const shown = results.filter((r) => tab === 'all' || r.state === tab);

  return (
    <div className="wrap py-6 pb-12 md:py-10 md:pb-[72px]">
      <PageHead kicker="Eligibility Checker" title="Cek kesesuaianmu">Jawab empat pertanyaan singkat. Kami periksa tiap syarat dan jelaskan alasannya.</PageHead>

      <div className="grid items-start gap-7 lg:grid-cols-[380px_1fr]">
        <form className="card grid gap-[18px] p-6 lg:sticky lg:top-[92px]" onSubmit={(e) => { e.preventDefault(); setDone(true); setTab('all'); }}>
          <h2 className="text-xl font-extrabold">Kondisimu saat ini</h2>
          <Segmented label="Status" value={form.status} onChange={(v) => set('status', v)} options={[['aktif', 'Mahasiswa aktif'], ['calon', 'Calon mahasiswa']]} />
          <Segmented label="Jenjang yang dituju" value={form.jenjang} onChange={(v) => set('jenjang', v)} options={JENJANG.map((j) => [j, j])} />
          {form.status === 'aktif' && (
            <div>
              <label htmlFor="sem" className="label">Semester saat ini</label>
              <select id="sem" className="input" value={form.semester} onChange={(e) => set('semester', e.target.value)}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n === 8 ? 'Semester 8 atau lebih' : `Semester ${n}`}</option>)}
              </select>
            </div>
          )}
          <div>
            <label htmlFor="ipk" className="label">IPK terakhir <span className="font-medium text-ink-soft">(opsional)</span></label>
            <input id="ipk" className="input" type="text" inputMode="decimal" placeholder="Contoh: 3.45" value={form.ipk} onChange={(e) => set('ipk', e.target.value)} />
            <small className="mt-1.5 block text-[13px] text-ink-soft">Tanpa IPK, syarat IPK ditandai “Perlu diperiksa”.</small>
          </div>
          <button type="submit" className="btn btn-amber w-full"><Icon name="check-circle" />Periksa kesesuaian</button>
          <p className="flex items-start gap-2.5 text-[13px] text-ink-soft"><Icon name="lock" className="mt-0.5 h-[18px] w-[18px] text-indigo" />Jawabanmu tidak disimpan dan tidak dikirim ke server.</p>
        </form>

        <section aria-label="Hasil pemeriksaan" aria-live="polite">
          {!done ? (
            <EmptyState icon="check-circle" title="Hasilmu akan muncul di sini">
              Isi kondisimu di samping, lalu tekan “Periksa kesesuaian”. Hasilnya dikelompokkan menjadi Sesuai, Perlu diperiksa, dan Tidak sesuai.
            </EmptyState>
          ) : (
            <>
              <div className="mb-[18px] flex flex-wrap gap-2" role="group" aria-label="Saring hasil">
                {tabs.map(([k, l, n]) => (
                  <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)} className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] px-4 text-sm font-bold ${tab === k ? 'border-indigo bg-indigo text-white' : 'border-line bg-white'}`}>
                    {l}
                    <b className={`grid h-6 min-w-[24px] place-items-center rounded-full px-1.5 text-[13px] ${tab === k ? 'bg-white/20 text-white' : 'bg-indigo-light'}`}>{n}</b>
                  </button>
                ))}
              </div>
              <div className="grid gap-5 xl:grid-cols-1">
                {shown.map(({ s, state, criteria }) => (
                  <article key={s.id} className="card flex flex-col gap-1.5 p-[22px]">
                    <div className="mb-2 flex flex-wrap items-center gap-3.5">
                      <Avatar nama={s.nama} />
                      <div className="min-w-[200px] flex-1">
                        <h3 className="text-lg font-bold"><Link to={`/beasiswa/${s.id}`} className="hover:underline">{s.nama}</Link></h3>
                        <p className="text-sm text-ink-soft">{s.penyelenggara}</p>
                      </div>
                      <Badge cls={RESULT[state].cls} icon={RESULT[state].icon} large>{RESULT[state].label}</Badge>
                    </div>
                    {criteria.map((c, i) => (
                      <div key={i} className="flex gap-3 border-t border-line py-3">
                        <Icon name={RESULT[c.state].icon} className={`mt-0.5 ${RESULT[c.state].iconCls}`} />
                        <div><b className="block text-[15px] font-bold">{c.label}</b><span className="text-sm text-ink-soft">{c.reason}</span></div>
                      </div>
                    ))}
                    <div className="mt-2 flex flex-wrap gap-2.5">
                      <Link to={`/beasiswa/${s.id}`} className="btn btn-ghost btn-sm">Lihat detail</Link>
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => { startPrep(s); navigate('/persiapanku'); }}>Siapkan dokumen</button>
                    </div>
                  </article>
                ))}
              </div>
              <div className="mt-5"><Message kind="info">Hasil ini bukan jaminan diterima. Pemeriksaan memakai aturan sederhana dari data yang kamu isi, bukan AI. Persyaratan resmi tetap mengacu pada pengumuman penyelenggara.</Message></div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
