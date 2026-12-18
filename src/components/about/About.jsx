import React from "react";
import { about, figures, education } from "../../data/profile";

const About = () => {
  return (
    <section id="about" className="section">
      <h2 className="section-title">About</h2>
      <div className="space-y-5 text-[17px] md:text-lg">
        {about.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <dl className="mt-10 grid grid-cols-1 min-[480px]:grid-cols-3">
        {figures.map((f) => (
          <div
            key={f.label}
            className="border-line py-5 max-[479px]:border-t max-[479px]:first:border-t-0 min-[480px]:border-l min-[480px]:px-4 min-[480px]:first:border-l-0 min-[480px]:first:pl-0"
          >
            <dt className="display text-[clamp(36px,3.6vw,52px)] text-red">{f.value}</dt>
            <dd className="mt-1 text-[15px] font-medium leading-snug">{f.label}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-10 border-t border-line pt-5 text-[15px]">
        <span className="font-bold">{education.degree}</span>, {education.school} ·{" "}
        <span className="text-muted">{education.period}</span>
      </p>
    </section>
  );
};

export default About;
