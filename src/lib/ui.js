const COLORS = ['#2F3E9E', '#0F6B6B', '#7A2E7A', '#A23B1E', '#22507A', '#5C6B12', '#5B3BA8', '#9B2C5A', '#8A4B00', '#1F6B3A'];

export function initials(nama) {
  const w = String(nama).replace(/^beasiswa\s+/i, '').split(/\s+/).filter(Boolean);
  if (w.length > 1) return (w[0][0] + w[1][0]).toUpperCase();
  return (w[0] || 'B').slice(0, 2).toUpperCase();
}

export function avatarColor(nama) {
  let h = 0;
  for (const c of String(nama)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return COLORS[h % COLORS.length];
}

export const KATEGORI = ['Pemerintah', 'Pemda', 'Kampus', 'BUMN / Perusahaan', 'Yayasan'];
export const KATEGORI_LABEL = {
  Pemerintah: 'Pemerintah',
  Pemda: 'Pemerintah daerah',
  Kampus: 'Perguruan tinggi',
  'BUMN / Perusahaan': 'BUMN / Perusahaan',
  Yayasan: 'Yayasan / Lembaga sosial',
};
export const JENJANG = ['D3', 'S1', 'S2'];
