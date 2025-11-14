import type { AssessmentPrompt } from "../lib/mentor-data";

type AssessmentPanelProps = {
  prompts: AssessmentPrompt[];
};

const typeCopy: Record<AssessmentPrompt["type"], string> = {
  architecture: "Architecture Sprint",
  troubleshooting: "Troubleshooting Lab",
  "design-review": "Design Review"
};

const AssessmentPanel = ({ prompts }: AssessmentPanelProps) => (
  <section className="glass-panel px-8 py-10">
    <div className="flex flex-col gap-6">
      <header>
        <h2 className="text-2xl font-semibold text-white">Coach Assessments</h2>
        <p className="mt-2 text-sm text-slate-300">
          Anchor your growth with mentor-graded prompts. Use these every 2 weeks—record your answers and compare against the checklist.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {prompts.map((prompt) => (
          <article
            key={prompt.id}
            className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-inner shadow-slate-950/40"
          >
            <span className="text-xs uppercase tracking-widest text-brand-300">
              {typeCopy[prompt.type]}
            </span>
            <h3 className="mt-2 text-lg font-semibold text-brand-100">Prompt: {prompt.id.toUpperCase()}</h3>
            <p className="mt-2 text-sm text-slate-300">{prompt.brief}</p>
            <div className="mt-4 space-y-3 text-sm text-slate-300">
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-500">Checkpoints</p>
                <ul className="mt-2 space-y-1 text-slate-400">
                  {prompt.checkpoints.map((checkpoint) => (
                    <li key={checkpoint} className="flex gap-2">
                      <span className="text-brand-400">▹</span>
                      <span>{checkpoint}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-slate-500">Stretch Goals</p>
                <ul className="mt-2 space-y-1 text-slate-400">
                  {prompt.stretch.map((goal) => (
                    <li key={goal} className="flex gap-2">
                      <span className="text-brand-400">▹</span>
                      <span>{goal}</span>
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

export default AssessmentPanel;
