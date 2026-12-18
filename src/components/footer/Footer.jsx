import React from "react";
import { profile, sections } from "../../data/profile";

const Footer = () => {
  return (
    <footer className="bg-ink px-4 py-12 text-bg sm:px-8">
      <div className="wrap grid gap-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div>
          <p className="display text-3xl">{profile.name}</p>
          <p className="mt-2 opacity-80">
            {profile.role} · {profile.location}
          </p>
        </div>
        <div className="flex flex-col justify-between gap-6 sm:flex-row">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-red">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-red">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-red">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="hover:text-red">
                Email
              </a>
            </li>
          </ul>
        </div>
        <p className="border-t border-bg pt-6 text-sm opacity-70 md:col-span-2">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
