import React from "react";
import { profile } from "../../data/profile";
import { Socials } from "../hero/Hero";

const Footer = () => (
  <footer className="border-t border-line">
    <div className="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-[14px] text-muted">
      <p>
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </p>
      <div className="flex items-center gap-4">
        <Socials />
        <a href="#top" className="link font-medium text-ink">
          Back to top ↑
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
