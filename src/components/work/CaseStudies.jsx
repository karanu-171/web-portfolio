import React from "react";
import { caseStudies, domains, moreWork } from "../../data/profile";

const Arrow = () => (
  <span className="mono grid flex-none place-items-center text-muted" aria-hidden="true">
    <span className="lg:hidden">↓</span>
    <span className="hidden lg:inline">→</span>
  </span>
);

const Node = ({ label, strong }) => (
  <span
    className={`rounded-lg border px-3 py-2 text-center text-[13px] font-medium leading-tight ${
      strong ? "border-accent bg-accent text-accent-ink" : "border-line bg-bg"
    }`}
  >
    {label}
  </span>
);

// Vertical on phones and tablets, horizontal on desktop. Arrays render as parallel steps.
const Flow = ({ steps }) => (
  <ol
    className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center"
    aria-label={`Flow: ${steps.map((s) => (Array.isArray(s) ? s.join(" and ") : s)).join(", then ")}`}
  >
    {steps.map((step, i) => (
      <li key={i} className="contents">
        {i > 0 && <Arrow />}
        {Array.isArray(step) ? (
          <span className="grid grid-cols-2 gap-2 lg:grid-cols-1">
            {step.map((s) => (
              <Node key={s} label={s} strong />
            ))}
          </span>
        ) : (
          <Node label={step} strong={i === steps.length - 1} />
        )}
      </li>
    ))}
  </ol>
);

const CaseStudy = ({ study, index }) => (
  <article className="card overflow-hidden">
    <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12 lg:p-10">
      <div>
        <p className="eyebrow">
          <span className="text-accent">0{index + 1}</span> · {study.kicker}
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

    <div className="border-t border-line bg-bg px-6 py-6 sm:px-8 lg:px-10">
      <p className="eyebrow mb-4">How it flows</p>
      <Flow steps={study.flow} />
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
