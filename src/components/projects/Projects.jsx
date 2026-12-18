import React from "react";
import { project } from "../../data/profile";

const banks = ["Equity Bank", "Co-operative Bank"];

const Projects = () => {
  const modules = project.modules.slice(0, -1);
  const integrations = project.modules[project.modules.length - 1];

  return (
    <section id="project" className="section">
      <h2 className="section-title">Project</h2>

      <article className="bg-ink p-6 text-bg sm:p-8">
        <p className="text-sm font-semibold opacity-75">Major project · university</p>
        <h3 className="display mt-2 text-[clamp(30px,4vw,44px)]">{project.name}</h3>
        <p className="mt-4 text-[17px]">{project.summary}</p>
        <p className="mt-3 opacity-75">{project.detail}</p>

        <div className="mt-8 grid gap-2" aria-label="System overview">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {modules.map((m) => (
              <div key={m} className="border border-current p-3 text-sm font-semibold">
                {m}
              </div>
            ))}
          </div>
          <div className="bg-red px-4 py-3 text-white">
            <p className="display text-xl">Core ledger</p>
          </div>
          <p className="py-1 text-center text-[13px] font-semibold opacity-75" aria-hidden="true">
            ↓ {integrations.toLowerCase()} ↓
          </p>
          <div className="grid grid-cols-2 gap-2">
            {banks.map((b) => (
              <div key={b} className="bg-bg p-3 text-sm font-bold text-ink">
                {b}
              </div>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
};

export default Projects;
