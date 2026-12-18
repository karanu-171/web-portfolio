import React from "react";
import { engineering, freelance } from "../../data/profile";

const Engineering = () => (
  <section id="engineering" className="section">
    <div className="wrap">
      <p className="eyebrow">Engineering notes</p>
      <h2 className="h2 max-w-[20ch]">The work behind the work</h2>
      <p className="mt-5 max-w-[56ch] text-[17px] text-muted">
        The less visible problems I've solved: the ones that keep systems secure, current and fast as they grow.
      </p>

      <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {engineering.map((e, i) => (
          <li key={e.title} className="bg-surface p-6 sm:p-7">
            <span className="mono text-[12px] text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-[18px] font-semibold leading-snug">{e.title}</h3>
            <p className="mt-2 text-[15px] text-muted">{e.body}</p>
          </li>
        ))}
      </ol>

      <div className="mt-6 grid gap-8 rounded-2xl bg-ink p-6 text-bg sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:p-10">
        <div>
          <p className="mono text-[12px] uppercase tracking-[0.14em] opacity-70">{freelance.title}</p>
          <h3 className="mt-3 text-[clamp(24px,2.8vw,34px)] font-semibold leading-[1.1] tracking-[-0.02em]">
            Banking software for <span className="serif italic tracking-normal text-accent">SACCOs and lenders</span>
          </h3>
          <p className="mt-4 text-[16px] opacity-80">{freelance.body}</p>
        </div>
        <div className="flex flex-col justify-between gap-6">
          <ul className="grid gap-2 sm:grid-cols-2">
            {freelance.points.map((p) => (
              <li key={p} className="rounded-xl border px-4 py-3 text-[15px] font-medium [border-color:color-mix(in_srgb,currentColor_22%,transparent)]">
                {p}
              </li>
            ))}
          </ul>
          <p className="mono text-[13px] opacity-70">{freelance.stack.join(" · ")}</p>
        </div>
      </div>
    </div>
  </section>
);

export default Engineering;
