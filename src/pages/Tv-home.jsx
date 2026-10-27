import PagePlaceholder from "../components/PagePlaceholder";

const topics = [
  { title: "Apple TV 4K", description: "Kategori perangkat untuk menonton hiburan di layar besar." },
  { title: "HomePod", description: "Kategori speaker untuk pengalaman audio di rumah." },
  { title: "Rumah terhubung", description: "Gambaran perangkat dan aksesori rumah dalam ekosistem Apple." },
];

export default function TvHomePage() {
  return <PagePlaceholder eyebrow="TV & Home" title="Hiburan dan rumah" description="Jelajahi perangkat hiburan dan kategori rumah pintar." items={topics} />;
}
