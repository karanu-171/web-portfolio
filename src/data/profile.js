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
    "Backend engineer working in Elixir, Phoenix and Java. For more than five years I've built identity verification, biometrics, access management, billing and banking systems that run in production.",
  email: "karanujohn171@gmail.com",
  phone: "+254 702 477 708",
  phoneHref: "tel:+254702477708",
  github: "https://github.com/karanu-171",
  linkedin: "https://www.linkedin.com/in/john-karanu-a06214204",
  photo: "/pics/karanu-web.jpg",
};

export const proof = [
  { value: "5+", label: "years shipping production software" },
  { value: "10", label: "identity & payments systems in production" },
  { value: "~15%", label: "more returning customers from notifications I built" },
  { value: "70%", label: "higher client satisfaction after API integrations" },
];

export const domains = [
  {
    title: "Digital identity & biometrics",
    body: "eKYC, face, fingerprint and palm biometrics, digital identity credentials and passwordless sign-in.",
  },
  {
    title: "Access & records management",
    body: "Entry and exit records, biometric registration, and audited admin tooling with role-based access.",
  },
  {
    title: "Payments & financial ledgers",
    body: "Prepaid wallets, double-entry accounting, payment gateways and SACCO-to-bank integrations.",
  },
];

// Featured case studies.
export const caseStudies = [
  {
    id: "ekyc",
    kicker: "Identity verification · 2025–now",
    title: "eKYC identity verification platform",
    summary: "A platform that lets businesses confirm a customer's identity before onboarding them.",
    did: [
      "Verifies identity with biometrics: face, fingerprints and palm.",
      "Checks digital identity credentials alongside biometrics to give one reliable result.",
      "Liveness detection that stops attempts to pass a photo, video or mask off as a real person.",
      "Customers can verify by scanning a QR code or tapping a link in their mobile ID wallet.",
      "Automatic retries so a temporary failure doesn't block a genuine customer.",
    ],
    stack: ["Elixir", "Phoenix LiveView", "PostgreSQL", "Oban", "Biometrics"],
  },
  {
    id: "billing",
    kicker: "Billing & accounting · 2025–now",
    title: "Usage-based billing and accounting",
    summary: "Charging for each verification accurately and fairly.",
    did: [
      "Prepaid accounts so clients pay for what they use.",
      "Clients are only charged for successful requests.",
      "Revenue and credit reports for finance teams.",
    ],
    stack: ["Elixir", "Ecto", "PostgreSQL", "Double-entry accounting"],
  },
  {
    id: "access",
    kicker: "Access management · 2025–now",
    title: "Entry and exit management platform",
    summary: "Keeps a reliable record of entries and exits, tied to a verified identity.",
    did: [
      "Identity records with full entry and exit history.",
      "Face and fingerprint capture.",
      "Audit trails and role-based access for administrators.",
      "Personal data protected with encryption.",
    ],
    stack: ["Elixir", "Phoenix LiveView", "PostgreSQL", "Keycloak", "NATS", "Cloak Ecto"],
  },
  {
    id: "sacco",
    title: "Multi-tenant SACCO banking platform",
    summary:
      "A multi-tenant banking platform a bank uses to host more than 50 SACCOs, each running independently on the same system.",
    did: [
      "Each SACCO manages its own members, accounts, loans and reports, separate from the others.",
      "Built the web app SACCO staff use every day: membership, savings and share accounts, loans and statements.",
      "Role-based permissions and separate admin views.",
      "Member statements and financial reports.",
    ],
    stack: ["Angular", "Spring Boot", "MySQL", "Microservices"],
  },
];

export const moreWork = [
  {
    title: "Biometric registration app",
    body: "Registers people with face and fingerprint capture on dedicated devices.",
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
    body: "Set up a multi-node NATS JetStream cluster and used a config-driven library for streams and consumers.",
  },
  {
    title: "Passwordless sign-in",
    body: "QR code and deeplink login for a single sign-on service, on web and mobile.",
  },
];

export const freelance = {
  title: "Freelance",
  body: "Alongside full-time work I build banking software for SACCOs and lenders, including a multi-tenant platform serving 50+ SACCOs.",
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
      "Identity verification, biometrics, access management and billing systems in Elixir and Phoenix.",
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
