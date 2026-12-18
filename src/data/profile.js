// All CV content lives here. Update this file to change the site's text.

export const profile = {
  name: "John Karanu",
  role: "Software engineer",
  headline: "I build identity verification and payments systems.",
  intro:
    "Backend-focused engineer in Nairobi working in Elixir, Phoenix and Java. I design the services behind eKYC, biometric verification, billing and core banking.",
  location: "Nairobi, Kenya",
  email: "karanujohn171@gmail.com",
  phone: "+254 702 477 708",
  phoneHref: "tel:+254702477708",
  github: "https://github.com/karanu-171",
  linkedin: "https://www.linkedin.com/in/john-karanu-a06214204",
  photo: "/pics/karanu-web.jpg",
};

export const about = [
  "I'm a software engineer with four years of professional work across fintech and digital identity. Right now I'm building an eKYC platform that lets telcos and other relying parties verify their customers, combining biometric matching with verifiable credentials into one answer.",
  "Before that I spent two years on the Credit Tracker team at E&M Technology House, building service APIs, a payment gateway for SACCO banking, and the middleware that connects SACCOs to banks.",
];

export const figures = [
  { value: "4+", label: "years building production software" },
  {
    value: "~15%",
    label: "more returning customers from SMS and email notifications",
  },
  {
    value: "40%",
    label: "higher client satisfaction after third-party API integrations",
  },
];

export const experience = [
  {
    year: "2025",
    title: "Software Engineer",
    company: "Value Chain Factory",
    period: "Aug 2025 – Present",
    tags: [
      "Elixir",
      "Phoenix",
      "PostgreSQL",
      "ABIS biometrics",
      "Verifiable credentials",
      "Billing",
    ],
    points: [
      "Building an eKYC (electronic Know Your Customer) identity verification platform in Elixir and Phoenix that lets relying parties such as telcos verify customers for services like SIM registration.",
      "Integrated 1:1 biometric verification with an ABIS (Automated Biometric Identification System), with retry handling, and combined the biometric results with verifiable credential checks into a single identity response.",
      "Integrated digital ID and verifiable credential flows, including QR code and deeplink presentation requests, wallet SDK interaction and callbacks to relying parties.",
      "Designed a prepaid billing and accounting module with wallets per relying party and service product, holding charges in suspense and settling them to revenue on success or refunding them on failure.",
    ],
  },
  {
    year: "2023",
    title: "Software Engineer",
    company: "E&M Technology House Ltd",
    period: "Apr 2023 – Jul 2025",
    tags: [
      "Java",
      "Spring Boot",
      "Microservices",
      "Payments",
      "SMS & email",
      "SQL",
    ],
    points: [
      "On the Credit Tracker team, designed and built service APIs that let users view and track their credit score, a key factor in deciding an individual's creditworthiness.",
      "Introduced SMS and email notifications to the existing customer base, increasing returning customers by almost 15%. This trusted base is used for cross-selling other products.",
      "Built a payment gateway for core SACCO banking services, reducing customer drop-off.",
      "Built a middleware microservice integrating SACCO and bank systems, making withdrawals, deposits and mini statements more efficient.",
    ],
  },
  {
    year: "2022",
    title: "Software Engineer",
    company: "HI-NEX IT Solutions",
    period: "Sep 2022 – Feb 2023",
    tags: ["JavaScript", "Third-party APIs", "Unit testing", "CI/CD"],
    points: [
      "Integrated third-party services and APIs to extend application functionality, leading to a 40% increase in client satisfaction.",
      "Worked closely with cross-functional teams to understand requirements and deliver customer-tailored software.",
      "Set up unit testing and a CI/CD pipeline to keep code quality high and make refactoring safer.",
    ],
  },
  {
    year: "2021",
    title: "Software Developer",
    company: "The Jitu",
    period: "Sep 2021 – Dec 2021",
    tags: ["HTML & CSS", "Accessibility", "QA"],
    points: [
      "Authored best practices and a consistent input format for designers and content providers to keep the site coherent.",
      "Tested and debugged site updates so functional flaws never reached public visitors.",
      "Monitored compliance with accessibility standards.",
    ],
  },
];

export const project = {
  name: "Core banking system",
  summary:
    "A core banking system that runs the daily operations of financial institutions: transactions, customer accounts, loans, deposits and other financial services.",
  detail:
    "Integrated with banks including Equity Bank and Co-operative Bank to improve service delivery.",
  modules: [
    "Transactions",
    "Customer accounts",
    "Loans",
    "Deposits",
    "Bank integrations",
  ],
};

export const skills = [
  { group: "Languages", items: ["Elixir", "Java", "JavaScript", "SQL", "CSS"] },
  {
    group: "Frameworks",
    items: [
      "Phoenix",
      "Spring Boot",
      "React",
      "Angular",
      "Node.js",
      "Tailwind",
      "Bootstrap",
    ],
  },
  {
    group: "Databases",
    items: [
      "PostgreSQL",
      "TimescaleDB",
      "MSSQL",
      "MySQL",
      "MariaDB",
      "MongoDB",
    ],
  },
  {
    group: "Tools",
    items: [
      "Git",
      "Docker",
      "AWS",
      "Redis",
      "Nginx",
      "Maven",
      "Gradle",
      "Jira",
      "Figma",
    ],
  },
];

export const education = {
  school: "Dedan Kimathi University of Technology",
  degree: "BSc Computer Science",
  place: "Nyeri, Kenya",
  period: "May 2019 – Dec 2022",
  coursework:
    "Data structures, algorithms, computer architecture, artificial intelligence, database systems, operating systems, software engineering.",
};

export const sections = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "project", label: "Project" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
