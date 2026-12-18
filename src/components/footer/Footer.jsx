import React from "react";
import { profile } from "../../data/profile";
import { Socials } from "../sidebar/Sidebar";

const Footer = () => {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 pb-16 text-sm text-muted">
      <p>
        © {new Date().getFullYear()} {profile.name} · Built with React and Tailwind
      </p>
      <div className="lg:hidden">
        <Socials />
      </div>
    </footer>
  );
};

export default Footer;
