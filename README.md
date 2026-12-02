# BeasiswaKu

Platform beasiswa dalam negeri: **Find, Understand, Prepare**.
React + Vite, Tailwind CSS, Supabase (PostgreSQL + Auth), deploy ke Vercel.

## Jalankan (mode demo, tanpa Supabase)
```bash
npm install
npm run dev
```
Buka http://localhost:5173. Tanpa `.env`, aplikasi memakai data dummy + localStorage.
Admin demo: `admin@beasiswaku.test` / `admin123` (hanya untuk mencoba, tidak aman). Link ada di footer ("Masuk admin") atau `/admin`.

## Pakai Supabase
1. Buat project di https://supabase.com.
2. Buka **SQL Editor**, jalankan `supabase/schema.sql`. Ganti `[EMAIL_ADMIN]` dengan email adminmu sebelum dijalankan.
3. Buka **Authentication > Users**, buat user dengan email admin tadi.
4. Salin `.env.example` menjadi `.env`, isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` (Project Settings > API). Jangan pernah memakai `service_role` di frontend.
5. Jalankan ulang `npm run dev`.
6. Hapus data dummy kalau sudah punya data asli: `delete from scholarships where is_dummy = true;`

## Deploy ke Vercel
1. Push ke GitHub.
2. Import repo di https://vercel.com (preset Vite).
3. Isi Environment Variables yang sama dengan `.env`.
4. Karena memakai react-router, tambahkan `vercel.json` (sudah disertakan) agar refresh halaman tidak 404.

## Catatan
- Eligibility Checker memakai aturan if-else, bukan AI.
- Favorit, checklist, dan daftar bandingkan tersimpan di localStorage.
- Supabase free tier bisa di-pause jika lama tidak dipakai.
