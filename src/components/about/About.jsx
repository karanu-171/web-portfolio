import React from "react";
import { about, figures, education } from "../../data/profile";

const About = () => {
  return (
    <section id="about" className="band bg-panel">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">About</h2>
          <div className="space-y-5 text-[17px] md:text-lg">
            {about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </div>

        <dl className="grid gap-px bg-line sm:grid-cols-3">
          {figures.map((f) => (
            <div key={f.label} className="bg-panel p-6 md:p-8">
              <dt className="display text-[clamp(48px,6vw,80px)] text-red">{f.value}</dt>
              <dd className="mt-2 max-w-[26ch] font-medium">{f.label}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-2 border-t-2 border-line pt-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-4">
          <p className="font-semibold">Education</p>
          <div>
            <p className="display text-2xl">{education.degree}</p>
            <p className="mt-1 font-medium">
              {education.school} · {education.place} · {education.period}
            </p>
            <p className="mt-3 max-w-[70ch] text-muted">{education.coursework}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
