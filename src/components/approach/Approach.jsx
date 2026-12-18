import React from "react";
import { approach } from "../../data/profile";

const Approach = () => (
  <section id="approach" className="section">
    <div className="wrap grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <p className="eyebrow">Approach</p>
        <h2 className="h2">
          How I <span className="serif italic tracking-normal text-accent">work</span>
        </h2>
        <p className="mt-5 max-w-[40ch] text-[17px] text-muted">
          I keep written engineering standards and hold my own code to them. This is what a team gets.
        </p>
      </div>

      <ol className="space-y-4">
        {approach.map((a, i) => (
          <li key={a.title} className="card grid grid-cols-[40px_minmax(0,1fr)] gap-4 p-6 sm:p-7">
            <span className="serif text-[34px] italic leading-none text-accent">{i + 1}</span>
            <div>
              <h3 className="text-[18px] font-semibold">{a.title}</h3>
              <p className="mt-2 text-[15px] text-muted">{a.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Approach;
