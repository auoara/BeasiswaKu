import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { Avatar, Badge, EmptyState, Message, PageHead } from '../components/ui';
import { formatDate, getStatus } from '../lib/status';
import { useData, useStore } from '../store';

export default function Saved() {
  const { items } = useData();
  const { saved, toggleSaved } = useStore();
  const rows = saved.map((id) => items.find((s) => s.id === id)).filter(Boolean);

  return (
    <div className="wrap py-6 pb-12 md:py-10 md:pb-[72px]">
      <PageHead kicker="Favorit" title="Beasiswa tersimpan">Beasiswa yang kamu tandai, supaya mudah dibuka lagi.</PageHead>
      <div className="mb-5"><Message kind="info">Daftar ini tersimpan di browser ini saja.</Message></div>

      {rows.length === 0 ? (
        <EmptyState icon="bookmark" title="Belum ada beasiswa tersimpan" action={<Link to="/jelajahi" className="btn btn-primary">Jelajahi beasiswa</Link>}>
          Tekan ikon penanda di kartu beasiswa untuk menyimpannya di sini.
        </EmptyState>
      ) : (
        <div className="grid gap-3">
          {rows.map((s) => {
            const st = getStatus(s);
            return (
              <article key={s.id} className={`flex flex-wrap items-center gap-[18px] rounded-[20px] border border-line bg-white py-4 pl-4 pr-5 ${st.key === 'ended' ? 'opacity-70' : ''}`}>
                <Avatar nama={s.nama} />
                <div className="min-w-[220px] flex-1">
                  <h3 className="text-lg font-bold">{s.nama}</h3>
                  <p className="text-sm text-ink-soft">{s.penyelenggara} · tutup {formatDate(s.tanggalTutup)}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge cls={st.cls} icon={st.icon}>{st.daysText}</Badge>
                  <Link to={`/beasiswa/${s.id}`} className="btn btn-ghost btn-sm">Detail</Link>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => toggleSaved(s.id)}><Icon name="trash" className="h-4 w-4" />Lepas</button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
