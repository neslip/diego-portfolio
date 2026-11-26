export type Link = {
  label: string;
  href: string;
};

export type Case = {
  name: string;
  summary: string;
  stack: string[];
};

export type Repo = {
  name: string;
  description: string;
  tags: string[];
};

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  note?: string;
  stack: string[];
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  nav: {
    cases: string;
    openSource: string;
    experience: string;
    contact: string;
    switchLanguage: string;
  };
  hero: {
    location: string;
    role: string;
    tagline: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    cv: string;
  };
  summary: {
    title: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
  };
  stack: {
    title: string;
    groups: { label: string; items: string[] }[];
  };
  cases: {
    title: string;
    intro: string;
    company: string;
    items: Case[];
    note: string;
  };
  successCase: {
    title: string;
    name: string;
    role: string;
    description: string;
    highlights: string[];
    stack: string[];
    note: string;
  };
  openSource: {
    title: string;
    intro: string;
    linkLabel: string;
    repos: Repo[];
  };
  experience: {
    title: string;
    jobs: Job[];
  };
  contact: {
    title: string;
    text: string;
    email: string;
    links: Link[];
    cv: string;
  };
  footer: {
    builtWith: string;
  };
};
