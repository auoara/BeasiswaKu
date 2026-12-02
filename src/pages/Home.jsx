import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Icon from '../components/Icon';
import ScholarshipCard from '../components/ScholarshipCard';
import { Badge } from '../components/ui';
import { byDeadline, getStatus } from '../lib/status';
import { useData } from '../store';

const STEPS = [
  { n: '01', icon: 'find', tag: 'Find', title: 'Temukan', text: 'Cari lewat kata kunci, lalu persempit dengan filter jenjang, kategori, pendanaan, dan status pendaftaran.', cta: 'Jelajahi beasiswa', to: '/jelajahi' },
  { n: '02', icon: 'bulb', tag: 'Understand', title: 'Pahami', text: 'Persyaratan dijelaskan dengan bahasa sederhana. Isi formulir singkat dan lihat kecocokanmu beserta alasannya.', cta: 'Cek kesesuaian', to: '/cek-kesesuaian', feat: true },
  { n: '03', icon: 'list', tag: 'Prepare', title: 'Siapkan', text: 'Centang dokumen yang sudah siap dan pantau progres tiap beasiswa. Tersimpan di browser, tanpa akun.', cta: 'Mulai menyiapkan', to: '/persiapanku', diff: true },
];

const QUICK = [
  ['S1', '/jelajahi?jenjang=S1'],
  ['S2', '/jelajahi?jenjang=S2'],
  ['Pendanaan penuh', '/jelajahi?pendanaan=Penuh'],
  ['Segera ditutup', '/jelajahi?status=Segera%20ditutup'],
];

function HeroVisual() {
  return (
    <div className="relative hidden h-[480px] lg:block" aria-hidden="true">
      <div className="absolute right-[26px] top-0 h-[462px] w-[290px] rounded-t-[145px] rounded-b-[28px] bg-amber">
        <div className="absolute inset-3.5 rounded-t-[131px] rounded-b-[18px] border-2 border-dashed border-[#1B1F3B]/35" />
      </div>
      <div className="absolute right-2 top-[18px] inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-closing-fg shadow-xl motion-safe:animate-[bounce_4s_ease-in-out_infinite]">
        <Icon name="alert" className="h-[18px] w-[18px]" /> Segera ditutup
      </div>
      <div className="absolute left-0 top-11 w-[340px] rounded-[22px] bg-white p-[18px] text-ink shadow-2xl">
        <div className="mb-3 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-[14px] bg-indigo font-display font-extrabold text-white">KN</div>
          <div><div className="font-display font-bold">Beasiswa Karya Nusa</div><div className="text-[13px] text-ink-soft">Yayasan Karya Nusa</div></div>
        </div>
        <Badge cls="bg-ok-bg text-ok-fg" icon="check-circle">Sesuai</Badge>
        <ul className="mt-3.5 grid gap-2.5 text-sm text-ink-soft">
          {['Jenjang S1 sesuai dengan pilihanmu', 'Semester 3, batas maksimal semester 4', 'IPK 3.45 memenuhi minimal 3.00'].map((t) => (
            <li key={t} className="flex gap-2.5"><Icon name="check-circle" className="mt-0.5 h-[18px] w-[18px] text-[#12803F]" />{t}</li>
          ))}
        </ul>
      </div>
      <div className="absolute bottom-1.5 right-0 w-[290px] rounded-[22px] bg-white p-[18px] text-ink shadow-2xl">
        <div className="mb-2.5 flex justify-between"><b className="text-[15px]">Dokumen siap</b><span className="text-sm font-semibold text-ink-soft">3 dari 5</span></div>
        <div className="h-2.5 overflow-hidden rounded-full bg-indigo-light"><div className="h-full w-3/5 rounded-full bg-indigo" /></div>
        <p className="mt-2.5 text-[13px] text-ink-soft">CV, Transkrip nilai, Surat aktif kuliah sudah dicentang.</p>
      </div>
    </div>
  );
}

export default function Home() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();
  const { items } = useData();
  const closing = items.filter((s) => getStatus(s).key !== 'ended').sort(byDeadline).slice(0, 3);

  return (
    <>
      <section className="on-dark relative overflow-hidden bg-indigo-dark text-white">
        <div className="pointer-events-none absolute inset-0 opacity-55" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.16) 1.2px,transparent 1.5px)', backgroundSize: '28px 28px' }} />
        <div className="wrap relative grid items-center gap-10 py-10 md:py-[72px] lg:grid-cols-[1.1fr_.9fr] lg:pb-[88px]">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-sm font-semibold">
              <Icon name="cap" className="h-[18px] w-[18px] text-amber" /> Beasiswa dalam negeri
            </span>
            <h1 className="text-[clamp(34px,4.6vw,58px)] font-extrabold leading-[1.1] text-white">
              Temukan, pahami, dan siapkan <span className="text-amber">beasiswamu</span> dalam satu tempat.
            </h1>
            <p className="mt-5 max-w-[540px] text-lg leading-relaxed text-white/90">
              Cari beasiswa, lihat apakah kamu memenuhi syaratnya lengkap dengan alasannya, lalu siapkan dokumen pendaftaran. Tanpa perlu membuat akun.
            </p>
            <form
              className="mt-7 flex max-w-[580px] flex-wrap items-center gap-2 rounded-[20px] bg-white p-2 pl-4 shadow-2xl"
              onSubmit={(e) => {
                e.preventDefault();
                navigate(q.trim() ? `/jelajahi?q=${encodeURIComponent(q.trim())}` : '/jelajahi');
              }}
            >
              <Icon name="search" className="text-ink-soft" />
              <label htmlFor="hq" className="sr-only">Cari beasiswa</label>
              <input id="hq" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari nama beasiswa atau penyelenggara" className="min-h-[48px] min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-[#6A7090]" />
              <button type="submit" className="btn btn-amber w-full sm:w-auto">Cari beasiswa</button>
            </form>
            <div className="mt-[18px] flex flex-wrap items-center gap-2">
              <span className="mr-0.5 text-sm text-white/80">Mulai dari:</span>
              {QUICK.map(([l, to]) => (
                <Link key={l} to={to} className="inline-flex min-h-[40px] items-center rounded-full border-[1.5px] border-white/35 px-3.5 text-sm font-semibold text-white hover:bg-white/15">{l}</Link>
              ))}
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="wrap pt-14 md:pt-[84px]">
        <div className="mb-9 max-w-[640px]">
          <span className="kicker">Alur BeasiswaKu</span>
          <h2 className="text-[clamp(28px,3.2vw,40px)] font-extrabold">Dari cari sampai siap daftar</h2>
          <p className="mt-3 text-[17px] text-ink-soft">Tiga langkah dalam satu alur, supaya kamu tidak perlu berpindah-pindah situs dan tab.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {STEPS.map((s) => (
            <article key={s.n} className={`relative flex flex-col gap-3 rounded-[26px] border p-7 ${s.feat ? 'border-indigo bg-indigo text-white' : 'border-line bg-white'}`}>
              {(s.feat || s.diff) && <span className="absolute -top-3 left-7 rounded-full bg-amber px-2.5 py-1 text-xs font-extrabold text-[#1B1F3B]">Fitur unggulan</span>}
              <div className="flex items-center justify-between">
                <span className={`font-display text-[54px] font-extrabold leading-none tracking-tighter ${s.feat ? 'text-white/20' : 'text-indigo-light'}`}>{s.n}</span>
                <span className={`grid h-[52px] w-[52px] place-items-center rounded-2xl ${s.feat ? 'bg-amber text-[#1B1F3B]' : 'bg-amber-light text-[#8A5200]'}`}><Icon name={s.icon} /></span>
              </div>
              <span className={`text-[13px] font-bold uppercase tracking-wider ${s.feat ? 'text-white/80' : 'text-ink-soft'}`}>{s.tag}</span>
              <h3 className="text-2xl font-extrabold">{s.title}</h3>
              <p className={s.feat ? 'text-white/90' : 'text-ink-soft'}>{s.text}</p>
              <Link to={s.to} className={`link mt-auto pt-1.5 ${s.feat ? '!text-amber' : ''}`}>{s.cta}<Icon name="arrow" className="h-[18px] w-[18px]" /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="wrap pt-14 md:pt-[84px]">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div><span className="kicker">Jangan sampai terlewat</span><h2 className="text-[clamp(28px,3.2vw,40px)] font-extrabold">Deadline terdekat</h2></div>
          <Link to="/deadline" className="link">Lihat semua deadline<Icon name="arrow" className="h-[18px] w-[18px]" /></Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {closing.map((s) => <ScholarshipCard key={s.id} s={s} />)}
        </div>
      </section>

      <section className="wrap pt-14 md:pt-[84px]">
        <div className="grid items-center gap-10 rounded-[26px] bg-indigo-light p-7 md:rounded-[32px] md:p-12 lg:grid-cols-2">
          <div>
            <span className="kicker !bg-white">Eligibility Checker</span>
            <h2 className="text-[clamp(26px,3vw,38px)] font-extrabold">Kamu tahu kenapa cocok, atau kenapa belum.</h2>
            <p className="mb-6 mt-3.5 text-[17px] text-ink-soft">Isi status, jenjang, semester, dan IPK. BeasiswaKu memeriksa tiap syarat satu per satu, lalu menjelaskan alasan di balik setiap hasil.</p>
            <Link to="/cek-kesesuaian" className="btn btn-primary">Coba cek kesesuaian<Icon name="arrow" /></Link>
          </div>
          <div className="grid gap-3">
            {[
              ['bg-ok-bg text-ok-fg', 'check-circle', 'Sesuai', 'Semua syarat terpenuhi', 'Jenjang S1 dan semester 3 memenuhi syarat.'],
              ['bg-warn-bg text-warn-fg', 'alert', 'Perlu diperiksa', 'Ada syarat yang belum bisa dipastikan', 'Penghasilan orang tua perlu kamu cek sendiri di pengumuman resmi.'],
              ['bg-bad-bg text-bad-fg', 'x-circle', 'Tidak sesuai', 'Ada syarat yang tidak terpenuhi', 'IPK 2.90, sedangkan syarat minimalnya 3.00.'],
            ].map(([cls, icon, label, b, t]) => (
              <div key={label} className="flex items-start gap-3.5 rounded-[18px] bg-white px-[18px] py-4 shadow-[0_10px_24px_-16px_rgba(31,42,115,.5)]">
                <Badge cls={cls} icon={icon}>{label}</Badge>
                <div><b className="mb-0.5 block text-[15px]">{b}</b><span className="text-sm text-ink-soft">{t}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap pt-10">
        <div className="grid gap-5 md:grid-cols-3">
          {[['user', 'Akun opsional', 'Semua fitur utama bisa dipakai tanpa login atau daftar.'], ['lock', 'Tanpa data sensitif', 'Kami tidak meminta NIK, alamat, atau nomor rekening.'], ['device', 'Progres di browser-mu', 'Checklist dokumen tersimpan lokal di perangkat ini.']].map(([i, b, t]) => (
            <div key={b} className="flex items-start gap-3.5 py-5">
              <span className="grid h-[46px] w-[46px] shrink-0 place-items-center rounded-[14px] border border-line bg-white text-indigo"><Icon name={i} /></span>
              <div><b className="block font-bold">{b}</b><span className="text-sm text-ink-soft">{t}</span></div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
