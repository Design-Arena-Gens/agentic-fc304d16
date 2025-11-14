const HeroHeader = () => (
  <header className="glass-panel relative overflow-hidden px-10 py-12 sm:px-14 sm:py-16">
    <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-tr from-brand-500/40 to-transparent blur-3xl" />
    <div className="relative z-10 flex flex-col gap-6">
      <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-500/50 bg-brand-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-brand-200">
        SAP CPI Accelerator
      </span>
      <h1 className="text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
        Your senior SAP CPI mentor guiding you to mid-level mastery in 90 days.
      </h1>
      <p className="max-w-3xl text-lg text-slate-300">
        Actionable coaching, production-grade scenarios, and pragmatic guardrails.
        Everything is tuned for a consultant with 2 years of experience ready to lead critical CPI deliveries.
      </p>
      <div className="flex flex-wrap gap-3 text-sm text-slate-300">
        <span className="rounded-full bg-slate-900/80 px-3 py-1">Weekly sprints</span>
        <span className="rounded-full bg-slate-900/80 px-3 py-1">Scenario drills</span>
        <span className="rounded-full bg-slate-900/80 px-3 py-1">Operations mastery</span>
        <span className="rounded-full bg-slate-900/80 px-3 py-1">Architecture coaching</span>
      </div>
    </div>
  </header>
);

export default HeroHeader;
