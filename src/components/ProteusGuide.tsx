const steps = [
  {
    title: "Préparer le schéma",
    points: [
      "Ouvrez Proteus 8 et créez un nouveau projet en mode Schematic Capture.",
      "Dans la bibliothèque, ajoutez deux interrupteurs SPST, deux résistances de 10 kΩ, une alimentation VCC (5 V) et une masse.",
      "Placez deux LED (rouge pour AND, verte pour OR) pour matérialiser les sorties.",
    ],
  },
  {
    title: "Assembler les portes logiques",
    points: [
      "Ajoutez les composants `74HC08` (quadruple AND) et `74HC32` (quadruple OR) depuis la bibliothèque TTL.",
      "Connectez les broches d'alimentation VCC et GND de chaque circuit intégré.",
      "Reliez les entrées A et B des deux circuits intégrés aux interrupteurs via les résistances de tirage.",
    ],
  },
  {
    title: "Valider la simulation",
    points: [
      "Reliez la sortie de la porte AND sélectionnée à la LED rouge via une résistance de 330 Ω.",
      "Reliez la sortie de la porte OR à la LED verte de la même manière.",
      "Lancez la simulation et activez les interrupteurs pour vérifier les états logiques (0 ou 1).",
    ],
  },
];

const checkList = [
  "Raccorder toutes les masses au même point de référence.",
  "Configurer la source d'alimentation à 5 V dans l'onglet Voltage.",
  "Utiliser des labels d'alimentation (`+5V`, `GND`) pour garder un schéma lisible.",
  "Ajouter un oscillogramme `Logic Analyzer` si vous voulez visualiser les chronogrammes.",
];

export function ProteusGuide() {
  return (
    <section className="space-y-10 rounded-3xl border border-white/10 bg-white/95 p-10 shadow-2xl shadow-emerald-900/20 backdrop-blur md:p-14">
      <header className="space-y-3">
        <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">
          Réalisation dans Proteus 8
        </h2>
        <p className="text-base text-zinc-600">
          Suivez ces étapes pour câbler et simuler les portes AND et OR avec des
          circuits intégrés TTL `74HC08` et `74HC32`. Chaque étape est compatible
          avec la version 8 de Proteus.
        </p>
      </header>

      <ol className="space-y-6">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-6"
          >
            <div className="flex items-baseline gap-4">
              <span className="text-4xl font-bold text-emerald-500">
                {(index + 1).toString().padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl font-semibold text-zinc-900">
                  {step.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-zinc-600">
                  {step.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
        <h3 className="text-lg font-semibold text-emerald-900">Contrôles</h3>
        <ul className="mt-3 space-y-2 text-sm text-emerald-900">
          {checkList.map((item) => (
            <li key={item} className="flex gap-2">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
