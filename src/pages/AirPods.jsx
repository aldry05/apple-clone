import PagePlaceholder from "../components/PagePlaceholder";

const topics = [
  {
    title: "Pilihan AirPods",
    description: "Ringkasan keluarga produk audio AirPods.",
  },
  {
    title: "Audio personal",
    description: "Jelajahi pengalaman mendengarkan untuk aktivitas harian.",
  },
  {
    title: "Bandingkan model",
    description: "Temukan perbedaan kategori sebelum memilih perangkat.",
  },
];

export default function AirPodsPage() {
  return (
    <PagePlaceholder
      eyebrow="Audio"
      title="AirPods"
      description="Jelajahi perangkat audio personal dan fitur yang tersedia."
      items={topics}
    />
  );
}
