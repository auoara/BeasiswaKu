import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Message } from '../../components/ui';
import { addDaysISO, today, toISO } from '../../lib/status';
import { JENJANG, KATEGORI } from '../../lib/ui';
import { useData } from '../../store';

const lines = (t) => t.split('\n').map((x) => x.trim()).filter(Boolean);

export default function AdminForm() {
  const { id } = useParams();
  const { items, save } = useData();
  const navigate = useNavigate();
  const old = id ? items.find((s) => s.id === id) : null;

  const [f, setF] = useState(() => ({
    nama: old?.nama || '',
    penyelenggara: old?.penyelenggara || '',
    kategori: old?.kategori || KATEGORI[0],
    jenjang: old?.jenjang || ['S1'],
    pendanaan: old?.pendanaan || 'Penuh',
    tanggalBuka: old?.tanggalBuka || toISO(today()),
    tanggalTutup: old?.tanggalTutup || addDaysISO(30),
    ipkMin: old?.ipkMin ?? '',
    semesterMin: old?.semesterMin ?? '',
    semesterMaks: old?.semesterMaks ?? '',
    statusPenerima: old?.statusPenerima || ['aktif'],
    sasaran: old?.sasaran || '',
    syaratLain: (old?.syaratLain || []).join('\n'),
    benefit: (old?.benefit || []).join('\n'),
    dokumen: (old?.dokumen || []).join('\n'),
    linkResmi: old?.linkResmi || '',
  }));
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState('');
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }));
  const toggle = (k, v) => set(k, f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v]);

  if (id && !old) return <div className="wrap py-10">Data tidak ditemukan. <Link to="/admin" className="link">Kembali</Link></div>;

  const validate = () => {
    const e = {};
    if (!f.nama.trim()) e.nama = 'Nama beasiswa wajib diisi.';
    if (!f.penyelenggara.trim()) e.penyelenggara = 'Penyelenggara wajib diisi.';
    if (!f.jenjang.length) e.jenjang = 'Pilih minimal satu jenjang.';
    if (!f.statusPenerima.length) e.statusPenerima = 'Pilih minimal satu status.';
    if (!f.tanggalBuka || !f.tanggalTutup) e.tanggal = 'Tanggal buka dan tutup wajib diisi.';
    else if (f.tanggalTutup < f.tanggalBuka) e.tanggal = 'Tanggal tutup tidak boleh sebelum tanggal buka.';
    if (f.ipkMin !== '' && (Number(f.ipkMin) < 0 || Number(f.ipkMin) > 4 || Number.isNaN(Number(f.ipkMin)))) e.ipkMin = 'IPK harus 0 sampai 4.';
    if (!lines(f.dokumen).length) e.dokumen = 'Isi minimal satu dokumen (satu per baris).';
    if (!/^https?:\/\//.test(f.linkResmi.trim())) e.linkResmi = 'Tautan harus diawali http:// atau https://';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    setFail('');
    const num = (v) => (v === '' ? null : Number(v));
    try {
      await save({
        ...(old || {}),
        id: old?.id,
        nama: f.nama.trim(),
        penyelenggara: f.penyelenggara.trim(),
        kategori: f.kategori,
        jenjang: f.jenjang,
        pendanaan: f.pendanaan,
        tanggalBuka: f.tanggalBuka,
        tanggalTutup: f.tanggalTutup,
        ipkMin: num(f.ipkMin),
        semesterMin: num(f.semesterMin),
        semesterMaks: num(f.semesterMaks),
        statusPenerima: f.statusPenerima,
        sasaran: f.sasaran.trim(),
        syaratLain: lines(f.syaratLain),
        benefit: lines(f.benefit),
        dokumen: lines(f.dokumen),
        linkResmi: f.linkResmi.trim(),
        diperbaruiPada: toISO(today()),
        isDummy: false,
      });
      navigate('/admin');
    } catch (err) {
      setFail(`Gagal menyimpan: ${err.message}`);
      setBusy(false);
    }
  };

  const Err = ({ k }) => (errors[k] ? <small className="mt-1 block text-[13px] font-semibold text-bad-fg" role="alert">{errors[k]}</small> : null);
  const Check = ({ k, v, label }) => (
    <label className="inline-flex min-h-[44px] items-center gap-2 pr-4 font-semibold"><input type="checkbox" checked={f[k].includes(v)} onChange={() => toggle(k, v)} className="h-5 w-5 accent-[#2F3E9E]" />{label}</label>
  );

  return (
    <div className="min-h-screen bg-page">
      <div className="wrap max-w-[820px] py-8">
        <Link to="/admin" className="link mb-3">Kembali ke daftar</Link>
        <h1 className="mb-5 text-[28px] font-extrabold">{old ? 'Ubah beasiswa' : 'Tambah beasiswa'}</h1>
        <form onSubmit={submit} noValidate className="card grid gap-5 p-6">
          {fail && <Message kind="err">{fail}</Message>}
          <div><label className="label" htmlFor="nama">Nama beasiswa</label><input id="nama" className="input" value={f.nama} onChange={(e) => set('nama', e.target.value)} /><Err k="nama" /></div>
          <div><label className="label" htmlFor="pen">Penyelenggara</label><input id="pen" className="input" value={f.penyelenggara} onChange={(e) => set('penyelenggara', e.target.value)} /><Err k="penyelenggara" /></div>
          <div className="grid gap-4 md:grid-cols-2">
            <div><label className="label" htmlFor="kat">Kategori</label><select id="kat" className="input" value={f.kategori} onChange={(e) => set('kategori', e.target.value)}>{KATEGORI.map((k) => <option key={k}>{k}</option>)}</select></div>
            <div><label className="label" htmlFor="pd">Pendanaan</label><select id="pd" className="input" value={f.pendanaan} onChange={(e) => set('pendanaan', e.target.value)}><option>Penuh</option><option>Sebagian</option></select></div>
          </div>
          <fieldset><legend className="label">Jenjang</legend>{JENJANG.map((j) => <Check key={j} k="jenjang" v={j} label={j} />)}<Err k="jenjang" /></fieldset>
          <fieldset><legend className="label">Status penerima</legend><Check k="statusPenerima" v="aktif" label="Mahasiswa aktif" /><Check k="statusPenerima" v="calon" label="Calon mahasiswa" /><Err k="statusPenerima" /></fieldset>
          <div className="grid gap-4 md:grid-cols-2">
            <div><label className="label" htmlFor="tb">Tanggal buka</label><input id="tb" type="date" className="input" value={f.tanggalBuka} onChange={(e) => set('tanggalBuka', e.target.value)} /></div>
            <div><label className="label" htmlFor="tt">Tanggal tutup</label><input id="tt" type="date" className="input" value={f.tanggalTutup} onChange={(e) => set('tanggalTutup', e.target.value)} /></div>
          </div>
          <Err k="tanggal" />
          <div className="grid gap-4 md:grid-cols-3">
            <div><label className="label" htmlFor="ipk">IPK minimum</label><input id="ipk" className="input" inputMode="decimal" placeholder="kosong = tidak ada" value={f.ipkMin} onChange={(e) => set('ipkMin', e.target.value)} /><Err k="ipkMin" /></div>
            <div><label className="label" htmlFor="smin">Semester minimum</label><input id="smin" type="number" min="1" className="input" value={f.semesterMin} onChange={(e) => set('semesterMin', e.target.value)} /></div>
            <div><label className="label" htmlFor="smak">Semester maksimum</label><input id="smak" type="number" min="1" className="input" value={f.semesterMaks} onChange={(e) => set('semesterMaks', e.target.value)} /></div>
          </div>
          <div><label className="label" htmlFor="sas">Sasaran penerima</label><textarea id="sas" rows="2" className="input" value={f.sasaran} onChange={(e) => set('sasaran', e.target.value)} /></div>
          <div><label className="label" htmlFor="dok">Dokumen (satu per baris)</label><textarea id="dok" rows="5" className="input" value={f.dokumen} onChange={(e) => set('dokumen', e.target.value)} /><Err k="dokumen" /></div>
          <div><label className="label" htmlFor="syr">Syarat lain (satu per baris)</label><textarea id="syr" rows="3" className="input" value={f.syaratLain} onChange={(e) => set('syaratLain', e.target.value)} /></div>
          <div><label className="label" htmlFor="ben">Benefit (satu per baris)</label><textarea id="ben" rows="3" className="input" value={f.benefit} onChange={(e) => set('benefit', e.target.value)} /></div>
          <div><label className="label" htmlFor="lnk">Tautan resmi</label><input id="lnk" className="input" placeholder="https://" value={f.linkResmi} onChange={(e) => set('linkResmi', e.target.value)} /><Err k="linkResmi" /></div>
          <div className="flex gap-3"><button type="submit" className="btn btn-primary" disabled={busy}>{busy ? 'Menyimpan…' : 'Simpan'}</button><Link to="/admin" className="btn btn-ghost">Batal</Link></div>
        </form>
      </div>
    </div>
  );
}
