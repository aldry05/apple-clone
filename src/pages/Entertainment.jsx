import PagePlaceholder from "../components/PagePlaceholder";

const topics = [
  { title: "Video", description: "Ringkasan kategori hiburan video Apple." },
  { title: "Musik", description: "Ringkasan kategori hiburan musik Apple." },
  {
    title: "Game dan layanan",
    description: "Temukan kategori hiburan digital lainnya.",
  },
];

export default function EntertainmentPage() {
  return (
    <PagePlaceholder
      eyebrow="Entertainment"
      title="Hiburan untuk setiap hari"
      description="Temukan kategori hiburan dan layanan Apple. Detail layanan dapat ditambahkan kemudian."
      items={topics}
    />
  );
}
