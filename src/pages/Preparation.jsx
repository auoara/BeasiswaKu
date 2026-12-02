import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { Avatar, Badge, EmptyState, PageHead, ProgressBar } from '../components/ui';
import { DOC_HINTS } from '../lib/dummy';
import { byDeadline, getStatus } from '../lib/status';
import { useData, useStore } from '../store';

export default function Preparation() {
  const { items } = useData();
  const { prep, toggleDoc, removePrep } = useStore();

  const cards = Object.keys(prep).map((id) => items.find((s) => s.id === id)).filter(Boolean);
  let totalDone = 0;
  let total = 0;
  cards.forEach((s) => {
    total += s.dokumen.length;
    totalDone += s.dokumen.filter((_, i) => prep[s.id][i]).length;
  });
  const nearest = cards.filter((s) => getStatus(s).key !== 'ended').sort(byDeadline)[0];

  return (
    <div className="wrap py-6 pb-12 md:py-10 md:pb-[72px]">
      <PageHead kicker="My Preparation" title="Persiapanku">Centang dokumen yang sudah siap dan pantau progres tiap beasiswa.</PageHead>

      {cards.length === 0 ? (
        <EmptyState icon="list" title="Belum ada beasiswa yang disiapkan" action={<Link to="/jelajahi" className="btn btn-primary">Jelajahi beasiswa</Link>}>
          Buka detail beasiswa lalu tekan “Siapkan dokumen” untuk mulai mencentang daftar dokumennya.
        </EmptyState>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
          <div className="grid gap-[18px]">
            {cards.map((s) => {
              const arr = prep[s.id];
              const done = s.dokumen.filter((_, i) => arr[i]).length;
              const pct = Math.round((100 * done) / s.dokumen.length);
              const st = getStatus(s);
              return (
                <article key={s.id} className="card p-[22px]">
                  <div className="flex flex-wrap items-center gap-3.5">
                    <Avatar nama={s.nama} />
                    <div className="min-w-[200px] flex-1"><h3 className="text-[19px] font-bold">{s.nama}</h3><p className="text-sm text-ink-soft">{s.penyelenggara}</p></div>
                    <Badge cls={st.cls} icon={st.icon}>{st.daysText}</Badge>
                  </div>
                  <div className="mb-2 mt-4 flex items-center gap-3">
                    <div className="flex-1"><ProgressBar pct={pct} done={pct === 100} /></div>
                    <b className="whitespace-nowrap text-sm">{done}/{s.dokumen.length} dokumen</b>
                  </div>
                  <div>
                    {s.dokumen.map((d, i) => (
                      <label key={d} className="relative flex cursor-pointer items-start gap-3.5 border-t border-line px-1 py-3">
                        <input type="checkbox" checked={!!arr[i]} onChange={() => toggleDoc(s.id, i)} className="peer absolute left-0 top-0 h-11 w-11 cursor-pointer opacity-0" />
                        <span className="mt-px grid h-[26px] w-[26px] shrink-0 place-items-center rounded-lg border-2 border-[#AEB5DB] bg-white text-transparent transition peer-checked:border-indigo peer-checked:bg-indigo peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-indigo">
                          <Icon name="check" className="h-4 w-4 [stroke-width:3]" />
                        </span>
                        <span>
                          <b className={`block font-semibold ${arr[i] ? 'text-ink-soft line-through' : ''}`}>{d}</b>
                          {DOC_HINTS[d] && <small className="mt-px block text-[13px] text-ink-soft">{DOC_HINTS[d]}</small>}
                        </span>
                      </label>
                    ))}
                  </div>
                  {pct === 100 && <div className="mt-2.5 flex items-center gap-2.5 rounded-2xl bg-ok-bg px-3.5 py-3 font-bold text-ok-fg"><Icon name="check-circle" />Semua dokumen siap. Saatnya daftar di situs resmi.</div>}
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5">
                    <Link to={`/beasiswa/${s.id}`} className="link">Lihat persyaratan<Icon name="arrow" className="h-[18px] w-[18px]" /></Link>
                    <button type="button" className="link !text-bad-fg" onClick={() => removePrep(s.id)}><Icon name="trash" />Hapus progres</button>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="card grid gap-3.5 p-[22px] lg:sticky lg:top-[92px]">
            <h2 className="text-[19px] font-extrabold">Ringkasan</h2>
            <div>
              <div className="font-display text-[40px] font-extrabold leading-none tracking-tight">{totalDone}<span className="text-xl font-bold text-ink-soft">/{total}</span></div>
              <p className="mt-1 text-sm text-ink-soft">dokumen sudah siap dari {cards.length} beasiswa</p>
            </div>
            <ProgressBar pct={total ? Math.round((100 * totalDone) / total) : 0} />
            <div className="text-sm"><b>Deadline terdekat</b><p className="mt-0.5 text-ink-soft">{nearest ? `${nearest.nama}, ${getStatus(nearest).daysText.toLowerCase()}` : 'Belum ada'}</p></div>
            <p className="flex gap-2.5 text-[13px] text-ink-soft"><Icon name="device" className="mt-px h-[18px] w-[18px] text-indigo" />Tersimpan di browser ini. Progres hilang jika data browser dihapus dan tidak terbawa ke perangkat lain.</p>
            <Link to="/jelajahi" className="btn btn-ghost w-full"><Icon name="plus" />Tambah beasiswa</Link>
          </aside>
        </div>
      )}
    </div>
  );
}
