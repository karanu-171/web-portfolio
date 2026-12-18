import React from "react";
import { BsGithub, BsLinkedin, BsCheckLg } from "react-icons/bs";
import { MdEmail } from "react-icons/md";
import Resume from "../images/Resume.pdf";
import { profile, proof } from "../../data/profile";

export const socials = [
  { label: "GitHub", href: profile.github, icon: BsGithub, external: true },
  { label: "LinkedIn", href: profile.linkedin, icon: BsLinkedin, external: true },
  { label: "Email", href: `mailto:${profile.email}`, icon: MdEmail },
];

export const Socials = () => (
  <ul className="-ml-2.5 flex items-center">
    {socials.map(({ label, href, icon: Icon, external }) => (
      <li key={label}>
        <a
          href={href}
          className="icon-btn"
          aria-label={label}
          title={label}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <Icon size={19} />
        </a>
      </li>
    ))}
  </ul>
);

const checks = [
  ["Face liveness", "passed"],
  ["Biometric match 1:1", "verified"],
  ["Credential", "valid"],
  ["Charge", "settled"],
];

// A stylised identity-verification response: shows the domain at a glance.
const VerifyCard = () => (
  <figure
    className="card relative overflow-hidden p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)] sm:p-6"
    aria-label="Example identity verification result: liveness passed, biometric match verified, credential valid, charge settled."
  >
    <div className="mono flex items-center justify-between gap-3 text-[12px] text-muted">
      <span className="truncate">POST /v1/identity/verify</span>
      <span className="flex flex-none items-center gap-2 rounded-full bg-accent-soft px-2.5 py-1 font-medium text-ink">
        <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
        200 OK
      </span>
    </div>

    <ul className="mt-5 space-y-2.5" aria-hidden="true">
      {checks.map(([label, status], i) => (
        <li
          key={label}
          className="rise flex items-center justify-between gap-3 rounded-xl border border-line bg-bg px-4 py-3"
          style={{ animationDelay: `${0.25 + i * 0.35}s` }}
        >
          <span className="text-[15px] font-medium">{label}</span>
          <span className="mono flex items-center gap-1.5 text-[13px] text-accent">
            <BsCheckLg aria-hidden="true" />
            {status}
          </span>
        </li>
      ))}
    </ul>

    <div
      className="rise mt-5 flex items-center justify-between rounded-xl bg-ink px-4 py-3.5 text-bg"
      style={{ animationDelay: "1.8s" }}
      aria-hidden="true"
    >
      <span className="mono text-[12px] uppercase tracking-[0.14em] opacity-70">decision</span>
      <span className="serif text-[26px] italic leading-none">Verified</span>
    </div>
  </figure>
);

const Hero = () => (
  <section id="top" className="wrap pb-16 pt-12 md:pb-24 md:pt-20">
    <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
      <div>
        <div className="flex items-center gap-3">
          <img
            src={profile.photo}
            alt="Portrait of John Karanu"
            width="48"
            height="48"
            className="h-12 w-12 flex-none rounded-full object-cover object-[50%_22%]"
          />
          <p className="text-[14px] leading-snug">
            <span className="font-semibold">{profile.name}</span>
            <br />
            <span className="text-muted">
              {profile.role} · {profile.location}
            </span>
          </p>
        </div>

        <h1 className="mt-8 text-[clamp(40px,6.4vw,76px)] font-semibold leading-[1.02] tracking-[-0.035em]">
          {profile.headline.lead}{" "}
          <span className="serif text-[1.08em] italic tracking-normal text-accent">{profile.headline.accent}</span>{" "}
          {profile.headline.tail}
        </h1>

        <p className="mt-6 max-w-[52ch] text-[17px] text-muted md:text-lg">{profile.intro}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#work" className="btn-primary">
            See my work
          </a>
          <a href={Resume} download="John_Karanu_CV.pdf" className="btn-ghost">
            Download CV
          </a>
          <div className="ml-1">
            <Socials />
          </div>
        </div>
      </div>

      <VerifyCard />
    </div>

    <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-20 lg:grid-cols-4">
      {proof.map((p) => (
        <div key={p.label} className="flex flex-col-reverse justify-end bg-bg p-5 sm:p-6">
          <dt className="mt-2 text-[14px] leading-snug text-muted">{p.label}</dt>
          <dd className="text-[clamp(30px,3.6vw,44px)] font-semibold leading-none tracking-[-0.03em]">{p.value}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Hero;
