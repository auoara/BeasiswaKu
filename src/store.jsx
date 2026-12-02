// State global: data beasiswa, favorit, progres checklist, daftar bandingkan, dan login admin.
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { fetchAll, saveOne, removeOne } from './lib/scholarships';
import { supabase, hasSupabase } from './lib/supabase';

/* ---------- helper localStorage ---------- */
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* abaikan (mis. mode privat) */
    }
  }, [key, value]);
  return [value, setValue];
}

/* ---------- data beasiswa ---------- */
const DataCtx = createContext(null);

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setItems(await fetchAll());
    } catch (e) {
      setError(e.message || 'Gagal memuat data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const save = useCallback(async (item) => setItems(await saveOne(item, items)), [items]);
  const remove = useCallback(async (id) => setItems(await removeOne(id, items)), [items]);

  const value = useMemo(() => ({ items, loading, error, reload: load, save, remove }), [items, loading, error, load, save, remove]);
  return <DataCtx.Provider value={value}>{children}</DataCtx.Provider>;
}

export const useData = () => useContext(DataCtx);

/* ---------- favorit, checklist, bandingkan (tersimpan di browser) ---------- */
const StoreCtx = createContext(null);

export function StoreProvider({ children }) {
  const [saved, setSaved] = useLocalStorage('beasiswaku.saved.v1', []);
  const [prep, setPrep] = useLocalStorage('beasiswaku.prep.v1', {}); // { [id]: boolean[] }
  const [compare, setCompare] = useLocalStorage('beasiswaku.compare.v1', []);

  const value = useMemo(
    () => ({
      saved,
      prep,
      compare,
      toggleSaved: (id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id])),
      startPrep: (s) => setPrep((p) => (p[s.id] ? p : { ...p, [s.id]: s.dokumen.map(() => false) })),
      toggleDoc: (id, i) =>
        setPrep((p) => {
          const arr = [...(p[id] || [])];
          arr[i] = !arr[i];
          return { ...p, [id]: arr };
        }),
      removePrep: (id) =>
        setPrep((p) => {
          const { [id]: _drop, ...rest } = p;
          return rest;
        }),
      toggleCompare: (id) => setCompare((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length < 3 ? [...c, id] : c)),
      clearCompare: () => setCompare([]),
    }),
    [saved, prep, compare, setSaved, setPrep, setCompare],
  );
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export const useStore = () => useContext(StoreCtx);

/* ---------- login admin ---------- */
// Mode Supabase: memakai Supabase Auth (RLS di database yang menentukan siapa admin).
// Mode demo: admin@beasiswaku.test / admin123 (hanya untuk mencoba tampilan, TIDAK aman).
const AuthCtx = createContext(null);
const DEMO_KEY = 'beasiswaku.admin.demo';

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(() => (hasSupabase ? false : sessionStorage.getItem(DEMO_KEY) === '1'));
  const [ready, setReady] = useState(!hasSupabase);

  useEffect(() => {
    if (!hasSupabase) return undefined;
    supabase.auth.getSession().then(({ data }) => {
      setAdmin(!!data.session);
      setReady(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => setAdmin(!!session));
    return () => sub.subscription.unsubscribe();
  }, []);

  const login = useCallback(async (email, password) => {
    if (hasSupabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw new Error('Email atau kata sandi salah.');
      return;
    }
    if (email.trim().toLowerCase() === 'admin@beasiswaku.test' && password === 'admin123') {
      sessionStorage.setItem(DEMO_KEY, '1');
      setAdmin(true);
      return;
    }
    throw new Error('Email atau kata sandi salah.');
  }, []);

  const logout = useCallback(async () => {
    if (hasSupabase) await supabase.auth.signOut();
    sessionStorage.removeItem(DEMO_KEY);
    setAdmin(false);
  }, []);

  const value = useMemo(() => ({ admin, ready, login, logout, demo: !hasSupabase }), [admin, ready, login, logout]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export const useAuth = () => useContext(AuthCtx);
