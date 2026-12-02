import Icon from '../components/Icon';
import { Message, PageHead } from '../components/ui';

const Card = ({ icon, title, children }) => (
  <div className="card grid content-start gap-2 p-[22px]">
    <span className="grid h-[46px] w-[46px] place-items-center rounded-[14px] bg-indigo-light text-indigo"><Icon name={icon} /></span>
    <h3 className="text-lg font-bold">{title}</h3>
    <p className="text-[15px] text-ink-soft">{children}</p>
  </div>
);

export default function About() {
  return (
    <div className="wrap py-6 pb-12 md:py-10 md:pb-[72px]">
      <div className="max-w-[720px]">
        <PageHead kicker="Tentang" title="Membantu kamu siap, bukan menyeleksi">
          BeasiswaKu membantu calon mahasiswa dan mahasiswa di Indonesia menemukan beasiswa dalam negeri, memahami kesesuaian persyaratan, dan mempersiapkan dokumen pendaftaran dalam satu alur.
        </PageHead>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        <Card icon="find" title="Find">Pencarian kata kunci dan filter jenjang, kategori, pendanaan, serta status pendaftaran.</Card>
        <Card icon="bulb" title="Understand">Persyaratan dijelaskan dengan bahasa sederhana, dan pemeriksaan kesesuaian menyebut alasannya.</Card>
        <Card icon="list" title="Prepare">Checklist dokumen dengan progres per beasiswa, tanpa perlu akun.</Card>
      </div>
      <h2 className="mb-5 mt-12 text-[28px] font-extrabold">Privasi dan batasan</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <Card icon="lock" title="Tanpa data sensitif">Pengunjung tidak diminta NIK, alamat, atau nomor rekening. Hanya admin yang login.</Card>
        <Card icon="device" title="Checklist di browser">Progres disimpan di browser ini. Jika data browser dihapus atau kamu berganti perangkat, progres tidak ikut.</Card>
        <Card icon="check-circle" title="Aturan sederhana, bukan AI">Pemeriksaan kesesuaian membandingkan isian formulir dengan syarat yang tercatat.</Card>
      </div>
      <div className="mt-8 max-w-[820px]">
        <Message kind="info">Ini proyek pribadi dan bukan situs resmi penyelenggara beasiswa. Hasil pemeriksaan bukan jaminan diterima. Cek persyaratan dan periode pendaftaran di pengumuman resmi.</Message>
      </div>
    </div>
  );
}
