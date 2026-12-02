// Data DUMMY (fiktif). Dipakai saat Supabase belum diisi. Tanggal dihitung dari hari ini.
import { addDaysISO } from './status';

const RAW = [
  { id: 's1', nama: 'Beasiswa Karya Nusa', penyelenggara: 'Yayasan Karya Nusa', kategori: 'Yayasan', jenjang: ['S1'], pendanaan: 'Penuh', buka: -20, tutup: 9, ipkMin: 3.0, semesterMin: null, semesterMaks: 4, statusPenerima: ['aktif'], syaratLain: [], sasaran: 'Mahasiswa S1 aktif di semester awal yang berprestasi dan ingin kuliah tanpa beban biaya.', benefit: ['Biaya kuliah penuh setiap semester', 'Tunjangan buku', 'Pendampingan mentor'], dokumen: ['CV', 'Transkrip nilai', 'Surat rekomendasi', 'Surat keterangan aktif kuliah', 'Motivation letter'] },
  { id: 's2', nama: 'Beasiswa Prestasi Kampus Unggul', penyelenggara: 'Universitas Contoh Nusantara', kategori: 'Kampus', jenjang: ['S1'], pendanaan: 'Penuh', buka: -30, tutup: 25, ipkMin: 3.25, semesterMin: 3, semesterMaks: 6, statusPenerima: ['aktif'], syaratLain: ['Memiliki prestasi akademik atau non-akademik tingkat kampus'], sasaran: 'Mahasiswa aktif universitas penyelenggara dengan prestasi yang konsisten.', benefit: ['Pembebasan UKT', 'Dana penelitian kecil'], dokumen: ['Transkrip nilai', 'Surat keterangan aktif kuliah', 'Portofolio prestasi', 'CV', 'Motivation letter', 'Pas foto'] },
  { id: 's3', nama: 'Beasiswa Putra Daerah Lestari', penyelenggara: 'Pemerintah Daerah Contoh', kategori: 'Pemda', jenjang: ['S1'], pendanaan: 'Sebagian', buka: -10, tutup: 40, ipkMin: null, semesterMin: null, semesterMaks: null, statusPenerima: ['calon', 'aktif'], syaratLain: ['Berdomisili di daerah penyelenggara', 'Penghasilan orang tua di bawah batas yang ditentukan'], sasaran: 'Putra-putri daerah dari keluarga dengan keterbatasan ekonomi.', benefit: ['Bantuan biaya pendidikan per semester', 'Tunjangan hidup bulanan'], dokumen: ['Kartu Keluarga', 'Surat keterangan domisili', 'Surat keterangan penghasilan orang tua', 'Motivation letter'] },
  { id: 's4', nama: 'Beasiswa Bakti Energi Negeri', penyelenggara: 'PT Energi Contoh', kategori: 'BUMN / Perusahaan', jenjang: ['S1'], pendanaan: 'Penuh', buka: -25, tutup: 5, ipkMin: 3.3, semesterMin: 3, semesterMaks: 6, statusPenerima: ['aktif'], syaratLain: ['Bersedia mengikuti program magang di perusahaan'], sasaran: 'Mahasiswa teknik dan sains aktif yang siap berkontribusi di sektor energi.', benefit: ['Biaya kuliah penuh', 'Uang saku bulanan', 'Program magang'], dokumen: ['CV', 'Transkrip nilai', 'Surat rekomendasi', 'Surat keterangan aktif kuliah', 'Motivation letter', 'Surat pernyataan bersedia magang'] },
  { id: 's5', nama: 'Beasiswa Pascasarjana Insan Unggul', penyelenggara: 'Kementerian Contoh', kategori: 'Pemerintah', jenjang: ['S2'], pendanaan: 'Penuh', buka: -5, tutup: 60, ipkMin: 3.25, semesterMin: null, semesterMaks: null, statusPenerima: ['calon'], syaratLain: ['Berusia sesuai batas yang ditentukan'], sasaran: 'Lulusan S1 yang akan menempuh S2 di perguruan tinggi dalam negeri.', benefit: ['Biaya pendidikan penuh', 'Tunjangan hidup', 'Dana penelitian tesis'], dokumen: ['Ijazah dan transkrip S1', 'CV', 'Rencana studi', 'Surat rekomendasi', 'Surat penerimaan kampus tujuan', 'Sertifikat bahasa'] },
  { id: 's6', nama: 'Beasiswa Cahaya Peduli', penyelenggara: 'Lembaga Sosial Cahaya', kategori: 'Yayasan', jenjang: ['S1'], pendanaan: 'Sebagian', buka: -15, tutup: 18, ipkMin: 2.75, semesterMin: null, semesterMaks: null, statusPenerima: ['aktif'], syaratLain: ['Penghasilan orang tua di bawah batas yang ditentukan'], sasaran: 'Mahasiswa aktif dari keluarga dengan keterbatasan ekonomi.', benefit: ['Bantuan biaya kuliah', 'Bantuan buku'], dokumen: ['Surat keterangan penghasilan orang tua', 'Kartu Keluarga', 'Transkrip nilai', 'Surat keterangan aktif kuliah'] },
  { id: 's7', nama: 'Beasiswa Jalur Prestasi Gemilang', penyelenggara: 'Universitas Contoh Gemilang', kategori: 'Kampus', jenjang: ['S1'], pendanaan: 'Penuh', buka: -60, tutup: -6, ipkMin: null, semesterMin: null, semesterMaks: null, statusPenerima: ['calon'], syaratLain: ['Rata-rata nilai rapor sesuai ketentuan'], sasaran: 'Calon mahasiswa baru dengan prestasi akademik atau non-akademik.', benefit: ['Pembebasan biaya masuk', 'Pembebasan UKT'], dokumen: ['Rapor', 'Surat keterangan lulus', 'Portofolio prestasi', 'Pas foto'] },
  { id: 's8', nama: 'Beasiswa Vokasi Terampil', penyelenggara: 'Politeknik Contoh', kategori: 'Pemerintah', jenjang: ['D3'], pendanaan: 'Penuh', buka: -3, tutup: 33, ipkMin: null, semesterMin: null, semesterMaks: 2, statusPenerima: ['aktif'], syaratLain: [], sasaran: 'Mahasiswa vokasi di semester awal yang ingin mengasah keterampilan praktik.', benefit: ['Biaya pendidikan penuh', 'Peralatan praktik'], dokumen: ['CV', 'Motivation letter', 'Surat keterangan aktif kuliah', 'Pas foto'] },
  { id: 's9', nama: 'Beasiswa Riset Muda Nusantara', penyelenggara: 'Lembaga Riset Contoh', kategori: 'Pemerintah', jenjang: ['S2'], pendanaan: 'Sebagian', buka: 12, tutup: 50, ipkMin: 3.5, semesterMin: null, semesterMaks: null, statusPenerima: ['calon', 'aktif'], syaratLain: [], sasaran: 'Mahasiswa S2 dengan rencana penelitian yang jelas.', benefit: ['Dana riset', 'Pendampingan publikasi'], dokumen: ['CV', 'Proposal riset', 'Surat rekomendasi', 'Transkrip nilai'] },
  { id: 's10', nama: 'Beasiswa Wirausaha Mahasiswa', penyelenggara: 'PT Mitra Usaha Contoh', kategori: 'BUMN / Perusahaan', jenjang: ['S1'], pendanaan: 'Sebagian', buka: -9, tutup: 21, ipkMin: 3.0, semesterMin: null, semesterMaks: null, statusPenerima: ['aktif'], syaratLain: ['Memiliki ide atau usaha yang sedang dirintis'], sasaran: 'Mahasiswa aktif yang ingin merintis atau mengembangkan usaha.', benefit: ['Modal usaha awal', 'Pelatihan bisnis', 'Mentoring'], dokumen: ['CV', 'Proposal usaha', 'Transkrip nilai', 'Surat keterangan aktif kuliah'] },
];

export function getDummy() {
  return RAW.map(({ buka, tutup, ...r }) => ({
    ...r,
    tanggalBuka: addDaysISO(buka),
    tanggalTutup: addDaysISO(tutup),
    linkResmi: 'https://example.com/' + r.id,
    diperbaruiPada: addDaysISO(0),
    isDummy: true,
  }));
}

// Penjelasan sederhana tiap dokumen (ditampilkan di halaman detail dan checklist).
export const DOC_HINTS = {
  'CV': 'Ringkasan riwayat pendidikan, organisasi, dan prestasimu. Cukup 1–2 halaman.',
  'Transkrip nilai': 'Daftar nilai semua mata kuliah yang sudah kamu ambil. Minta ke bagian akademik kampus.',
  'Surat rekomendasi': 'Surat dari dosen atau tokoh yang mengenalmu, berisi penilaian atas kemampuan dan karaktermu.',
  'Surat keterangan aktif kuliah': 'Surat resmi dari kampus yang menyatakan kamu masih terdaftar sebagai mahasiswa.',
  'Motivation letter': 'Esai singkat tentang alasanmu melamar dan rencanamu setelah menerima beasiswa.',
  'Portofolio prestasi': 'Kumpulan sertifikat atau bukti prestasi, diurutkan dari yang terbaru.',
  'Pas foto': 'Foto terbaru berlatar polos, sesuai ukuran yang diminta penyelenggara.',
  'Kartu Keluarga': 'Dokumen kependudukan keluarga, dipakai untuk memastikan domisili dan jumlah tanggungan.',
  'Surat keterangan penghasilan orang tua': 'Surat dari kelurahan atau tempat kerja yang menerangkan penghasilan orang tua.',
  'Surat keterangan domisili': 'Surat dari kelurahan atau desa yang menyatakan tempat tinggalmu.',
  'Ijazah dan transkrip S1': 'Bukti kelulusan dan seluruh nilai S1. Minta legalisir jika diminta.',
  'Rencana studi': 'Uraian singkat topik, tujuan, dan rencana belajarmu selama S2.',
  'Surat penerimaan kampus tujuan': 'Surat dari kampus tujuan yang menyatakan kamu diterima atau sudah mendaftar.',
  'Sertifikat bahasa': 'Bukti kemampuan bahasa, misalnya hasil tes bahasa Inggris, sesuai syarat penyelenggara.',
  'Rapor': 'Rapor semester terakhir SMA/SMK atau sederajat.',
  'Surat keterangan lulus': 'Surat dari sekolah yang menyatakan kamu lulus atau akan lulus.',
  'Proposal riset': 'Rancangan singkat penelitian yang ingin kamu kerjakan.',
  'Proposal usaha': 'Rencana usaha: ide, target pasar, dan perkiraan biaya.',
  'Surat pernyataan bersedia magang': 'Surat bermeterai yang menyatakan kamu bersedia mengikuti program magang.',
};
