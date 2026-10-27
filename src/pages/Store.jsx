import PagePlaceholder from "../components/PagePlaceholder";

const categories = [
  { title: "Mac", description: "Jelajahi pilihan komputer Mac." },
  {
    title: "iPhone",
    description: "Lihat lini iPhone yang tersedia di project ini.",
  },
  {
    title: "iPad",
    description: "Temukan perangkat dan inspirasi penggunaan iPad.",
  },
  {
    title: "Watch dan AirPods",
    description: "Lihat perangkat personal untuk aktivitas harian.",
  },
  { title: "TV & Home", description: "Jelajahi perangkat hiburan dan rumah." },
  { title: "Aksesori", description: "Temukan aksesori untuk perangkat Apple." },
];

export default function StorePage() {
  return (
    <PagePlaceholder
      eyebrow="Store"
      title="Jelajahi produk Apple"
      description="Halaman katalog sementara untuk membantu menjelajahi kategori produk. Informasi ketersediaan dan pembelian belum terhubung ke layanan toko."
      items={categories}
    />
  );
}
