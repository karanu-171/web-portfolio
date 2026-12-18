import React from "react";
import { BsGithub, BsLinkedin } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import Resume from "../images/Resume.pdf";
import { profile, sections } from "../../data/profile";

const socials = [
  { label: "GitHub", href: profile.github, icon: BsGithub, external: true },
  { label: "LinkedIn", href: profile.linkedin, icon: BsLinkedin, external: true },
  { label: "Email", href: `mailto:${profile.email}`, icon: MdEmail },
];

export const Socials = () => (
  <ul className="-ml-3 flex items-center">
    {socials.map(({ label, href, icon: Icon, external }) => (
      <li key={label}>
        <a
          href={href}
          className="icon-link"
          aria-label={label}
          title={label}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <Icon size={22} />
        </a>
      </li>
    ))}
  </ul>
);

// Sticky top bar for phones and tablets; hidden on desktop where the sidebar nav shows.
export const MobileNav = ({ active }) => (
  <header className="sticky top-0 z-40 -mx-4 border-b border-line bg-bg px-4 sm:-mx-8 sm:px-8 lg:hidden">
    <nav className="flex h-14 items-center gap-4">
      <a href="#top" className="grid h-8 w-8 flex-none place-items-center bg-red text-xs font-extrabold text-white">
        JK
      </a>
      <ul className="flex flex-1 gap-5 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={`block py-4 text-[15px] font-semibold transition-colors ${
                active === s.id ? "text-red" : "text-muted hover:text-ink"
              }`}
            >
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);

const Sidebar = ({ active }) => {
  return (
    <aside
      id="top"
      className="pt-10 pb-12 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[46%] lg:flex-col lg:justify-between lg:py-20"
    >
      <div>
        <div className="flex items-center gap-4">
          <img
            src={profile.photo}
            alt="Portrait of John Karanu"
            className="h-20 w-20 flex-none rounded-full object-cover object-[50%_22%] ring-2 ring-red ring-offset-4 ring-offset-bg"
          />
          <p className="text-[15px] font-semibold leading-snug">
            {profile.role}
            <br />
            <span className="text-muted">{profile.location}</span>
          </p>
        </div>

        <h1 className="display mt-8 text-[clamp(44px,6vw,68px)]">{profile.name}</h1>
        <p className="display mt-4 max-w-[20ch] text-[clamp(22px,2.4vw,28px)] text-muted">
          {profile.headline}
        </p>
        <p className="mt-5 max-w-[42ch] text-[17px]">{profile.intro}</p>

        <nav className="mt-14 hidden lg:block" aria-label="Sections">
          <ul>
            {sections.map((s) => {
              const on = active === s.id;
              return (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="group flex items-center gap-4 py-2.5">
                    <span
                      className={`h-[2px] transition-all duration-300 ${
                        on ? "w-16 bg-red" : "w-8 bg-muted group-hover:w-16 group-hover:bg-ink"
                      }`}
                    />
                    <span
                      className={`text-[15px] font-semibold transition-colors ${
                        on ? "text-ink" : "text-muted group-hover:text-ink"
                      }`}
                    >
                      {s.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a href={Resume} download="John_Karanu_Resume.pdf" className="btn-solid">
          Download CV
        </a>
        <Socials />
      </div>
    </aside>
  );
};

export default Sidebar;
