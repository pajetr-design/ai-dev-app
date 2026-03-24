const HERO_DATA = {
  greeting: "Cześć, jestem",
  name: "Piotr",
  role: "Frontend Developer",
  description:
    "Buduję szybkie, dostępne i piękne aplikacje webowe. Specjalizuję się w React, Next.js i TypeScript.",
  cta: {
    primary: { label: "Zobacz projekty", href: "#projects" },
    secondary: { label: "Kontakt", href: "#contact" },
  },
};

export default function HeroSection() {
  const { greeting, name, role, description, cta } = HERO_DATA;

  return (
    <section
      aria-label="Sekcja powitalna"
      className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center"
    >
      <p className="mb-3 text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        {greeting}
      </p>

      <h1 className="mb-4 text-5xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl lg:text-7xl">
        {name}
      </h1>

      <h2 className="mb-6 text-2xl font-medium text-zinc-600 dark:text-zinc-300 sm:text-3xl">
        {role}
      </h2>

      <p className="mb-10 max-w-xl text-lg leading-relaxed text-zinc-500 dark:text-zinc-400">
        {description}
      </p>

      <div className="flex flex-col gap-4 sm:flex-row">
        <a
          href={cta.primary.href}
          className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-900 px-8 text-sm font-semibold text-white transition-colors hover:bg-zinc-700 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {cta.primary.label}
        </a>
        <a
          href={cta.secondary.href}
          className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-300 px-8 text-sm font-semibold text-zinc-900 transition-colors hover:border-zinc-900 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-50 dark:hover:border-zinc-400 dark:hover:bg-zinc-900"
        >
          {cta.secondary.label}
        </a>
      </div>
    </section>
  );
}
