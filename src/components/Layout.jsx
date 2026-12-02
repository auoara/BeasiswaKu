import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Icon from './Icon';
import { useStore } from '../store';

const NAV = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/jelajahi', label: 'Jelajahi' },
  { to: '/persiapanku', label: 'Persiapanku', count: 'prep' },
  { to: '/deadline', label: 'Deadline' },
  { to: '/tentang', label: 'Tentang' },
];

const BOTTOM = [
  { to: '/', label: 'Beranda', icon: 'home', end: true },
  { to: '/jelajahi', label: 'Jelajahi', icon: 'find' },
  { to: '/cek-kesesuaian', label: 'Cek', icon: 'check-circle' },
  { to: '/persiapanku', label: 'Persiapan', icon: 'list', count: 'prep' },
  { to: '/deadline', label: 'Deadline', icon: 'cal' },
];

export function Logo({ dark = false }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg className="h-[38px] w-[38px]" viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="12" fill="#2F3E9E" />
        <path d="M11 31V20a9 9 0 0 1 18 0v11z" fill="#F5A524" />
        <path d="M15.5 23.5l3.2 3.2 5.8-6.4" fill="none" stroke="#1B1F3B" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`font-display text-xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-ink'}`}>
        Beasiswa<b className={dark ? 'text-amber' : 'text-[#A35F00]'}>Ku</b>
      </span>
    </span>
  );
}

function CountBadge({ n }) {
  if (!n) return null;
  return <span className="grid h-[22px] min-w-[22px] place-items-center rounded-full bg-indigo px-1.5 text-xs font-bold text-white">{n}</span>;
}

export default function Layout() {
  const { pathname } = useLocation();
  const { prep, saved } = useStore();
  const prepCount = Object.keys(prep).length;
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className="wrap flex h-[60px] items-center gap-3 md:h-[72px] md:gap-5">
          <Link to="/" aria-label="BeasiswaKu, ke beranda" className="flex min-h-[44px] items-center"><Logo /></Link>
          <nav className="ml-auto hidden gap-0.5 md:flex" aria-label="Navigasi utama">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `inline-flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 text-[15px] font-semibold hover:bg-indigo-light hover:text-indigo ${isActive ? 'bg-indigo-light text-indigo' : 'text-ink-soft'}`}>
                {n.label}
                {n.count && <CountBadge n={prepCount} />}
              </NavLink>
            ))}
          </nav>
          <Link to="/cek-kesesuaian" className="btn btn-amber btn-sm hidden md:inline-flex">Cek kesesuaian</Link>
          <Link to="/tersimpan" aria-label={`Beasiswa tersimpan (${saved.length})`} className="relative ml-auto grid h-11 w-11 place-items-center rounded-xl text-ink-soft hover:bg-indigo-light hover:text-indigo md:ml-0">
            <Icon name="bookmark" />
            {saved.length > 0 && <span className="absolute -right-0.5 top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-indigo px-1 text-[11px] font-bold text-white">{saved.length}</span>}
          </Link>
        </div>
      </header>

      <main className="flex-1"><Outlet /></main>

      <footer className="mt-20 bg-footer py-12 text-white/80">
        <div className="wrap grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-3 max-w-[520px] text-sm leading-7">
              Temukan, pahami, dan siapkan beasiswamu dalam satu tempat. Proyek pribadi, bukan situs resmi penyelenggara beasiswa. Hasil pemeriksaan bukan jaminan diterima; persyaratan dan periode pendaftaran harus dicek di pengumuman resmi.
            </p>
          </div>
          <div className="flex flex-col items-start">
            {[['/', 'Beranda'], ['/jelajahi', 'Jelajahi beasiswa'], ['/cek-kesesuaian', 'Cek kesesuaian'], ['/persiapanku', 'Persiapanku'], ['/tersimpan', 'Beasiswa tersimpan'], ['/tentang', 'Tentang BeasiswaKu'], ['/admin', 'Masuk admin']].map(([to, l]) => (
              <Link key={to} to={to} className="flex min-h-[40px] items-center font-medium text-white/90 hover:text-amber">{l}</Link>
            ))}
          </div>
        </div>
      </footer>

      <nav className="sticky bottom-0 z-40 grid grid-cols-5 border-t border-line bg-white px-1 py-1.5 md:hidden" aria-label="Navigasi bawah">
        {BOTTOM.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `relative flex min-h-[56px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11.5px] font-semibold ${isActive ? 'text-indigo' : 'text-ink-soft'}`}>
            {({ isActive }) => (
              <>
                <span className={`grid h-[30px] w-[52px] place-items-center rounded-full ${isActive ? 'bg-indigo-light' : ''}`}><Icon name={n.icon} /></span>
                <span>{n.label}</span>
                {n.count && prepCount > 0 && <span className="absolute right-[calc(50%-32px)] top-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-indigo px-1 text-[11px] font-bold text-white">{prepCount}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
