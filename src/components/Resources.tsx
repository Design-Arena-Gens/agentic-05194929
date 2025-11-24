const resources = [
  {
    title: "Datasheet 74HC08",
    url: "https://assets.nexperia.com/documents/data-sheet/74HC_HCT08.pdf",
    description: "Caractéristiques électriques et brochage de la quadruple porte AND.",
  },
  {
    title: "Datasheet 74HC32",
    url: "https://assets.nexperia.com/documents/data-sheet/74HC_HCT32.pdf",
    description: "Informations complètes sur la quadruple porte OR.",
  },
  {
    title: "Logiciel Proteus 8",
    url: "https://www.labcenter.com/",
    description: "Téléchargement et documentation officielle de Proteus Design Suite.",
  },
  {
    title: "Générateur de chronogrammes logiques",
    url: "https://wokwi.com/dashboard/projects/new/logic",
    description: "Alternative en ligne pour évaluer rapidement les transitions logiques.",
  },
];

export function Resources() {
  return (
    <section className="rounded-3xl border border-white/15 bg-zinc-900/80 p-8 text-white shadow-inner shadow-emerald-500/10">
      <h2 className="text-2xl font-semibold text-emerald-300">
        Aller plus loin
      </h2>
      <p className="mt-2 text-sm text-zinc-300">
        Complétez la réalisation dans Proteus avec ces ressources techniques et
        didactiques.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {resources.map((resource) => (
          <li
            key={resource.title}
            className="rounded-2xl border border-emerald-300/20 bg-zinc-950/40 p-4 transition hover:border-emerald-300/40 hover:bg-emerald-500/10"
          >
            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="space-y-2"
            >
              <h3 className="text-lg font-medium text-emerald-200">
                {resource.title}
              </h3>
              <p className="text-xs text-zinc-300">{resource.description}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
