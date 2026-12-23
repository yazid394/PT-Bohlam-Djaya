export type Locale = "id" | "en";

export type NavItem = {
  label: string;
  href: string;
};

export type Metric = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export type Pillar = {
  id: string;
  label: string;
  title: string;
  description: string;
  points: string[];
};

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  result: string;
  image: string;
  imageAlt: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export type Partner = {
  name: string;
  short: string;
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    founder: string;
    work: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleItalic: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    scroll: string;
    note: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    visionTitle: string;
    vision: string;
    missionTitle: string;
    mission: string[];
    valuesTitle: string;
    values: { title: string; description: string }[];
    timelineTitle: string;
    timeline: TimelineItem[];
    legalTitle: string;
    legal: { label: string; value: string }[];
    metrics: Metric[];
  };
  pillars: {
    eyebrow: string;
    title: string;
    description: string;
    items: Pillar[];
  };
  founder: {
    eyebrow: string;
    title: string;
    name: string;
    role: string;
    bio: string[];
    quote: string;
    quoteLabel: string;
    credentialsTitle: string;
    credentials: string[];
    linkLabel: string;
    signatureLabel: string;
  };
  caseStudies: {
    eyebrow: string;
    title: string;
    description: string;
    viewLabel: string;
    closeLabel: string;
    challengeLabel: string;
    solutionLabel: string;
    resultLabel: string;
    items: CaseStudy[];
  };
  trust: {
    eyebrow: string;
    title: string;
    partnersLabel: string;
    partners: Partner[];
    testimonials: Testimonial[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    form: {
      name: string;
      company: string;
      email: string;
      service: string;
      servicePlaceholder: string;
      serviceOptions: string[];
      timeline: string;
      timelinePlaceholder: string;
      message: string;
      submit: string;
      sending: string;
      successTitle: string;
      successMessage: string;
      errorMessage: string;
      required: string;
      invalidEmail: string;
      minMessage: string;
    };
    whatsappLabel: string;
    whatsappMessage: string;
    officeTitle: string;
    addressLabel: string;
    hoursLabel: string;
    mapTitle: string;
  };
  footer: {
    tagline: string;
    rights: string;
    backToTop: string;
    privacy: string;
    terms: string;
  };
  pdf: {
    openLabel: string;
    title: string;
    subtitle: string;
    printLabel: string;
    closeLabel: string;
    companySection: string;
    founderSection: string;
    contactSection: string;
    legalSection: string;
    note: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
  };
};
