import React, { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import Resume from "../images/Resume.pdf";
import { profile, sections } from "../../data/profile";

const Navigation = ({ isTopOfPage }) => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-bg px-4 sm:px-8 transition-[border-color] border-b ${
        isTopOfPage && !open ? "border-transparent" : "border-line"
      }`}
    >
      <nav className="wrap flex h-[68px] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 font-bold" onClick={close}>
          <span className="grid h-9 w-9 place-items-center bg-red text-sm font-extrabold text-white">
            JK
          </span>
          <span className="display text-lg">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="font-medium hover:text-red">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={Resume} download="John_Karanu_Resume.pdf" className="btn-solid">
              Download CV
            </a>
          </li>
        </ul>

        <button
          id="menu-toggle"
          type="button"
          className="grid h-11 w-11 place-items-center md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <HiX size={26} /> : <HiMenu size={26} />}
        </button>
      </nav>

      {open && (
        <ul className="wrap border-t border-line bg-bg pb-6 md:hidden">
          {sections.map((s) => (
            <li key={s.id} className="border-b border-panel">
              <a
                href={`#${s.id}`}
                onClick={close}
                className="display block py-4 text-2xl hover:text-red"
              >
                {s.label}
              </a>
            </li>
          ))}
          <li className="pt-5">
            <a href={Resume} download="John_Karanu_Resume.pdf" className="btn-solid">
              Download CV
            </a>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Navigation;
