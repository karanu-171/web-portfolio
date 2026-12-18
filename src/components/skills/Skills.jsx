import React from "react";
import { skills } from "../../data/profile";

const Skills = () => (
  <div className="mt-16">
    <h3 className="eyebrow">Stack</h3>
    <dl className="mt-5 grid gap-4 sm:grid-cols-2">
      {skills.map((s, i) => (
        <div key={s.group} className="card p-5 sm:p-6">
          <dt className="text-[15px] font-semibold">
            {s.group}
            {i === 0 && <span className="ml-2 text-[13px] font-normal text-muted">what I use every day</span>}
          </dt>
          <dd className="mt-3 flex flex-wrap gap-2">
            {s.items.map((item) => (
              <span key={item} className={i === 0 ? "chip border-accent bg-accent-soft" : "chip"}>
                {item}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  </div>
);

export default Skills;
