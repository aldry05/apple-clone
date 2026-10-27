import PagePlaceholder from "../components/PagePlaceholder";

const topics = [
  { title: "Koleksi Apple Watch", description: "Ringkasan kategori jam tangan untuk kebutuhan sehari-hari." },
  { title: "Kesehatan dan kebugaran", description: "Jelajahi fitur kesehatan dan aktivitas yang tersedia pada perangkat." },
  { title: "Personalisasi", description: "Pilihan tampilan dan aksesori untuk melengkapi Apple Watch." },
];

export default function WatchPage() {
  return <PagePlaceholder eyebrow="Watch" title="Apple Watch" description="Kenali kategori, fitur, dan pilihan personalisasi Apple Watch." items={topics} />;
}
