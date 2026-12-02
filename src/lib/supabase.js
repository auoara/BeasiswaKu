import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Mode demo: kalau .env kosong, aplikasi memakai data dummy lokal.
export const hasSupabase = Boolean(url && key);

// Hanya kunci "anon" yang boleh ada di frontend. Jangan pernah memakai service_role di sini.
export const supabase = hasSupabase ? createClient(url, key) : null;
