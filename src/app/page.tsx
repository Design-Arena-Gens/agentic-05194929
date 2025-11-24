import Link from "next/link";
import { LogicGateSimulator } from "@/components/LogicGateSimulator";
import { ProteusGuide } from "@/components/ProteusGuide";
import { Resources } from "@/components/Resources";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-100">
      <div className="relative isolate overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-x-0 top-0 -z-10 flex justify-center blur-3xl">
          <div className="h-[420px] w-[820px] bg-emerald-500/20" />
        </div>
        <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 sm:px-10 lg:px-12">
          <section className="flex flex-col gap-10 rounded-3xl border border-white/10 bg-zinc-950/70 p-10 shadow-2xl shadow-emerald-900/40 backdrop-blur-lg md:p-16 lg:flex-row lg:items-center">
            <div className="flex-1 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-200">
                Projet Proteus 8
              </span>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Circuit AND et OR&nbsp;: conception et simulation dans Proteus 8
              </h1>
              <p className="max-w-2xl text-base text-zinc-300">
                Accédez à une maquette interactive des portes logiques AND et
                OR, puis suivez un guide détaillé pour câbler les composants
                `74HC08` et `74HC32` dans Proteus. Idéal pour valider rapidement
                vos TP de logique combinatoire.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#simulation"
                  className="inline-flex items-center justify-center rounded-full bg-emerald-400/90 px-6 py-3 text-sm font-semibold text-zinc-900 transition hover:bg-emerald-300"
                >
                  Lancer la simulation
                </Link>
                <Link
                  href="#guide"
                  className="inline-flex items-center justify-center rounded-full border border-emerald-400/40 px-6 py-3 text-sm font-semibold text-emerald-200 transition hover:border-emerald-300 hover:text-emerald-50"
                >
                  Guide Proteus 8
                </Link>
              </div>
            </div>
            <div className="flex-1 rounded-3xl border border-emerald-400/40 bg-gradient-to-br from-emerald-400/10 via-transparent to-emerald-500/10 p-6">
              <div className="rounded-2xl border border-white/10 bg-zinc-900/70 p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                  Focus de la séance
                </p>
                <ul className="mt-4 space-y-3 text-sm text-zinc-300">
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                    <span>Analyse fonctionnelle des portes AND et OR.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                    <span>
                      Câblage étape par étape dans Proteus Design Suite 8.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400" />
                    <span>Validation visuelle par LED et analyseur logique.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <div id="simulation">
            <LogicGateSimulator />
          </div>

          <div id="guide">
            <ProteusGuide />
          </div>

          <Resources />
        </main>
      </div>
    </div>
  );
}
