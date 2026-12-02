import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { Avatar, Badge, PageHead } from '../components/ui';
import { byDeadline, formatDate, getStatus, parseDate, STATUS } from '../lib/status';
import { useData } from '../store';

const MON = ['JAN', 'FEB', 'MAR', 'APR', 'MEI', 'JUN', 'JUL', 'AGU', 'SEP', 'OKT', 'NOV', 'DES'];

export default function Deadline() {
  const { items } = useData();
  const rows = [...items].sort(byDeadline);
  const sum = ['closing', 'open', 'soon', 'ended'].map((k) => ({ k, ...STATUS[k], n: items.filter((s) => getStatus(s).key === k).length }));

  return (
    <div className="wrap py-6 pb-12 md:py-10 md:pb-[72px]">
      <PageHead kicker="Deadline Tracker" title="Deadline beasiswa">Diurutkan dari yang paling dekat. Beasiswa yang sudah berakhir ada di bagian bawah.</PageHead>

      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {sum.map((s) => (
          <div key={s.k} className="flex items-center gap-3 rounded-[18px] border border-line bg-white px-[18px] py-4">
            <span className={`grid place-items-center rounded-full p-2 ${s.cls}`}><Icon name={s.icon} /></span>
            <div><b className="block font-display text-[28px] font-extrabold leading-none">{s.n}</b><span className="text-sm text-ink-soft">{s.label}</span></div>
          </div>
        ))}
      </div>

      <div className="grid gap-3">
        {rows.map((s) => {
          const st = getStatus(s);
          const d = parseDate(s.tanggalTutup);
          return (
            <article key={s.id} className={`flex flex-wrap items-center gap-[18px] rounded-[20px] border border-line bg-white py-4 pl-4 pr-5 ${st.key === 'ended' ? 'opacity-70' : ''}`}>
              <div className="flex h-[76px] w-[68px] shrink-0 flex-col items-center justify-center rounded-2xl bg-indigo-light text-indigo-dark" aria-hidden="true">
                <b className="font-display text-[28px] font-extrabold leading-none">{d.getDate()}</b>
                <span className="text-[13px] font-bold tracking-wider">{MON[d.getMonth()]}</span>
              </div>
              <Avatar nama={s.nama} />
              <div className="min-w-[220px] flex-1">
                <h3 className="text-lg font-bold">{s.nama}</h3>
                <p className="text-sm text-ink-soft">{s.penyelenggara} · tutup {formatDate(s.tanggalTutup)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge cls={st.cls} icon={st.icon}>{st.daysText}</Badge>
                <Link to={`/beasiswa/${s.id}`} className="btn btn-ghost btn-sm">Detail</Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
