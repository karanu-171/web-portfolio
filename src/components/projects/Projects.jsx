import React from "react";
import { project } from "../../data/profile";

const banks = ["Equity Bank", "Co-operative Bank"];

const Projects = () => {
  return (
    <section id="project" className="band bg-ink text-bg">
      <div className="wrap">
        <div className="section-head border-bg">
          <h2 className="section-title">Major project</h2>
          <p className="self-end text-[17px] opacity-80 md:text-lg">
            Built at university and carried into production-style integrations with Kenyan banks.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h3 className="display text-[clamp(36px,5vw,60px)]">{project.name}</h3>
            <p className="mt-5 text-[17px] md:text-lg">{project.summary}</p>
            <p className="mt-4 opacity-80">{project.detail}</p>
          </div>

          <div aria-label="System overview" className="grid gap-3">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {project.modules.slice(0, 4).map((m) => (
                <div key={m} className="border-2 border-bg p-4 font-semibold">
                  {m}
                </div>
              ))}
            </div>
            <div className="bg-red p-5 text-white">
              <p className="text-sm font-semibold opacity-90">Core ledger</p>
              <p className="display text-[28px]">Core banking system</p>
            </div>
            <p className="text-center text-sm font-semibold opacity-80" aria-hidden="true">
              ↓ {project.modules[4].toLowerCase()} ↓
            </p>
            <div className="grid grid-cols-2 gap-3">
              {banks.map((b) => (
                <div key={b} className="bg-bg p-4 font-bold text-ink">
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
