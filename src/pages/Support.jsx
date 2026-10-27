import PagePlaceholder from "../components/PagePlaceholder";

const topics = [
  { title: "Bantuan produk", description: "Pilih kategori produk untuk menemukan topik bantuan." },
  { title: "Perbaikan dan servis", description: "Informasi umum tentang pilihan servis perangkat." },
  { title: "Akun dan layanan", description: "Kategori bantuan untuk akun dan layanan Apple." },
];

export default function SupportPage() {
  return <PagePlaceholder eyebrow="Support" title="Dukungan" description="Pusat informasi bantuan sementara. Tautan servis dan kontak belum terhubung." items={topics} />;
}
