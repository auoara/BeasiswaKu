-- BeasiswaKu: tabel + keamanan + 10 data DUMMY
-- Cara pakai: Supabase > SQL Editor > New query > tempel semua > Run.
-- Semua data di bawah FIKTIF. Hapus sebelum deploy (lihat bagian paling bawah).

-- 1) Tabel -------------------------------------------------------------
create table if not exists scholarships (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  penyelenggara text not null,
  kategori text not null,            -- Pemerintah, Pemda, Kampus, BUMN / Perusahaan, Yayasan
  jenjang text[] not null,           -- {'S1'} atau {'D3','S1'}
  pendanaan text not null,           -- Penuh / Sebagian
  tanggal_buka date not null,
  tanggal_tutup date not null,
  ipk_min numeric(3,2),              -- null = tidak ada syarat IPK
  semester_min int,
  semester_maks int,
  status_penerima text[] not null,   -- {'aktif','calon'}
  syarat_lain text[] not null default '{}',  -- dicek manual -> "Perlu diperiksa"
  sasaran text,
  benefit text[] not null default '{}',
  dokumen text[] not null,           -- jadi checklist
  link_resmi text not null,
  diperbarui_pada date not null default current_date,
  is_dummy boolean not null default false  -- penanda data contoh
);

-- 2) Keamanan (RLS) ----------------------------------------------------
-- Semua orang boleh membaca. Hanya akun admin yang boleh mengubah.
-- GANTI [EMAIL_ADMIN] dengan email akun admin kamu di Supabase Auth.
alter table scholarships enable row level security;

create policy "baca publik" on scholarships
  for select using (true);

create policy "admin kelola" on scholarships
  for all to authenticated
  using ((auth.jwt() ->> 'email') = '[admin@beasiswaku.com]')
  with check ((auth.jwt() ->> 'email') = '[admin@beasiswaku.com]');

-- 3) Data dummy (tanggal dihitung dari hari ini) -----------------------
insert into scholarships
  (nama, penyelenggara, kategori, jenjang, pendanaan, tanggal_buka, tanggal_tutup,
   ipk_min, semester_min, semester_maks, status_penerima, syarat_lain, sasaran, benefit, dokumen, link_resmi, is_dummy)
values
('Beasiswa Karya Nusa','Yayasan Karya Nusa','Yayasan',array['S1'],'Penuh',
 current_date-20, current_date+9, 3.00, null, 4, array['aktif'], '{}',
 'Mahasiswa S1 aktif di semester awal yang berprestasi dan ingin kuliah tanpa beban biaya.',
 array['Biaya kuliah penuh setiap semester','Tunjangan buku','Pendampingan mentor'],
 array['CV','Transkrip nilai','Surat rekomendasi','Surat keterangan aktif kuliah','Motivation letter'],
 'https://example.com/karya-nusa', true),

('Beasiswa Prestasi Kampus Unggul','Universitas Contoh Nusantara','Kampus',array['S1'],'Penuh',
 current_date-30, current_date+25, 3.25, 3, 6, array['aktif'], array['Memiliki prestasi akademik atau non-akademik tingkat kampus'],
 'Mahasiswa aktif universitas penyelenggara dengan prestasi yang konsisten.',
 array['Pembebasan UKT','Dana penelitian kecil'],
 array['Transkrip nilai','Surat keterangan aktif kuliah','Portofolio prestasi','CV','Motivation letter','Pas foto'],
 'https://example.com/prestasi-kampus', true),

('Beasiswa Putra Daerah Lestari','Pemerintah Daerah Contoh','Pemda',array['S1'],'Sebagian',
 current_date-10, current_date+40, null, null, null, array['calon','aktif'],
 array['Berdomisili di daerah penyelenggara','Penghasilan orang tua di bawah batas yang ditentukan'],
 'Putra-putri daerah dari keluarga dengan keterbatasan ekonomi.',
 array['Bantuan biaya pendidikan per semester','Tunjangan hidup bulanan'],
 array['Kartu Keluarga','Surat keterangan domisili','Surat keterangan penghasilan orang tua','Motivation letter'],
 'https://example.com/putra-daerah', true),

('Beasiswa Bakti Energi Negeri','PT Energi Contoh','BUMN / Perusahaan',array['S1'],'Penuh',
 current_date-25, current_date+5, 3.30, 3, 6, array['aktif'], array['Bersedia mengikuti program magang di perusahaan'],
 'Mahasiswa teknik dan sains aktif yang siap berkontribusi di sektor energi.',
 array['Biaya kuliah penuh','Uang saku bulanan','Program magang'],
 array['CV','Transkrip nilai','Surat rekomendasi','Surat keterangan aktif kuliah','Motivation letter','Surat pernyataan bersedia magang'],
 'https://example.com/bakti-energi', true),

('Beasiswa Pascasarjana Insan Unggul','Kementerian Contoh','Pemerintah',array['S2'],'Penuh',
 current_date-5, current_date+60, 3.25, null, null, array['calon'], array['Berusia sesuai batas yang ditentukan'],
 'Lulusan S1 yang akan menempuh S2 di perguruan tinggi dalam negeri.',
 array['Biaya pendidikan penuh','Tunjangan hidup','Dana penelitian tesis'],
 array['Ijazah dan transkrip S1','CV','Rencana studi','Surat rekomendasi','Surat penerimaan kampus tujuan','Sertifikat bahasa'],
 'https://example.com/pascasarjana', true),

('Beasiswa Cahaya Peduli','Lembaga Sosial Cahaya','Yayasan',array['S1'],'Sebagian',
 current_date-15, current_date+18, 2.75, null, null, array['aktif'], array['Penghasilan orang tua di bawah batas yang ditentukan'],
 'Mahasiswa aktif dari keluarga dengan keterbatasan ekonomi.',
 array['Bantuan biaya kuliah','Bantuan buku'],
 array['Surat keterangan penghasilan orang tua','Kartu Keluarga','Transkrip nilai','Surat keterangan aktif kuliah'],
 'https://example.com/cahaya-peduli', true),

('Beasiswa Jalur Prestasi Gemilang','Universitas Contoh Gemilang','Kampus',array['S1'],'Penuh',
 current_date-60, current_date-6, null, null, null, array['calon'], array['Rata-rata nilai rapor sesuai ketentuan'],
 'Calon mahasiswa baru dengan prestasi akademik atau non-akademik.',
 array['Pembebasan biaya masuk','Pembebasan UKT'],
 array['Rapor','Surat keterangan lulus','Portofolio prestasi','Pas foto'],
 'https://example.com/jalur-prestasi', true),

('Beasiswa Vokasi Terampil','Politeknik Contoh','Pemerintah',array['D3'],'Penuh',
 current_date-3, current_date+33, null, null, 2, array['aktif'], '{}',
 'Mahasiswa vokasi di semester awal yang ingin mengasah keterampilan praktik.',
 array['Biaya pendidikan penuh','Peralatan praktik'],
 array['CV','Motivation letter','Surat keterangan aktif kuliah','Pas foto'],
 'https://example.com/vokasi-terampil', true),

('Beasiswa Riset Muda Nusantara','Lembaga Riset Contoh','Pemerintah',array['S2'],'Sebagian',
 current_date+12, current_date+50, 3.50, null, null, array['calon','aktif'], '{}',
 'Mahasiswa S2 dengan rencana penelitian yang jelas.',
 array['Dana riset','Pendampingan publikasi'],
 array['CV','Proposal riset','Surat rekomendasi','Transkrip nilai'],
 'https://example.com/riset-muda', true),

('Beasiswa Wirausaha Mahasiswa','PT Mitra Usaha Contoh','BUMN / Perusahaan',array['S1'],'Sebagian',
 current_date-9, current_date+21, 3.00, null, null, array['aktif'], array['Memiliki ide atau usaha yang sedang dirintis'],
 'Mahasiswa aktif yang ingin merintis atau mengembangkan usaha.',
 array['Modal usaha awal','Pelatihan bisnis','Mentoring'],
 array['CV','Proposal usaha','Transkrip nilai','Surat keterangan aktif kuliah'],
 'https://example.com/wirausaha', true);

-- 4) Menghapus semua data dummy sebelum deploy -------------------------
-- delete from scholarships where is_dummy = true;
