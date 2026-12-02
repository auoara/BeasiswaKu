import { Link, useNavigate } from 'react-router-dom';
import Icon from './Icon';
import { Avatar, StatusBadge, Tags } from './ui';
import { formatDate, getStatus } from '../lib/status';
import { useStore } from '../store';

export default function ScholarshipCard({ s, withCompare = false }) {
  const navigate = useNavigate();
  const { saved, toggleSaved, compare, toggleCompare, startPrep } = useStore();
  const st = getStatus(s);
  const isSaved = saved.includes(s.id);
  const picked = compare.includes(s.id);
  const full = !picked && compare.length >= 3;

  return (
    <article className={`flex flex-col gap-3.5 rounded-[22px] border bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-lift ${picked ? 'border-indigo ring-2 ring-indigo' : 'border-line hover:border-[#C3CAF0]'}`}>
      <div className="flex items-start gap-3.5">
        <Avatar nama={s.nama} />
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold leading-tight">
            <Link to={`/beasiswa/${s.id}`} className="hover:underline">{s.nama}</Link>
          </h3>
          <p className="mt-0.5 text-sm text-ink-soft">{s.penyelenggara}</p>
        </div>
        <button
          type="button"
          aria-pressed={isSaved}
          aria-label={`${isSaved ? 'Hapus dari tersimpan' : 'Simpan beasiswa'}: ${s.nama}`}
          onClick={() => toggleSaved(s.id)}
          className={`-mr-2 -mt-1.5 grid h-11 w-11 shrink-0 place-items-center rounded-xl hover:bg-indigo-light ${isSaved ? 'text-indigo' : 'text-[#5C6285]'}`}
        >
          <Icon name="bookmark" className={`h-5 w-5 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>
      <Tags s={s} />
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 border-t border-dashed border-[#D3D8EE] pt-3.5">
        <div className="flex items-center gap-2.5 text-ink-soft">
          <Icon name="cal" />
          <div>
            <div className="text-[15px] font-bold text-ink">{formatDate(s.tanggalTutup)}</div>
            <div className="text-[13px]">{st.daysText}</div>
          </div>
        </div>
        <StatusBadge s={s} />
      </div>
      <div className="flex gap-2.5">
        <Link to={`/beasiswa/${s.id}`} className="btn btn-primary btn-sm flex-1">Lihat detail</Link>
        {withCompare ? (
          <button type="button" aria-pressed={picked} disabled={full} onClick={() => toggleCompare(s.id)} className={`btn btn-ghost btn-sm ${picked ? '!border-indigo !bg-indigo-light' : ''}`}>
            <Icon name={picked ? 'check' : 'plus'} className="h-4 w-4" />
            {picked ? 'Dipilih' : 'Bandingkan'}
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              startPrep(s);
              navigate('/persiapanku');
            }}
          >
            Siapkan
          </button>
        )}
      </div>
    </article>
  );
}
