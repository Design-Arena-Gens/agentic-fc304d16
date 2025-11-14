import type { DeltaModule } from "../lib/mentor-data";

type DeltaModuleMatrixProps = {
  modules: DeltaModule[];
};

const DeltaModuleMatrix = ({ modules }: DeltaModuleMatrixProps) => (
  <section className="glass-panel px-8 py-10">
    <div className="flex flex-col gap-6">
      <header>
        <h2 className="text-2xl font-semibold text-white">Delta Modules</h2>
        <p className="mt-2 text-sm text-slate-300">
          Use these deep dives to close critical senior-level skill gaps. Each module includes outcomes you can observe in production environments.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {modules.map((module) => (
          <article
            key={module.id}
            className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-inner shadow-slate-950/40"
          >
            <div>
              <span className="text-xs uppercase tracking-widest text-brand-300">{module.duration}</span>
              <h3 className="mt-1 text-lg font-semibold text-brand-100">{module.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{module.objective}</p>
            </div>
            <div className="mt-4 space-y-4 text-sm text-slate-300">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-500">Activities</p>
                <ul className="mt-2 space-y-1 text-slate-400">
                  {module.activities.map((activity) => (
                    <li key={activity} className="flex gap-2">
                      <span className="text-brand-400">▹</span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-500">Artifacts</p>
                <ul className="mt-2 space-y-1 text-slate-400">
                  {module.artifacts.map((artifact) => (
                    <li key={artifact} className="flex gap-2">
                      <span className="text-brand-400">▹</span>
                      <span>{artifact}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-500">Success Signals</p>
                <ul className="mt-2 space-y-1 text-slate-400">
                  {module.successSignals.map((signal) => (
                    <li key={signal} className="flex gap-2">
                      <span className="text-brand-400">▹</span>
                      <span>{signal}</span>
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

export default DeltaModuleMatrix;
