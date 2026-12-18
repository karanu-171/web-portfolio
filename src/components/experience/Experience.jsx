import React from "react";
import { experience } from "../../data/profile";

const Experience = () => {
  return (
    <section id="experience" className="band">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Experience</h2>
          <p className="self-end text-[17px] text-muted md:text-lg">
            Four roles, from front-end quality work to the backend of identity and banking platforms.
          </p>
        </div>

        <ol>
          {experience.map((job, i) => (
            <li
              key={job.company}
              className="grid gap-4 border-t-2 border-line py-10 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
            >
              <p
                className={`display text-[clamp(64px,10vw,140px)] leading-[0.85] ${
                  i === 0 ? "text-red" : ""
                }`}
              >
                {job.year}
              </p>
              <div>
                <h3 className="display text-[26px] md:text-[32px]">{job.company}</h3>
                <p className="mt-1 font-semibold">
                  {job.title} <span className="text-muted">· {job.period}</span>
                </p>
                <ul className="mt-5 space-y-3">
                  {job.points.map((pt) => (
                    <li key={pt.slice(0, 32)} className="grid grid-cols-[14px_minmax(0,1fr)] gap-3">
                      <span className="mt-[11px] h-[2px] w-[14px] bg-red" aria-hidden="true" />
                      <span className="max-w-[72ch]">{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
