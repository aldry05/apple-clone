export default function PagePlaceholder({
  eyebrow,
  title,
  description,
  items,
}) {
  return (
    <main className="min-h-screen bg-white px-6 py-20 sm:px-10 lg:px-20">
      <header className="mx-auto max-w-5xl py-16 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          {eyebrow}
        </p>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          {description}
        </p>
      </header>
      <section
        aria-label={`${title} categories`}
        className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((item) => (
          <article
            key={item.title}
            className="flex min-h-64 flex-col justify-end rounded-3xl bg-gray-100 p-8"
          >
            <h2 className="text-2xl font-semibold">{item.title}</h2>
            <p className="mt-3 text-gray-600">{item.description}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
