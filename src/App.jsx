import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Detail from './pages/Detail';
import Eligibility from './pages/Eligibility';
import Preparation from './pages/Preparation';
import Deadline from './pages/Deadline';
import Compare from './pages/Compare';
import Saved from './pages/Saved';
import About from './pages/About';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminForm from './pages/admin/AdminForm';
import { useAuth } from './store';

function RequireAdmin({ children }) {
  const { admin, ready } = useAuth();
  if (!ready) return null;
  return admin ? children : <Navigate to="/admin/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="jelajahi" element={<Explore />} />
        <Route path="beasiswa/:id" element={<Detail />} />
        <Route path="cek-kesesuaian" element={<Eligibility />} />
        <Route path="persiapanku" element={<Preparation />} />
        <Route path="deadline" element={<Deadline />} />
        <Route path="bandingkan" element={<Compare />} />
        <Route path="tersimpan" element={<Saved />} />
        <Route path="tentang" element={<About />} />
      </Route>

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<RequireAdmin><AdminDashboard /></RequireAdmin>} />
      <Route path="/admin/baru" element={<RequireAdmin><AdminForm /></RequireAdmin>} />
      <Route path="/admin/:id/edit" element={<RequireAdmin><AdminForm /></RequireAdmin>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
