import type { SkillFocus } from "../lib/mentor-data";

type SkillFocusGridProps = {
  focuses: SkillFocus[];
};

const SkillFocusGrid = ({ focuses }: SkillFocusGridProps) => (
  <section className="glass-panel px-8 py-10">
    <div className="flex flex-col gap-6">
      <header className="flex flex-col gap-1">
        <h2 className="text-2xl font-semibold text-white">Core Skill Pillars</h2>
        <p className="text-sm text-slate-300">
          Evidence-based rubric describing how senior CPI practitioners operate. Use these signals to guide deliberate practice.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {focuses.map((focus) => (
          <article
            key={focus.name}
            className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-inner shadow-slate-950/40"
          >
            <h3 className="text-lg font-semibold text-brand-200">{focus.name}</h3>
            <p className="mt-2 text-sm text-slate-300">{focus.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-400">
              {focus.indicators.map((indicator) => (
                <li key={indicator} className="flex gap-2">
                  <span className="text-brand-400">▹</span>
                  <span>{indicator}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default SkillFocusGrid;
