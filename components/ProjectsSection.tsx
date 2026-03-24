type Project = {
  name: string;
  description: string;
  scope: string[];
  result: string;
  href: string | null;
};

const PROJECTS: Project[] = [
  {
    name: "Sklep internetowy EcoStore",
    description:
      "Przebudowa sklepu e-commerce dla marki eko-kosmetyków. Migracja z WordPressa na Next.js z pełnym SSR i integracją z Stripe.",
    scope: ["Sklep online", "Optymalizacja wydajności", "SEO techniczne"],
    result: "Wzrost konwersji o 34%, czas ładowania skrócony z 6s do 1.2s",
    href: null,
  },
  {
    name: "Portal agencji nieruchomości",
    description:
      "Nowoczesny portal z wyszukiwarką ofert, mapą nieruchomości i panelem zarządzania ogłoszeniami dla agentów.",
    scope: ["Aplikacja webowa", "CMS", "Integracja z API map"],
    result: "Automatyzacja publikacji ofert, oszczędność 15h/tygodniowo",
    href: null,
  },
  {
    name: "Landing page dla SaaS",
    description:
      "Strona sprzedażowa dla narzędzia do zarządzania projektami. Zaprojektowana pod konwersję z A/B testami i integracją Intercom.",
    scope: ["Landing page", "SEO on-page", "Analityka"],
    result: "Wzrost zapisów na trial o 58% w ciągu pierwszego miesiąca",
    href: null,
  },
];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 transition-shadow hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mb-4 flex flex-wrap gap-2">
        {project.scope.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>

      <h3 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
        {project.name}
      </h3>

      <p className="mb-5 flex-1 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
        {project.description}
      </p>

      <div className="mb-5 rounded-xl bg-zinc-50 px-4 py-3 dark:bg-zinc-800">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
          Efekt
        </p>
        <p className="mt-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
          {project.result}
        </p>
      </div>

      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 underline-offset-4 hover:underline dark:text-zinc-50"
        >
          Zobacz projekt
          <span aria-hidden="true">→</span>
        </a>
      ) : (
        <span className="text-sm text-zinc-400 dark:text-zinc-600">
          Link niedostępny
        </span>
      )}
    </article>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
            Portfolio
          </p>
          <h2
            id="projects-heading"
            className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50"
          >
            Wybrane projekty
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-500 dark:text-zinc-400">
            Projekty, które realnie przełożyły się na wyniki biznesowe klientów.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
