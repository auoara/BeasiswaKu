import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Icon from '../components/Icon';
import { Avatar, EmptyState, ProgressBar, StatusBadge, Tags } from '../components/ui';
import { DOC_HINTS } from '../lib/dummy';
import { formatDate, getStatus } from '../lib/status';
import { useData, useStore } from '../store';

function Accordion({ title, icon, open, onToggle, id, children }) {
  return (
    <section id={id} className={`overflow-hidden rounded-[22px] border border-line bg-white ${open ? 'open' : ''}`}>
      <button type="button" aria-expanded={open} onClick={onToggle} className="flex min-h-[64px] w-full items-center gap-3.5 px-5 py-4 text-left font-display text-lg font-bold hover:bg-[#FAFBFF]">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-light text-indigo"><Icon name={icon} /></span>
        {title}
        <Icon name="chev" className={`ml-auto h-5 w-5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="px-4 pb-4 md:pl-[74px] md:pr-5 md:pb-[18px]">{children}</div>}
    </section>
  );
}

function Row({ title, hint }) {
  return (
    <div className="flex gap-3 border-t border-line py-3">
      <Icon name="check" className="mt-1 h-[18px] w-[18px] text-indigo" />
      <div>
        <b className="block font-semibold">{title}</b>
        {hint && <span className="mt-0.5 block text-sm text-ink-soft">{hint}</span>}
      </div>
    </div>
  );
}

export default function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items, loading } = useData();
  const { saved, toggleSaved, prep, startPrep } = useStore();
  const [openSec, setOpenSec] = useState({ a0: true, a1: true, a2: true, a3: false, a4: true });
  const toggle = (k) => setOpenSec((o) => ({ ...o, [k]: !o[k] }));

  const s = items.find((x) => x.id === id);
  if (loading) return <div className="wrap py-10 text-ink-soft">Memuat…</div>;
  if (!s) {
    return (
      <div className="wrap py-10">
        <EmptyState icon="search" title="Beasiswa tidak ditemukan" action={<Link to="/jelajahi" className="btn btn-primary">Jelajahi beasiswa</Link>}>
          Beasiswa ini mungkin sudah dihapus atau tautannya keliru.
        </EmptyState>
      </div>
    );
  }

  const st = getStatus(s);
  const isSaved = saved.includes(s.id);
  const inPrep = !!prep[s.id];
  const done = inPrep ? prep[s.id].filter(Boolean).length : 0;
  const pct = Math.round((100 * done) / s.dokumen.length);
  const goPrep = () => {
    startPrep(s);
    navigate('/persiapanku');
  };

  const akademik = [
    { t: `Jenjang: ${s.jenjang.join(' / ')}` },
    { t: `Status: ${s.statusPenerima.map((x) => (x === 'aktif' ? 'mahasiswa aktif' : 'calon mahasiswa')).join(' atau ')}` },
    { t: `IPK minimum: ${s.ipkMin ? s.ipkMin.toFixed(2) : 'tidak disyaratkan'}`, h: s.ipkMin ? 'IPK (Indeks Prestasi Kumulatif) adalah rata-rata nilai semua mata kuliah, skala 0–4.' : '' },
  ];
  if (s.semesterMaks) akademik.push({ t: `Semester: ${s.semesterMin > 1 ? `semester ${s.semesterMin} sampai ${s.semesterMaks}` : `maksimal semester ${s.semesterMaks}`}`, h: 'Semester yang sedang kamu jalani saat mendaftar.' });

  const stats = [
    ['Pendanaan', s.pendanaan],
    ['IPK minimum', s.ipkMin ? `≥ ${s.ipkMin.toFixed(2)}` : 'Tidak ada'],
    ['Dokumen', `${s.dokumen.length} dokumen`],
    ['Deadline', formatDate(s.tanggalTutup)],
  ];

  return (
    <div className="wrap py-6 pb-28 md:py-10 md:pb-[72px]">
      <Link to="/jelajahi" className="link mb-3"><Icon name="back" />Kembali ke Jelajahi</Link>

      <div className="card p-5 md:p-7">
        <div className="flex flex-wrap items-center gap-5">
          <Avatar nama={s.nama} size="lg" />
          <div className="min-w-[240px] flex-1">
            <h1 className="text-[clamp(26px,3vw,38px)] font-extrabold">{s.nama}</h1>
            <p className="mt-1 text-base text-ink-soft">{s.penyelenggara}</p>
            <div className="mt-3"><Tags s={s} /></div>
          </div>
          <StatusBadge s={s} large />
          <button type="button" aria-pressed={isSaved} aria-label={`${isSaved ? 'Hapus dari tersimpan' : 'Simpan beasiswa'}: ${s.nama}`} onClick={() => toggleSaved(s.id)} className={`grid h-11 w-11 place-items-center rounded-xl hover:bg-indigo-light ${isSaved ? 'text-indigo' : 'text-[#5C6285]'}`}>
            <Icon name="bookmark" className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map(([l, v]) => (
            <div key={l} className="rounded-[18px] bg-page p-4"><small className="block text-[13px] font-semibold text-ink-soft">{l}</small><b className="mt-1 block font-display text-[22px] font-extrabold">{v}</b></div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-3.5">
          <Accordion id="sec-a0" title="Sasaran penerima" icon="cap" open={openSec.a0} onToggle={() => toggle('a0')}>
            <Row title={s.sasaran || 'Belum diisi.'} />
          </Accordion>
          <Accordion id="sec-a1" title="Persyaratan akademik" icon="bulb" open={openSec.a1} onToggle={() => toggle('a1')}>
            {akademik.map((r) => <Row key={r.t} title={r.t} hint={r.h} />)}
          </Accordion>
          <Accordion id="sec-a2" title="Persyaratan administrasi dan dokumen" icon="file" open={openSec.a2} onToggle={() => toggle('a2')}>
            {s.dokumen.map((d) => <Row key={d} title={d} hint={DOC_HINTS[d]} />)}
            {s.syaratLain.map((m) => <Row key={m} title={m} hint="Syarat ini perlu kamu pastikan sendiri di pengumuman resmi." />)}
          </Accordion>
          <Accordion id="sec-a3" title="Benefit" icon="shield" open={openSec.a3} onToggle={() => toggle('a3')}>
            {s.benefit.length ? s.benefit.map((b) => <Row key={b} title={b} />) : <Row title="Belum diisi." />}
          </Accordion>
          <Accordion id="sumber" title="Periode pendaftaran dan sumber resmi" icon="cal" open={openSec.a4} onToggle={() => toggle('a4')}>
            <Row title={`Pendaftaran: ${formatDate(s.tanggalBuka)} sampai ${formatDate(s.tanggalTutup)}`} hint={st.daysText} />
            <Row title="Sumber resmi" hint={s.linkResmi} />
            <Row title={`Terakhir diperbarui: ${formatDate(s.diperbaruiPada)}`} hint="Selalu cek ulang di sumber resmi." />
          </Accordion>
        </div>

        <aside className="card grid gap-3 p-[22px] lg:sticky lg:top-[92px]">
          <h2 className="text-[19px] font-extrabold">Langkah berikutnya</h2>
          {inPrep && (
            <div>
              <div className="mb-2 flex justify-between text-sm font-semibold"><span>Dokumen siap</span><span>{done}/{s.dokumen.length}</span></div>
              <ProgressBar pct={pct} done={pct === 100} />
            </div>
          )}
          <div className="hidden gap-2.5 lg:grid">
            <Link to="/cek-kesesuaian" className="btn btn-primary w-full"><Icon name="check-circle" />Cek kesesuaian</Link>
            <button type="button" className="btn btn-amber w-full" onClick={goPrep}><Icon name="list" />{inPrep ? 'Lanjutkan persiapan' : 'Siapkan dokumen'}</button>
            <a className="btn btn-ghost w-full" href={s.linkResmi} target="_blank" rel="noreferrer noopener"><Icon name="ext" />Daftar di situs resmi</a>
          </div>
          <p className="text-[13px] text-ink-soft">Persyaratan dan periode pendaftaran dapat berubah. Selalu cek pengumuman resmi penyelenggara sebelum mendaftar.</p>
        </aside>
      </div>

      {/* CTA menempel di mobile, di atas bottom navigation */}
      <div className="fixed inset-x-0 bottom-[68px] z-30 flex gap-2.5 border-t border-line bg-white px-4 py-2.5 shadow-[0_-10px_24px_-16px_rgba(31,42,115,.4)] md:hidden">
        <Link to="/cek-kesesuaian" className="btn btn-ghost flex-1">Cek kesesuaian</Link>
        <button type="button" className="btn btn-primary flex-1" onClick={goPrep}>{inPrep ? 'Lanjutkan' : 'Siapkan dokumen'}</button>
      </div>
    </div>
  );
}
