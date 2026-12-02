import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { Avatar, EmptyState, PageHead } from '../components/ui';
import { formatDate, getStatus } from '../lib/status';
import { useData, useStore } from '../store';

const ROWS = [
  ['Penyelenggara', (s) => s.penyelenggara],
  ['Jenjang', (s) => s.jenjang.join(' / ')],
  ['Kategori', (s) => s.kategori],
  ['Pendanaan', (s) => s.pendanaan],
  ['IPK minimum', (s) => (s.ipkMin ? `≥ ${s.ipkMin.toFixed(2)}` : 'Tidak ada')],
  ['Semester', (s) => (s.semesterMaks ? (s.semesterMin > 1 ? `${s.semesterMin}–${s.semesterMaks}` : `Maks. ${s.semesterMaks}`) : 'Tidak dibatasi')],
  ['Jumlah dokumen', (s) => `${s.dokumen.length} dokumen`],
  ['Deadline', (s) => `${formatDate(s.tanggalTutup)} (${getStatus(s).daysText.toLowerCase()})`],
  ['Status', (s) => getStatus(s).label],
];

export default function Compare() {
  const { items } = useData();
  const { compare, toggleCompare } = useStore();
  const cols = compare.map((id) => items.find((s) => s.id === id)).filter(Boolean);
  const grid = { gridTemplateColumns: `150px repeat(${cols.length}, minmax(220px, 1fr))` };

  return (
    <div className="wrap py-6 pb-12 md:py-10 md:pb-[72px]">
      <Link to="/jelajahi" className="link mb-3"><Icon name="back" />Kembali ke Jelajahi</Link>
      <PageHead kicker="Scholarship Comparison" title="Bandingkan beasiswa">Lihat perbedaan syarat dan deadline secara berdampingan.</PageHead>

      {cols.length < 2 ? (
        <EmptyState icon="scale" title="Pilih minimal 2 beasiswa" action={<Link to="/jelajahi" className="btn btn-primary">Pilih beasiswa</Link>}>
          Di halaman Jelajahi, tekan “Bandingkan” pada 2 sampai 3 beasiswa, lalu kembali ke sini.
        </EmptyState>
      ) : (
        <div className="card overflow-x-auto p-1">
          <div className="grid min-w-[640px]" style={grid}>
            <div />
            {cols.map((s) => (
              <div key={s.id} className="flex flex-col items-start gap-2.5 px-4 pb-4 pt-5">
                <Avatar nama={s.nama} />
                <h3 className="text-lg font-bold">{s.nama}</h3>
                <div className="flex flex-wrap gap-2">
                  <Link to={`/beasiswa/${s.id}`} className="btn btn-primary btn-sm">Detail</Link>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => toggleCompare(s.id)}>Lepas</button>
                </div>
              </div>
            ))}
            {ROWS.map(([label, get]) => (
              <div key={label} className="contents">
                <div className="flex items-center border-t border-line p-4 text-sm font-bold text-ink-soft">{label}</div>
                {cols.map((s) => <div key={s.id} className="flex items-center border-t border-line p-4 font-medium">{get(s)}</div>)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
