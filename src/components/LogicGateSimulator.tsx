'use client';

import { useMemo, useState } from "react";

const inputOptions = [
  { id: "A", label: "Entrée A" },
  { id: "B", label: "Entrée B" },
];

const gateDescriptors = [
  {
    id: "and",
    name: "Porte AND",
    description: "La sortie n'est activée que lorsque A et B sont à l'état haut.",
  },
  {
    id: "or",
    name: "Porte OR",
    description: "La sortie s'active dès qu'une des entrées est à l'état haut.",
  },
];

const stateToText = (state: boolean) => (state ? "1 (HIGH)" : "0 (LOW)");

export function LogicGateSimulator() {
  const [inputs, setInputs] = useState<Record<"A" | "B", boolean>>({
    A: false,
    B: false,
  });

  const toggleInput = (id: "A" | "B") => {
    setInputs((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const results = useMemo(() => {
    const a = inputs.A;
    const b = inputs.B;

    return {
      and: a && b,
      or: a || b,
    };
  }, [inputs]);

  return (
    <section className="rounded-3xl border border-white/10 bg-zinc-900/90 p-8 text-white shadow-2xl shadow-emerald-900/30 backdrop-blur">
      <header className="mb-6 flex flex-col gap-2">
        <h2 className="text-2xl font-semibold tracking-tight text-emerald-300">
          Simulation logique temps réel
        </h2>
        <p className="text-sm text-zinc-300">
          Activez les entrées A et B pour visualiser immédiatement le
          comportement des portes AND et OR, comme dans Proteus.
        </p>
      </header>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="space-y-6 rounded-2xl bg-zinc-950/50 p-6">
          <h3 className="text-lg font-medium text-emerald-200">
            Commandes d&apos;entrée
          </h3>
          <div className="flex items-center gap-4">
            {inputOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => toggleInput(option.id as "A" | "B")}
                className={`flex h-24 w-24 flex-col items-center justify-center rounded-2xl border text-center transition ${
                  inputs[option.id as "A" | "B"]
                    ? "border-emerald-400 bg-emerald-400/20 text-emerald-200 shadow-lg shadow-emerald-500/40"
                    : "border-zinc-700 bg-zinc-900/80 text-zinc-300 hover:border-emerald-300/60 hover:text-emerald-200"
                }`}
              >
                <span className="text-xs uppercase text-zinc-400">
                  {option.label}
                </span>
                <span className="text-3xl font-semibold">
                  {inputs[option.id as "A" | "B"] ? "1" : "0"}
                </span>
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4 text-sm">
            <p className="text-zinc-300">
              Astuce : dans Proteus, utilisez des interrupteurs SPST pour
              reproduire ces entrées et reliez-les à VCC (5&nbsp;V) via une
              résistance de tirage.
            </p>
          </div>
        </div>

        <div className="space-y-6 rounded-2xl bg-gradient-to-br from-emerald-400/20 via-emerald-500/10 to-transparent p-6">
          <h3 className="text-lg font-medium text-emerald-200">Sorties</h3>
          <div className="grid gap-4">
            {gateDescriptors.map((gate) => (
              <div
                key={gate.id}
                className="flex flex-col gap-3 rounded-xl border border-emerald-300/30 bg-zinc-950/40 p-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-emerald-200">
                      {gate.name}
                    </p>
                    <p className="text-xs text-zinc-400">{gate.description}</p>
                  </div>
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full border text-lg font-semibold transition ${
                      results[gate.id as "and" | "or"]
                        ? "border-emerald-400 bg-emerald-300/30 text-emerald-100 shadow-lg shadow-emerald-500/40"
                        : "border-zinc-700 bg-zinc-900 text-zinc-400"
                    }`}
                  >
                    {results[gate.id as "and" | "or"] ? "1" : "0"}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-zinc-400">
                  <Indicator
                    active={results[gate.id as "and" | "or"]}
                    label="LED"
                  />
                  <span className="text-zinc-500">|</span>
                  <span>
                    État logique :{" "}
                    <span className="font-medium text-emerald-200">
                      {stateToText(results[gate.id as "and" | "or"])}
                    </span>
                  </span>
                </div>
              </div>
            ))}
          </div>
          <TruthTable inputs={inputs} />
        </div>
      </div>
    </section>
  );
}

function Indicator({ active, label }: { active: boolean; label: string }) {
  return (
    <span className="flex items-center gap-2">
      <span
        className={`relative flex h-4 w-4 items-center justify-center rounded-full border border-white/30 transition ${
          active ? "bg-emerald-300 shadow-sm shadow-emerald-400/60" : "bg-zinc-800"
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full ${
            active ? "bg-emerald-800" : "bg-zinc-700"
          }`}
        />
      </span>
      <span className="text-xs uppercase tracking-wide text-zinc-400">
        {label}
      </span>
    </span>
  );
}

function TruthTable({
  inputs,
}: {
  inputs: Record<"A" | "B", boolean>;
}) {
  const rows = [
    { A: false, B: false },
    { A: false, B: true },
    { A: true, B: false },
    { A: true, B: true },
  ];

  const isActiveRow = (row: { A: boolean; B: boolean }) =>
    row.A === inputs.A && row.B === inputs.B;

  return (
    <div className="rounded-xl border border-emerald-300/20 bg-zinc-950/50 p-4">
      <h4 className="text-sm font-semibold uppercase tracking-wide text-emerald-300">
        Table de vérité
      </h4>
      <div className="mt-3 grid grid-cols-4 text-xs font-medium text-zinc-400">
        <span className="px-2 py-1">A</span>
        <span className="px-2 py-1">B</span>
        <span className="px-2 py-1">AND</span>
        <span className="px-2 py-1">OR</span>
      </div>
      <div className="divide-y divide-emerald-300/10 border-t border-emerald-300/10 text-sm">
        {rows.map((row) => {
          const andValue = row.A && row.B;
          const orValue = row.A || row.B;
          const active = isActiveRow(row);
          return (
            <div
              key={`${row.A}-${row.B}`}
              className={`grid grid-cols-4 rounded-lg px-2 text-center transition ${
                active ? "bg-emerald-400/10 text-emerald-100" : "text-zinc-200"
              }`}
            >
              <span className="py-2">{row.A ? "1" : "0"}</span>
              <span className="py-2">{row.B ? "1" : "0"}</span>
              <span className="py-2">{andValue ? "1" : "0"}</span>
              <span className="py-2">{orValue ? "1" : "0"}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
