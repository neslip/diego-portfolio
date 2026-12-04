import { profile } from "./profile";
import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title: "Diego Martín Benítez · Senior Software Engineer",
    description:
      "Senior Software Engineer focused on backend and distributed systems with Go and PHP. Payments, orders, shipments and data for e-commerce and fintech.",
    ogLocale: "en_US",
  },
  nav: {
    cases: "Cases",
    openSource: "Open source",
    experience: "Experience",
    contact: "Contact",
    switchLanguage: "Ver en español",
  },
  hero: {
    location: "Asunción, Paraguay · Remote",
    role: "Senior Software Engineer",
    tagline: "Backend and distributed systems",
    intro:
      "16+ years building software that has to keep working when things go wrong: payments, orders, shipments, and the data that connects them. Go and PHP in production.",
    primaryCta: "See cases",
    secondaryCta: "Contact",
    cv: "Download Resume",
  },
  summary: {
    title: "Summary",
    paragraphs: [
      "I'm a Systems Analysis graduate with over 16 years in software development. At itti I design and evolve the Go backend of umarket, a multi-tenant e-commerce platform: carts, orders, payments, shipments, and the data export that feeds analytics.",
      "I specialize in scalable backends, microservices, and distributed systems on AWS, with hexagonal architecture, cross-service consistency, idempotency, and observability.",
      "I work end to end: technical definition, stakeholder alignment, production operations, incident management, and post-mortems.",
    ],
    facts: [
      { label: "Experience", value: "16+ years" },
      { label: "Domains", value: "E-commerce and fintech" },
      { label: "Education", value: "B.Sc. in Computer Systems Analysis, Universidad Católica de Asunción" },
      { label: "Languages", value: "Spanish (native), English (B2 technical)" },
    ],
  },
  stack: {
    title: "Stack",
    groups: [
      { label: "Core languages", items: ["Go", "PHP"] },
      { label: "Additional experience", items: ["Node.js", "Python", "Java", "TypeScript"] },
      {
        label: "Cloud and data",
        items: ["AWS Lambda", "S3", "SNS/SQS", "DynamoDB", "MongoDB", "PostgreSQL", "MySQL", "Redis"],
      },
      {
        label: "Delivery and operations",
        items: ["Docker", "GitHub Actions", "New Relic", "SonarQube", "Swagger/OpenAPI"],
      },
      {
        label: "Architecture and practices",
        items: [
          "Microservices",
          "Hexagonal architecture",
          "DDD",
          "Event-driven",
          "Idempotency",
          "Testing",
        ],
      },
    ],
  },
  cases: {
    title: "Work cases",
    intro:
      "Go microservices that take a purchase from the cart to a paid order, fulfillment, and analytics. These are private projects: I describe the problem and the stack, not the code.",
    company: "umarket · itti",
    items: [
      {
        name: "Payments",
        summary:
          "Source of truth for charges and refunds. Local payment gateway integrations, webhook and settlement idempotency, and syncing the payment outcome with orders on success or failure.",
        stack: ["Go", "Echo", "DynamoDB", "PostgreSQL", "SNS", "New Relic", "SonarQube", "Hexagonal"],
      },
      {
        name: "Orders and carts",
        summary:
          "Checkout orchestration and consumption domains. In carts I tested and validated the endpoints and integrated them into orders: domain models, REST API, and the contracts downstream services rely on.",
        stack: ["Go", "Echo", "DynamoDB", "SNS/SQS", "New Relic", "Swagger", "testify"],
      },
      {
        name: "Shipments",
        summary:
          "Lifecycle with validated state machines, event auditing, and high-volume operational workflows for home delivery and store pickup.",
        stack: ["Go", "Echo", "DynamoDB", "SNS", "SQS", "New Relic", "Swagger"],
      },
      {
        name: "Data lake exporter",
        summary:
          "Feeds the analytics layer: paginated multi-domain extraction (orders, payments, shipments and their events, catalog, users) to CSV on S3, with retries, feature flags, and parallel per-tenant processing.",
        stack: ["Go", "AWS S3", "AWS Lambda", "LocalStack", "New Relic"],
      },
    ],
    note: "The open source repos below implement these same patterns with original code and synthetic data.",
  },
  successCase: {
    title: "Success case",
    name: "Te Invitamos",
    role: "Co-owner · since 2021",
    description:
      "My own digital invitation venture for weddings, quinceañeras, and birthdays. I run the software project and the infrastructure.",
    highlights: [
      "Live product with real customers",
      "Social login with Google, Facebook, and Apple",
      "Project management and infrastructure end to end",
    ],
    stack: ["PHP", "MySQL", "Google Sign-In", "Facebook Login", "Sign in with Apple"],
    note: "The code is private.",
  },
  openSource: {
    title: "Open source",
    intro:
      "Public repos with original code and synthetic data. Each one ships tests, GitHub Actions CI, Docker, and documented design decisions (ADRs).",
    linkLabel: "View on GitHub",
    repos: [
      {
        name: "go-shipment-state-machine",
        description:
          "Shipment state machine with an explicit transition table, guards, optimistic concurrency, and an append-only audit log.",
        tags: ["Go", "Echo", "OpenAPI", "Docker"],
      },
      {
        name: "go-webhook-idempotency",
        description:
          "Payment webhook receiver with HMAC signatures, transactional inbox idempotency, and an outbox with retries and jittered backoff.",
        tags: ["Go", "Echo", "PostgreSQL", "pgx"],
      },
      {
        name: "go-api-contract-tests",
        description:
          "Carts and orders services with provider and consumer OpenAPI contract tests, contract coverage, and a Postman/newman collection.",
        tags: ["Go", "Echo", "OpenAPI", "Postman"],
      },
      {
        name: "go-data-exporter",
        description:
          "Multi-tenant exporter with cursor pagination, a worker pool, gzip CSV to S3 (LocalStack), retries, feature flags, and a manifest.",
        tags: ["Go", "Echo", "AWS S3", "LocalStack"],
      },
    ],
  },
  experience: {
    title: "Experience",
    jobs: [
      {
        company: "itti",
        role: "Senior Software Engineer",
        period: "Apr 2023 – Present",
        location: "Remote",
        description:
          "Go backend for umarket (umarket.com.py): carts, orders, payments, shipments, and the data lake exporter, on AWS with hexagonal architecture, multi-tenant isolation, and New Relic observability.",
        stack: ["Go", "Echo", "DynamoDB", "MongoDB", "AWS", "New Relic", "SonarQube", "Hexagonal", "Microservices", "Event-driven", "Idempotency", "Testing", "DDD", "GitHub Actions", "Docker"],
      },
      {
        company: "Pagopar / Hendyla",
        role: "Full Stack Developer",
        period: "Apr 2023 – Apr 2025",
        location: "Remote",
        description:
          "Integrated Pagopar as a payment gateway for Wix stores. At Hendyla, platform maintenance and optimization, automated tests, New Relic observability, infrastructure migration off DigitalOcean, and GitHub Actions CI/CD pipelines.",
        stack: ["PHP", "MySQL", "PostgreSQL", "Redis", "Elasticsearch", "GitHub Actions"],
      },
      {
        company: "Bristol S.A.",
        role: "Systems Analyst & Developer",
        period: "May 2020 – Apr 2023",
        location: "Asunción",
        description:
          "Internal ERP in PHP and Scriptcase, database administration (triggers, stored procedures, scheduled jobs) and servers, and an internal Android app to track merchandise distribution.",
        note: "With a break from Oct to Dec 2021 for the MITIC project.",
        stack: ["PHP", "Scriptcase", "PostgreSQL", "MySQL", "Linux", "Android", "Flutter"],
      },
      {
        company: "MITIC Paraguay",
        role: "Systems Analyst Consultant",
        period: "Oct 2021 – Dec 2021",
        location: "Asunción",
        description:
          "IDB-funded interoperability project: building and maintaining Java and TypeScript APIs on PostgreSQL, database optimization and tuning, and endpoint documentation with Swagger.",
        stack: ["Java", "TypeScript", "PostgreSQL", "Swagger"],
      },
      {
        company: "Servicios Digitales S.A.",
        role: "Systems Analyst & Developer",
        period: "Mar 2010 – May 2020",
        location: "Asunción",
        description:
          "Grupo Vierci websites (ultimahora.com, telefuturo.com.py, and others). Lead developer of Ticketea and its REST API integration with Bancard for ticket sales and redemptions across the Infonet network; project lead for ya.com.py with local payment gateways; MySQL replication on Linux.",
        stack: ["PHP", "MySQL", "PostgreSQL", "SQL Server", "Linux"],
      },
      {
        company: "Coati Tech",
        role: "Web Developer",
        period: "Feb 2009 – Apr 2010",
        location: "Asunción",
        description: "Dynamic websites in PHP and MySQL, and customized Joomla modules and components.",
        stack: ["PHP", "MySQL", "Joomla"],
      },
    ],
  },
  contact: {
    title: "Contact",
    text: "Want to talk about a project or a role? Send me an email.",
    email: profile.email,
    links: [
      { label: "LinkedIn", href: profile.linkedin },
      { label: "GitHub", href: profile.github },
    ],
    cv: "Download Resume (PDF)",
  },
  footer: {
    builtWith: "Built with Next.js and Tailwind CSS, deployed on Vercel.",
  },
};
