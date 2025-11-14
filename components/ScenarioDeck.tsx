"use client";

import { useMemo, useState } from "react";
import type { ScenarioDrill } from "../lib/mentor-data";

type ScenarioDeckProps = {
  drills: ScenarioDrill[];
};

const difficultyLabels: Record<ScenarioDrill["difficulty"], string> = {
  baseline: "Baseline",
  advanced: "Advanced",
  expert: "Expert"
};

const ScenarioDeck = ({ drills }: ScenarioDeckProps) => {
  const [difficulty, setDifficulty] = useState<ScenarioDrill["difficulty"] | "all">("all");
  const filtered = useMemo(
    () => (difficulty === "all" ? drills : drills.filter((drill) => drill.difficulty === difficulty)),
    [difficulty, drills]
  );

  return (
    <section className="glass-panel px-8 py-10">
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">Scenario Drills</h2>
            <p className="text-sm text-slate-300">
              Practice against curated CPI incidents, architecture rewrites, and modernization quests. Use these weekly to build decision velocity.
            </p>
          </div>
          <div className="flex gap-2">
            {(["all", "baseline", "advanced", "expert"] as const).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setDifficulty(value)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-widest transition ${difficulty === value ? "border-brand-400 bg-brand-400/20 text-brand-100" : "border-slate-700 bg-slate-900/70 text-slate-400 hover:border-slate-500"}`}
              >
                {value === "all" ? "All Levels" : difficultyLabels[value]}
              </button>
            ))}
          </div>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {filtered.map((drill) => (
            <article
              key={drill.id}
              className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-inner shadow-slate-950/40"
            >
              <header className="flex flex-col gap-1 border-b border-slate-800/80 pb-4">
                <span className="text-xs uppercase tracking-widest text-brand-300">
                  {difficultyLabels[drill.difficulty]}
                </span>
                <h3 className="text-lg font-semibold text-brand-100">{drill.title}</h3>
                <p className="text-sm text-slate-300">{drill.narrative}</p>
              </header>
              <div className="mt-4 space-y-4 text-sm text-slate-300">
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-500">Problem Brief</p>
                  <ul className="mt-2 space-y-1 text-slate-400">
                    {drill.problem.map((problem) => (
                      <li key={problem} className="flex gap-2">
                        <span className="text-brand-400">▹</span>
                        <span>{problem}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-500">Expected Outputs</p>
                  <ul className="mt-2 space-y-1 text-slate-400">
                    {drill.expectedOutputs.map((output) => (
                      <li key={output} className="flex gap-2">
                        <span className="text-brand-400">▹</span>
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-500">Coaching Tips</p>
                  <ul className="mt-2 space-y-1 text-slate-400">
                    {drill.coachingTips.map((tip) => (
                      <li key={tip} className="flex gap-2">
                        <span className="text-brand-400">▹</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScenarioDeck;
