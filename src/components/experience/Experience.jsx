import React from "react";
import Resume from "../images/Resume.pdf";
import { experience, education } from "../../data/profile";
import Skills from "../skills/Skills";

const Experience = () => (
  <section id="experience" className="section">
    <div className="wrap">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Experience</p>
          <h2 className="h2">Where I've built</h2>
        </div>
        <a href={Resume} target="_blank" rel="noopener noreferrer" className="btn-ghost">
          Full CV (PDF) ↗
        </a>
      </div>

      <ol className="mt-12 border-t border-line">
        {experience.map((job, i) => (
          <li
            key={job.company}
            className="grid gap-2 border-b border-line py-6 md:grid-cols-[150px_minmax(0,1fr)] md:gap-x-8 lg:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.3fr)]"
          >
            <p className="mono pt-1 text-[13px] text-muted">{job.period}</p>
            <h3 className="text-[18px] font-semibold leading-snug">
              {job.company}
              <span className="block text-[15px] font-normal text-muted">{job.title}</span>
            </h3>
            <p className="text-[15px] md:col-start-2 lg:col-start-auto lg:pt-0.5">
              {i === 0 && <span className="mr-2 inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-accent" aria-hidden="true" />}
              {job.summary}
            </p>
          </li>
        ))}
        <li className="grid gap-2 py-6 md:grid-cols-[150px_minmax(0,1fr)] md:gap-x-8 lg:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.3fr)]">
          <p className="mono pt-1 text-[13px] text-muted">{education.period}</p>
          <h3 className="text-[18px] font-semibold leading-snug">
            {education.school}
            <span className="block text-[15px] font-normal text-muted">{education.degree}</span>
          </h3>
          <p className="text-[15px] text-muted md:col-start-2 lg:col-start-auto lg:pt-0.5">{education.note}</p>
        </li>
      </ol>

      <Skills />
    </div>
  </section>
);

export default Experience;
