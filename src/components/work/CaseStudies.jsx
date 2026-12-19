import React from "react";
import { caseStudies, domains, moreWork } from "../../data/profile";

const CaseStudy = ({ study, index }) => (
  <article className="card">
    <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12 lg:p-10">
      <div>
        <p className="eyebrow">
          <span className="text-accent">0{index + 1}</span>
          {study.kicker && ` · ${study.kicker}`}
        </p>
        <h3 className="mt-3 text-[clamp(24px,2.8vw,34px)] font-semibold leading-[1.1] tracking-[-0.02em]">{study.title}</h3>
        <p className="mt-4 text-[16px] text-muted">{study.summary}</p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {study.stack.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="eyebrow">What I did</p>
        <ul className="mt-4 space-y-3 text-[15px] leading-relaxed">
          {study.did.map((d) => (
            <li key={d} className="grid grid-cols-[16px_minmax(0,1fr)] gap-3">
              <span className="mt-[9px] h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </article>
);

const CaseStudies = () => (
  <section id="work" className="section">
    <div className="wrap">
      <p className="eyebrow">Selected work</p>
      <h2 className="h2 max-w-[18ch]">
        Systems people rely on to <span className="serif italic tracking-normal text-accent">prove who they are</span>
      </h2>

      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {domains.map((d) => (
          <li key={d.title} className="border-t-2 border-ink pt-4">
            <h3 className="text-[17px] font-semibold">{d.title}</h3>
            <p className="mt-2 text-[15px] text-muted">{d.body}</p>
          </li>
        ))}
      </ul>

      <div className="mt-14 space-y-6">
        {caseStudies.map((s, i) => (
          <CaseStudy key={s.id} study={s} index={i} />
        ))}
      </div>

      <h3 className="eyebrow mt-16">More work</h3>
      <ul className="mt-5 grid gap-4 lg:grid-cols-3">
        {moreWork.map((w) => (
          <li key={w.title} className="card flex flex-col p-6">
            <h4 className="text-[17px] font-semibold leading-snug">{w.title}</h4>
            <p className="mt-3 flex-1 text-[15px] text-muted">{w.body}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
              {w.tags.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default CaseStudies;
