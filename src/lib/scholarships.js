// Lapisan data: Supabase kalau tersedia, kalau tidak pakai data lokal (dummy).
import { supabase, hasSupabase } from './supabase';
import { getDummy } from './dummy';

const LOCAL_KEY = 'beasiswaku.local.items.v1';

// baris database (snake_case) -> objek aplikasi (camelCase)
export function fromRow(r) {
  return {
    id: r.id,
    nama: r.nama,
    penyelenggara: r.penyelenggara,
    kategori: r.kategori,
    jenjang: r.jenjang || [],
    pendanaan: r.pendanaan,
    tanggalBuka: r.tanggal_buka,
    tanggalTutup: r.tanggal_tutup,
    ipkMin: r.ipk_min == null ? null : Number(r.ipk_min),
    semesterMin: r.semester_min,
    semesterMaks: r.semester_maks,
    statusPenerima: r.status_penerima || [],
    syaratLain: r.syarat_lain || [],
    sasaran: r.sasaran || '',
    benefit: r.benefit || [],
    dokumen: r.dokumen || [],
    linkResmi: r.link_resmi,
    diperbaruiPada: r.diperbarui_pada,
    isDummy: !!r.is_dummy,
  };
}

export function toRow(s) {
  const row = {
    nama: s.nama,
    penyelenggara: s.penyelenggara,
    kategori: s.kategori,
    jenjang: s.jenjang,
    pendanaan: s.pendanaan,
    tanggal_buka: s.tanggalBuka,
    tanggal_tutup: s.tanggalTutup,
    ipk_min: s.ipkMin,
    semester_min: s.semesterMin,
    semester_maks: s.semesterMaks,
    status_penerima: s.statusPenerima,
    syarat_lain: s.syaratLain,
    sasaran: s.sasaran,
    benefit: s.benefit,
    dokumen: s.dokumen,
    link_resmi: s.linkResmi,
    diperbarui_pada: new Date().toISOString().slice(0, 10),
    is_dummy: false,
  };
  if (s.id && !String(s.id).startsWith('local-')) row.id = s.id;
  return row;
}

function readLocal() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* abaikan */
  }
  return null;
}

function writeLocal(items) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(items));
  } catch {
    /* abaikan */
  }
}

export async function fetchAll() {
  if (hasSupabase) {
    const { data, error } = await supabase.from('scholarships').select('*').order('tanggal_tutup', { ascending: true });
    if (error) throw error;
    return data.map(fromRow);
  }
  return readLocal() || getDummy();
}

// Hanya dipakai halaman admin. Di Supabase, RLS memastikan hanya admin yang berhasil.
export async function saveOne(item, currentItems) {
  if (hasSupabase) {
    const { error } = await supabase.from('scholarships').upsert(toRow(item));
    if (error) throw error;
    return fetchAll();
  }
  const exists = currentItems.some((x) => x.id === item.id);
  const next = exists
    ? currentItems.map((x) => (x.id === item.id ? item : x))
    : [{ ...item, id: 'local-' + Date.now() }, ...currentItems];
  writeLocal(next);
  return next;
}

export async function removeOne(id, currentItems) {
  if (hasSupabase) {
    const { error } = await supabase.from('scholarships').delete().eq('id', id);
    if (error) throw error;
    return fetchAll();
  }
  const next = currentItems.filter((x) => x.id !== id);
  writeLocal(next);
  return next;
}
