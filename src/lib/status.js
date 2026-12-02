// Tanggal & status pendaftaran (dihitung dari hari ini, tidak disimpan di database).
const DAY = 86400000;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

export function today() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

// 'YYYY-MM-DD' -> Date lokal (tanpa geseran zona waktu)
export function parseDate(s) {
  const [y, m, d] = String(s).split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function toISO(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function addDaysISO(n) {
  return toISO(new Date(today().getTime() + n * DAY));
}

export function formatDate(s) {
  const d = parseDate(s);
  return `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`;
}

export function daysUntil(s) {
  return Math.round((parseDate(s) - today()) / DAY);
}

export const STATUS = {
  soon: { label: 'Segera dibuka', cls: 'bg-soon-bg text-soon-fg', icon: 'clock' },
  open: { label: 'Sedang dibuka', cls: 'bg-ok-bg text-ok-fg', icon: 'check-circle' },
  closing: { label: 'Segera ditutup', cls: 'bg-closing-bg text-closing-fg', icon: 'alert' },
  ended: { label: 'Berakhir', cls: 'bg-ended-bg text-ended-fg', icon: 'x-circle' },
};

export function getStatus(s) {
  const open = daysUntil(s.tanggalBuka);
  const close = daysUntil(s.tanggalTutup);
  let key = 'open';
  if (open > 0) key = 'soon';
  else if (close < 0) key = 'ended';
  else if (close <= 14) key = 'closing';

  let daysText;
  if (key === 'soon') daysText = `Dibuka ${open} hari lagi`;
  else if (key === 'ended') daysText = `Ditutup ${-close} hari lalu`;
  else daysText = close === 0 ? 'Tutup hari ini' : `Tutup ${close} hari lagi`;

  return { key, ...STATUS[key], daysText, closeIn: close };
}

// Urut: yang masih berjalan dulu (deadline terdekat), yang berakhir di bawah.
export function byDeadline(a, b) {
  const ea = getStatus(a).key === 'ended';
  const eb = getStatus(b).key === 'ended';
  if (ea !== eb) return ea ? 1 : -1;
  return a.tanggalTutup.localeCompare(b.tanggalTutup);
}
