// All site content lives here. Update this file to change the site's text.

export const profile = {
  name: "John Karanu",
  role: "Software engineer",
  location: "Nairobi, Kenya",
  headline: {
    lead: "I build the systems that",
    accent: "verify who people are",
    tail: "and move their money.",
  },
  intro:
    "Backend engineer working in Elixir, Phoenix and Java. For the last four years I've built identity verification, biometrics, border management, billing and banking systems that run in production.",
  email: "karanujohn171@gmail.com",
  phone: "+254 702 477 708",
  phoneHref: "tel:+254702477708",
  github: "https://github.com/karanu-171",
  linkedin: "https://www.linkedin.com/in/john-karanu-a06214204",
  photo: "/pics/karanu-web.jpg",
};

export const proof = [
  { value: "4+", label: "years shipping production software" },
  { value: "6", label: "identity & government systems in production" },
  { value: "~15%", label: "more returning customers from notifications I built" },
  { value: "40%", label: "higher client satisfaction after API integrations" },
];

export const domains = [
  {
    title: "Digital identity & biometrics",
    body: "eKYC, liveness, 1:1 and 1:N biometric matching, verifiable credentials and passwordless sign-in.",
  },
  {
    title: "Government & border systems",
    body: "Traveller entry and exit, biometric registration, watchlists and audited admin tooling for public-sector clients.",
  },
  {
    title: "Payments & financial ledgers",
    body: "Prepaid wallets, double-entry accounting, payment gateways and SACCO-to-bank integrations.",
  },
];

// Featured case studies. `flow` drives the small architecture diagram:
// a string is one step, an array is steps that run side by side.
export const caseStudies = [
  {
    id: "ekyc",
    kicker: "Identity verification · 2025–now",
    title: "eKYC platform for telcos and public services",
    summary:
      "Relying parties such as mobile operators call one API to confirm a customer is who they say they are, for services like SIM registration.",
    did: [
      "Built the verification pipeline in Elixir and Phoenix, from request intake to the final callback.",
      "Integrated 1:1 biometric verification against an ABIS with retry handling, plus face liveness checks.",
      "Added verifiable credential flows: QR and deeplink presentation requests, wallet SDK interaction and callbacks.",
      "Merged biometric and credential results into a single identity answer, with admin and self-service portals to track it.",
    ],
    flow: ["Relying party", "Verify API", ["Liveness + ABIS 1:1", "Credential wallet"], "One identity result", "Callback"],
    stack: ["Elixir", "Phoenix LiveView", "PostgreSQL", "Oban", "ABIS", "Verifiable credentials"],
  },
  {
    id: "billing",
    kicker: "Billing & accounting · 2025–now",
    title: "Prepaid billing ledger for verification services",
    summary:
      "Every verification costs money, and a failed one shouldn't. I designed the accounting module that makes that true.",
    did: [
      "Prepaid wallets per relying party and per service product, with overdraft accounts where agreed.",
      "Charges are held in suspense when a request starts, then settled to revenue on success or refunded on failure.",
      "Revenue aggregates and credit management views, filterable by relying party and service.",
    ],
    flow: ["Request", "Hold in suspense", ["Success → revenue", "Failure → refund"], "Ledger & reports"],
    stack: ["Elixir", "Ecto", "PostgreSQL", "Double-entry accounting"],
  },
  {
    id: "border",
    kicker: "Border management · 2025–now",
    title: "National border entry and exit system",
    summary:
      "Records every traveller crossing a border, matches them to an identity and keeps a trustworthy history of entries and exits.",
    did: [
      "Built traveller identity, entry and exit logs, and length-of-stay calculation.",
      "Captured face and fingerprints at desks and kiosks and attached them to each crossing.",
      "Built configuration screens with per-record audit logs and role-based permissions behind Keycloak.",
      "Encrypted personal data at rest and kept the platform current on the latest Erlang, Elixir and LiveView.",
    ],
    flow: ["Desk / kiosk capture", "Traveller identity", "Entry & exit log", "Length of stay", "Audit trail"],
    stack: ["Elixir", "Phoenix LiveView", "PostgreSQL", "Keycloak", "NATS", "Cloak Ecto"],
  },
  {
    id: "matching",
    kicker: "Biometrics · 2026–now",
    title: "One matching API across biometric vendors",
    summary:
      "Services need to enroll, identify and verify people without caring which biometric engine sits underneath.",
    did: [
      "Exposed enroll, identify (1:N), verify (1:1), compare and delete behind a single API.",
      "Asynchronous queued enrollment with callbacks that carry match hits and modality.",
      "Integrating a new vendor engine for face and fingerprint templates without changing callers.",
    ],
    flow: ["Calling service", "Matching API", "Job queue", ["Vendor engine A", "Vendor engine B"], "Callback with hits"],
    stack: ["Elixir", "Phoenix", "Oban", "REST", "Face & fingerprint templates"],
  },
];

export const moreWork = [
  {
    title: "Biometric registration for social protection",
    body: "Device enrollment, fingerprint sync and face liveness for registering beneficiaries, with device roles and confirmation by phone.",
    tags: ["Elixir", "Biometrics", "Devices"],
  },
  {
    title: "SACCO payment gateway & bank middleware",
    body: "A payment gateway for core SACCO banking and a microservice that links SACCOs to banks for deposits, withdrawals and mini statements.",
    tags: ["Java", "Spring Boot", "Microservices"],
  },
  {
    title: "Credit tracker APIs & notifications",
    body: "Service APIs that let users track their credit score, plus SMS and email notifications that lifted returning customers by about 15%.",
    tags: ["Java", "SMS & email", "SQL"],
  },
];

export const engineering = [
  {
    title: "Personal data encrypted at rest",
    body: "Added field-level encryption for names, document numbers and other PII, with keys read from runtime config, never source.",
  },
  {
    title: "Platform upgrades without drama",
    body: "Moved production apps to Erlang/OTP 29, Elixir 1.20 and LiveView 1.2, cleared the warnings and fixed the dependency audit.",
  },
  {
    title: "Log archiving that keeps queries working",
    body: "Nightly Oban jobs move old request logs into exact replica tables, so existing queries work by changing one table name.",
  },
  {
    title: "Uploads of millions of rows",
    body: "Streamed 500 MB uploads into the database in batches, with base64 and S3 document support and a toast when done.",
  },
  {
    title: "Event-driven messaging",
    body: "Ran a multi-node NATS JetStream supercluster with leaf nodes and used a config-driven library for streams and consumers.",
  },
  {
    title: "Passwordless sign-in",
    body: "QR code and deeplink login for a single sign-on service, verified through the eKYC platform, on web and mobile.",
  },
];

export const freelance = {
  title: "Freelance",
  body: "Alongside full-time work I build software for SACCOs and lenders: member account products, permission-based access, loan schedules and repayments, and the admin dashboards their staff use every day.",
  points: ["Savings, share and current account products", "Loan schedules & repayments", "Role-based permissions", "Admin dashboards"],
  stack: ["Angular", "React", "Spring Boot", "MySQL"],
};

export const approach = [
  {
    title: "Plan before code",
    body: "I research the codebase, write a short plan and agree on it before changing anything. Fewer surprises in review.",
  },
  {
    title: "Clear boundaries",
    body: "Pure domain logic in the core, orchestration and error handling in contexts, thin controllers. Easy to test, easy to change.",
  },
  {
    title: "Prove it end to end",
    body: "I test the real flow, from capture to callback, not just the unit. If it touches a fingerprint scanner, I test with one.",
  },
  {
    title: "Secure by default",
    body: "Encrypted PII, parameterized queries, secrets in runtime config and audit logs on anything an admin can change.",
  },
];

export const experience = [
  {
    title: "Software Engineer",
    company: "Value Chain Factory",
    period: "Aug 2025 – Present",
    summary:
      "Identity verification, biometrics, border management and billing systems in Elixir and Phoenix.",
  },
  {
    title: "Software Engineer",
    company: "E&M Technology House",
    period: "Apr 2023 – Jul 2025",
    summary:
      "Credit Tracker team: credit score APIs, SMS and email notifications, a SACCO payment gateway and SACCO-to-bank middleware.",
  },
  {
    title: "Software Engineer",
    company: "HI-NEX IT Solutions",
    period: "Sep 2022 – Feb 2023",
    summary: "Third-party API integrations, unit testing and a CI/CD pipeline for client projects.",
  },
  {
    title: "Software Developer",
    company: "The Jitu",
    period: "Sep 2021 – Dec 2021",
    summary: "Front-end standards, QA and accessibility compliance for public sites.",
  },
];

export const skills = [
  { group: "Daily", items: ["Elixir", "Phoenix", "LiveView", "Ecto", "Oban", "PostgreSQL", "Docker", "Git"] },
  { group: "Production", items: ["Java", "Spring Boot", "NATS JetStream", "Keycloak", "Redis", "Nginx", "TimescaleDB", "AWS"] },
  { group: "Front end", items: ["JavaScript", "React", "Angular", "Tailwind", "Figma"] },
  { group: "Also", items: ["MySQL", "MSSQL", "MariaDB", "MongoDB", "Maven", "Gradle", "Jira"] },
];

export const education = {
  school: "Dedan Kimathi University of Technology",
  degree: "BSc Computer Science",
  period: "2019 – 2022",
  note: "Final-year project: a core banking system integrated with Equity Bank and Co-operative Bank.",
};

export const sections = [
  { id: "work", label: "Work" },
  { id: "engineering", label: "Engineering" },
  { id: "experience", label: "Experience" },
  { id: "approach", label: "Approach" },
  { id: "contact", label: "Contact" },
];
