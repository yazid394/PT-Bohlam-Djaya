export type Locale = "id" | "en";

export type NavTheme = "dark" | "light";

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export type NavGroup = {
  label: string;
  href: string;
  items: NavItem[];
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

export type ShowcaseTab = {
  id: "transformasi" | "tata-kelola" | "ekosistem" | "dampak";
  label: string;
  beforeLabel: string;
  afterLabel: string;
  beforeTitle: string;
  afterTitle: string;
  beforePoints: string[];
  afterPoints: string[];
  metric: string;
  metricLabel: string;
};

export type EcosystemNode = {
  id: string;
  label: string;
  title: string;
  description: string;
  stat: string;
  statLabel: string;
};

export type PartnerSegment = {
  id: string;
  label: string;
  audience: string;
  focusTitle: string;
  focus: string[];
  approachTitle: string;
  approach: string;
  outcomeTitle: string;
  outcome: string;
};

export type EstimatorService = {
  id: string;
  label: string;
  baseWeeks: number;
  perUnitWeeks: number;
  team: string;
  scope: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type Dictionary = {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    company: string;
    leadership: string;
    work: string;
    contact: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    companyMenu: NavItem[];
    leadershipMenu: NavItem[];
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
    showcase: {
      eyebrow: string;
      title: string;
      description: string;
      tabs: ShowcaseTab[];
      beforeTag: string;
      afterTag: string;
    };
  };
  marquee: {
    items: string[];
  };
  ecosystem: {
    eyebrow: string;
    title: string;
    description: string;
    centerLabel: string;
    centerSub: string;
    nodes: EcosystemNode[];
    panelTitle: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    storyTitle: string;
    story: string[];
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
  segments: {
    eyebrow: string;
    title: string;
    description: string;
    items: PartnerSegment[];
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
    signatureName: string;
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
  estimator: {
    eyebrow: string;
    title: string;
    description: string;
    serviceLabel: string;
    unitsLabel: string;
    unitsHint: string;
    modeLabel: string;
    modes: { id: "project" | "retainer"; label: string }[];
    resultTitle: string;
    durationLabel: string;
    teamLabel: string;
    scopeLabel: string;
    weeksUnit: string;
    cta: string;
    note: string;
    services: EstimatorService[];
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    items: FaqItem[];
    stillTitle: string;
    stillDescription: string;
    whatsappLabel: string;
    emailLabel: string;
    pdfLabel: string;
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
      ticketLabel: string;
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
    sitemapTitle: string;
    legalTitle: string;
    legalBadges: string[];
    languageLabel: string;
    sitemap: { label: string; href: string }[];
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
