import React from "react";
import { skills } from "../../data/profile";

const Skills = () => {
  return (
    <section id="skills" className="section">
      <h2 className="section-title">Skills</h2>
      <dl>
        {skills.map((s) => (
          <div
            key={s.group}
            className="grid gap-3 border-b border-line py-5 first:pt-0 sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-6 lg:grid-cols-1 lg:gap-2 xl:grid-cols-[128px_minmax(0,1fr)] xl:gap-6"
          >
            <dt className="pt-1 font-bold">{s.group}</dt>
            <dd className="flex flex-wrap gap-2">
              {s.items.map((item, i) => (
                <span key={item} className={i === 0 ? "tag border-red bg-red text-white" : "tag"}>
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default Skills;
