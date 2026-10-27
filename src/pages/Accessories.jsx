import PagePlaceholder from "../components/PagePlaceholder";

const categories = [
  {
    title: "iPhone",
    description: "Casing, pengisi daya, dan aksesori untuk iPhone.",
  },
  {
    title: "Mac dan iPad",
    description: "Aksesori untuk melengkapi perangkat kerja dan kreativitas.",
  },
  {
    title: "Audio dan Watch",
    description: "Aksesori untuk perangkat audio dan Apple Watch.",
  },
];

export default function AccessoriesPage() {
  return (
    <PagePlaceholder
      eyebrow="Accessories"
      title="Aksesori"
      description="Jelajahi aksesori berdasarkan kategori perangkat."
      items={categories}
    />
  );
}
