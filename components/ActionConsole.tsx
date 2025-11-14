const actionSets = [
  {
    title: "Daily Practice Loop",
    items: [
      "15-minute log review: classify incidents, capture learnings.",
      "30-minute skill block: mapping lab, adapter prototyping, or script refactoring.",
      "10-minute documentation uplift: refresh confluence runbooks with decision logs."
    ]
  },
  {
    title: "Weekly Mentor Rituals",
    items: [
      "Host a 30-minute CPI standup reviewing flow health and backlog priorities.",
      "Pair with a teammate on complex Groovy or XSLT mapping; narrate trade-offs.",
      "Archive a reusable asset to shared repository and announce in guild channel."
    ]
  },
  {
    title: "Monthly Storytelling",
    items: [
      "Deliver a 'State of Integrations' briefing with key metrics and wins.",
      "Spotlight one scenario drill—share before/after architecture.",
      "Curate 3 emerging SAP roadmap updates and impact on CPI strategy."
    ]
  }
];

const ActionConsole = () => (
  <section className="glass-panel px-8 py-10">
    <div className="flex flex-col gap-6">
      <header>
        <h2 className="text-2xl font-semibold text-white">Execution Console</h2>
        <p className="mt-2 text-sm text-slate-300">
          Operate like a senior consultant every day. These rituals keep you accountable and make progress visible to stakeholders.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {actionSets.map((set) => (
          <article
            key={set.title}
            className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-inner shadow-slate-950/40"
          >
            <h3 className="text-lg font-semibold text-brand-100">{set.title}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {set.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="text-brand-400">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default ActionConsole;
