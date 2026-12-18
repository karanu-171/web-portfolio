import React from "react";
import { skills } from "../../data/profile";

const Skills = () => {
  return (
    <section id="skills" className="band">
      <div className="wrap">
        <div className="section-head">
          <h2 className="section-title">Skills</h2>
          <p className="self-end text-[17px] text-muted md:text-lg">
            Day to day I work in Elixir and Phoenix on PostgreSQL, with Java and Spring Boot for banking services.
          </p>
        </div>

        <dl>
          {skills.map((s) => (
            <div
              key={s.group}
              className="grid gap-3 border-t-2 border-line py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]"
            >
              <dt className="display text-2xl">{s.group}</dt>
              <dd className="flex flex-wrap gap-2">
                {s.items.map((item, i) => (
                  <span
                    key={item}
                    className={`border-2 px-3 py-1.5 font-semibold ${
                      i === 0 ? "border-red bg-red text-white" : "border-line"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Skills;
