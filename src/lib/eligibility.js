// Eligibility Checker: aturan if-else sederhana (bukan AI).
// Hasil: 'ok' (Sesuai) | 'warn' (Perlu diperiksa) | 'bad' (Tidak sesuai) + alasan per kriteria.
import { getStatus, formatDate } from './status';

export const RESULT = {
  ok: { label: 'Sesuai', cls: 'bg-ok-bg text-ok-fg', icon: 'check-circle', iconCls: 'text-[#12803F]', rank: 0 },
  warn: { label: 'Perlu diperiksa', cls: 'bg-warn-bg text-warn-fg', icon: 'alert', iconCls: 'text-[#B26A00]', rank: 1 },
  bad: { label: 'Tidak sesuai', cls: 'bg-bad-bg text-bad-fg', icon: 'x-circle', iconCls: 'text-[#C0392B]', rank: 2 },
};

const STATUS_LABEL = { aktif: 'mahasiswa aktif', calon: 'calon mahasiswa' };

// form: { status: 'aktif'|'calon', jenjang: 'D3'|'S1'|'S2', semester: number, ipk: string }
export function evaluate(s, form) {
  const crit = [];
  const add = (label, state, reason) => crit.push({ label, state, reason });
  const st = getStatus(s);

  const jenTxt = s.jenjang.join(' / ');
  if (s.jenjang.includes(form.jenjang)) add('Jenjang', 'ok', `Beasiswa ini untuk ${jenTxt}, sesuai pilihanmu (${form.jenjang}).`);
  else add('Jenjang', 'bad', `Beasiswa ini untuk ${jenTxt}, sedangkan kamu memilih ${form.jenjang}.`);

  const need = s.statusPenerima.map((x) => STATUS_LABEL[x]).join(' atau ');
  if (s.statusPenerima.includes(form.status)) add('Status', 'ok', `Terbuka untuk ${need}.`);
  else add('Status', 'bad', `Hanya untuk ${need}, sedangkan statusmu ${STATUS_LABEL[form.status]}.`);

  if (s.semesterMaks && form.status === 'aktif') {
    const lo = s.semesterMin || 1;
    const rng = lo === 1 ? `maksimal semester ${s.semesterMaks}` : `semester ${lo} sampai ${s.semesterMaks}`;
    if (form.semester >= lo && form.semester <= s.semesterMaks) add('Semester', 'ok', `Semester ${form.semester} memenuhi syarat (${rng}).`);
    else add('Semester', 'bad', `Semester ${form.semester} di luar syarat (${rng}).`);
  }

  if (s.ipkMin) {
    const raw = String(form.ipk || '').trim().replace(',', '.');
    const v = parseFloat(raw);
    if (!raw) add('IPK', 'warn', `Syarat IPK minimal ${s.ipkMin.toFixed(2)}. Isi IPK-mu agar bisa diperiksa otomatis.`);
    else if (Number.isNaN(v) || v < 0 || v > 4) add('IPK', 'warn', 'IPK yang kamu isi belum valid. Isi angka antara 0 dan 4.');
    else if (v >= s.ipkMin) add('IPK', 'ok', `IPK ${v.toFixed(2)} memenuhi syarat minimal ${s.ipkMin.toFixed(2)}.`);
    else add('IPK', 'bad', `IPK ${v.toFixed(2)} di bawah syarat minimal ${s.ipkMin.toFixed(2)}.`);
  }

  s.syaratLain.forEach((m) => add('Syarat lain', 'warn', `${m}. Tidak bisa diperiksa otomatis, cek di pengumuman resmi.`));

  if (st.key === 'ended') add('Periode', 'bad', `Pendaftaran sudah ditutup pada ${formatDate(s.tanggalTutup)}.`);
  if (st.key === 'soon') add('Periode', 'warn', `Pendaftaran baru dibuka ${formatDate(s.tanggalBuka)}. Mulai siapkan dokumen dari sekarang.`);

  let state = 'ok';
  if (crit.some((c) => c.state === 'bad')) state = 'bad';
  else if (crit.some((c) => c.state === 'warn')) state = 'warn';
  return { state, criteria: crit };
}
