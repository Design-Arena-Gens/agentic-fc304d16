"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import type { WeeklySprint } from "../lib/mentor-data";

type WeeklySprintCarouselProps = {
  sprints: WeeklySprint[];
};

const WeeklySprintCarousel = ({ sprints }: WeeklySprintCarouselProps) => {
  const [selected, setSelected] = useState(0);
  const sprint = sprints[selected];

  return (
    <section className="glass-panel px-8 py-10">
      <div className="flex flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h2 className="text-2xl font-semibold text-white">90-Day Sprint Cadence</h2>
          <p className="text-sm text-slate-300">
            Each week pushes you beyond day-to-day delivery work. Rotate through landscape leadership, reusable architecture, and operational excellence.
          </p>
        </header>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {sprints.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setSelected(index)}
              className={`min-w-[180px] rounded-xl border px-4 py-3 text-left text-sm transition ${selected === index ? "border-brand-400 bg-brand-400/20 text-brand-100" : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700"}`}
            >
              <p className="font-semibold">{item.title}</p>
              <p className="mt-1 text-xs text-slate-400">{item.focus}</p>
            </button>
          ))}
        </div>

        <motion.article
          key={sprint.title}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-inner shadow-slate-950/40"
        >
          <div className="flex flex-col gap-4">
            <div>
              <h3 className="text-xl font-semibold text-brand-100">{sprint.title}</h3>
              <p className="text-sm text-slate-300">{sprint.scenario}</p>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/80 p-4">
                <dt className="text-xs uppercase tracking-widest text-slate-500">Deliverable</dt>
                <dd className="mt-2 text-sm text-slate-300">{sprint.deliverable}</dd>
              </div>
              <div className="rounded-xl border border-slate-800/80 bg-slate-900/80 p-4">
                <dt className="text-xs uppercase tracking-widest text-slate-500">Resources</dt>
                <dd className="mt-2 text-sm text-slate-300">
                  <ul className="space-y-1">
                    {sprint.resources.map((resource) => (
                      <li key={resource} className="flex gap-2">
                        <span className="text-brand-400">—</span>
                        <span>{resource}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            </dl>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-800/60 bg-slate-900/80 p-4">
                <p className="text-xs uppercase tracking-widest text-slate-500">Checkpoints</p>
                <ul className="mt-2 space-y-2 text-sm text-slate-300">
                  {sprint.checkpoints.map((checkpoint) => (
                    <li key={checkpoint} className="flex gap-2">
                      <span className="text-brand-400">▹</span>
                      <span>{checkpoint}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-slate-800/60 bg-slate-900/80 p-4">
                <p className="text-xs uppercase tracking-widest text-slate-500">Mentor Heuristics</p>
                <ul className="mt-2 space-y-2 text-sm text-slate-300">
                  {sprint.heuristics.map((heuristic) => (
                    <li key={heuristic} className="flex gap-2">
                      <span className="text-brand-400">▹</span>
                      <span>{heuristic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
};

export default WeeklySprintCarousel;
