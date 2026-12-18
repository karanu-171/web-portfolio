import React from "react";
import Resume from "../images/Resume.pdf";
import { experience } from "../../data/profile";

const Experience = () => {
  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience</h2>

      <ol className="group/list space-y-3">
        {experience.map((job, i) => (
          <li
            key={job.company}
            className="grid gap-2 border-l-[3px] border-transparent py-5 transition-all sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-6 lg:grid-cols-1 lg:gap-2 xl:grid-cols-[128px_minmax(0,1fr)] xl:gap-6 lg:-ml-5 lg:pl-5 lg:pr-4 lg:hover:!opacity-100 lg:hover:border-red lg:hover:bg-panel lg:group-hover/list:opacity-50"
          >
            <p className="pt-1 text-[13px] font-semibold text-muted">{job.period}</p>
            <div>
              <h3 className="text-xl font-bold leading-snug">
                {job.title} · <span className={i === 0 ? "text-red" : ""}>{job.company}</span>
              </h3>
              <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
                {job.points.map((pt) => (
                  <li key={pt.slice(0, 32)} className="grid grid-cols-[12px_minmax(0,1fr)] gap-3">
                    <span className="mt-[11px] h-[2px] w-3 bg-red" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                {job.tags.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>

      <a href={Resume} target="_blank" rel="noopener noreferrer" className="link mt-8 inline-block font-bold">
        View full résumé →
      </a>
    </section>
  );
};

export default Experience;
