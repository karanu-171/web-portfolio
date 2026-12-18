import React, { useEffect, useState } from "react";
import { BsSun, BsMoon } from "react-icons/bs";
import { HiOutlineMenuAlt4, HiX } from "react-icons/hi";
import Resume from "../images/Resume.pdf";
import { sections } from "../../data/profile";

const useTheme = () => {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  return [theme, toggle];
};

const Nav = ({ active }) => {
  const [theme, toggleTheme] = useTheme();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg backdrop-blur-md supports-[background:color-mix(in_srgb,red,blue)]:[background:color-mix(in_srgb,var(--bg)_82%,transparent)]">
      <nav className="wrap flex h-16 items-center justify-between gap-4" aria-label="Main">
        <a href="#top" className="focus-ring flex items-center gap-2.5 rounded-md font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-[13px] font-bold text-bg">JK</span>
          <span className="hidden whitespace-nowrap sm:inline md:hidden lg:inline">John Karanu</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`focus-ring rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors ${
                  active === s.id ? "bg-accent-soft text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            className="icon-btn"
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <BsSun size={17} /> : <BsMoon size={16} />}
          </button>
          <a href={Resume} download="John_Karanu_CV.pdf" className="btn-primary ml-1 hidden min-h-[40px] whitespace-nowrap px-4 text-[14px] sm:inline-flex">
            Download CV
          </a>
          <button
            type="button"
            className="icon-btn md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <HiX size={22} /> : <HiOutlineMenuAlt4 size={22} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-line md:hidden">
          <ul className="wrap py-3">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  className={`focus-ring flex min-h-[48px] items-center text-lg font-medium ${
                    active === s.id ? "text-accent" : "text-ink"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li className="pb-2 pt-3 sm:hidden">
              <a href={Resume} download="John_Karanu_CV.pdf" className="btn-primary w-full">
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Nav;
