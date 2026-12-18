import React from "react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { profile } from "../../data/profile";

const stack = ["Elixir", "Phoenix", "Java", "Spring Boot", "PostgreSQL", "React"];

export const Home = () => {
  return (
    <section id="top" className="px-4 pt-[100px] pb-12 sm:px-8 md:pt-[120px] md:pb-20">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <p className="mb-6 flex items-center gap-3 font-semibold">
            <span className="inline-block h-3 w-3 rounded-full bg-red" aria-hidden="true" />
            {profile.role} · {profile.location}
          </p>
          <h1 className="display text-[clamp(52px,9vw,124px)]">{profile.name}</h1>
          <p className="display mt-6 max-w-[18ch] text-[clamp(26px,3.4vw,44px)] text-muted">
            {profile.headline}
          </p>
          <p className="mt-6 max-w-[58ch] text-[17px]">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-solid">
              Get in touch
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-line">
              <BsGithub size={18} /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-line">
              <BsLinkedin size={18} /> LinkedIn
            </a>
          </div>
        </div>

        <figure className="relative">
          <div className="absolute -right-2 -top-2 h-full w-full bg-red sm:-right-4 sm:-top-4" aria-hidden="true" />
          <img
            src={profile.photo}
            alt="Portrait of John Karanu"
            className="relative aspect-[4/5] w-full object-cover object-[50%_25%] grayscale-[15%]"
          />
          <figcaption className="relative flex flex-wrap gap-x-4 gap-y-1 border-t-[6px] border-line bg-bg pt-3 text-sm font-semibold">
            {stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </figcaption>
        </figure>
      </div>
    </section>
  );
};
