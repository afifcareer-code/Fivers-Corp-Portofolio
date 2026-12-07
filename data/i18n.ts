import { Language } from '@/context/LanguageContext';
import {
  AppRoute,
  Capability,
  LeverageStep,
  ProductItem,
  ProductStatus,
  RealBusiness,
  TechnologyArea,
  WorkflowStep,
} from '@/types';
import { BUSINESSES_DATA, PRODUCTS_DATA } from './fiversData';

export interface RouteSEO {
  title: string;
  description: string;
}

export interface CompanyMetricPlaceholder {
  label: string;
  value: string;
  note: string;
  isPlaceholder?: boolean;
}

export interface SiteCopy {
  nav: {
    home: string;
    company: string;
    technology: string;
    products: string;
    businesses: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  statusLabels: Record<ProductStatus, string>;
  common: {
    viewProduct: string;
    viewBusiness: string;
    visitProduct: string;
    backToProducts: string;
    backToBusinesses: string;
    fiversEcosystem: string;
    focusAreas: string;
    inquireAbout: string;
    getInTouch: string;
    aboutFivers: string;
    potentialFutureAreas: string;
    exploreBusinessesArrow: string;
    backToTop: string;
  };
  productDetail: {
    overviewEyebrow: string;
    overviewTitle: string;
    whatItIs: string;
    problemAddressed: string;
    intendedFor: string;
    whyItExists: string;
    capabilitiesEyebrow: string;
    capabilitiesTitle: string;
    statusEyebrow: string;
    statusTitle: string;
    availabilityLabel: string;
    techEyebrow: string;
    techTitle: string;
    exploreTechCta: string;
    contextEyebrow: string;
    contextTitle: string;
    contextFlow: string[];
    relatedEyebrow: string;
    relatedTitle: string;
    snapshotsEyebrow: string;
    snapshotsTitle: string;
    snapshotsSubtitle: string;
    snapshotsPreviewBadge: string;
    snapshotsPreviewNote: string;
    snapshotsIllustrationLabel: string;
    snapshotsLiveLabel: string;
    snapshotsDesktopTab: string;
    snapshotsMobileTab: string;
    snapshotsZoomHint: string;
    snapshotsCloseLightbox: string;
    snapshotsPrevious: string;
    snapshotsNext: string;
    ctaHeadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  businessDetail: {
    overviewEyebrow: string;
    overviewTitle: string;
    currentEyebrow: string;
    currentTitle: string;
    contextEyebrow: string;
    contextTitle: string;
    contextNote: string;
    opportunitiesEyebrow: string;
    opportunitiesBadge: string;
    opportunitiesTitle: string;
    opportunitiesDisclaimer: string;
    otherBusinessTitle: string;
    ctaHeadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  footer: {
    line1: string;
    line2: string;
    navigationTitle: string;
    locationTitle: string;
    region: string;
    country: string;
    copyright: string;
    tags: string;
    disclaimer: string;
  };
  seo: Partial<Record<AppRoute, RouteSEO>> &
    Record<
      '/' | '/company' | '/technology' | '/products' | '/businesses' | '/contact',
      RouteSEO
    >;
  home: {
    heroEyebrow: string;
    heroTitleLead: string;
    heroTitleAccent: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroImageAlt: string;
    heroCaptionLeft: string;
    overviewIndex: string;
    overviewEyebrow: string;
    overviewTitle: string;
    overviewSubtitle: string;
    overviewCards: {
      technology: { title: string; lead: string; desc: string; cta: string };
      products: { title: string; lead: string; desc: string; cta: string };
      businesses: { title: string; lead: string; desc: string; cta: string };
    };
    philosophyEyebrow: string;
    philosophyTitle: string;
    philosophySubtitle: string;
    leverageFlow: LeverageStep[];
    productsIndex: string;
    productsEyebrow: string;
    productsTitle: string;
    productsSubtitle: string;
    productsViewAll: string;
    businessIndex: string;
    businessEyebrow: string;
    businessTitle: string;
    businessP1: string;
    businessP2: string;
    closingHeadline: string;
    closingSubtext: string;
    closingPrimaryCta: string;
    closingSecondaryCta: string;
  };
  company: {
    eyebrow: string;
    title: string;
    subtitle: string;
    whoIndex: string;
    whoEyebrow: string;
    whoTitle: string;
    whoParagraphs: string[];
    metricsEyebrow: string;
    metricsItems: CompanyMetricPlaceholder[];
    coreLabel: string;
    coreTitle: string;
    coreDesc: string;
    extLabel: string;
    extTitle: string;
    extDesc: string;
    howIndex: string;
    howEyebrow: string;
    howTitle: string;
    howSubtitle: string;
    howMantraLead: string;
    howMantraAccent: string;
    workflowSteps: WorkflowStep[];
    capIndex: string;
    capEyebrow: string;
    capTitle: string;
    capSubtitle: string;
    capabilities: Capability[];
    founderIndex: string;
    founderEyebrow: string;
    founderTitle: string;
    founderRole: string;
    founderP1: string;
    founderP2: string;
    ctaHeadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  technology: {
    eyebrow: string;
    title: string;
    subtitle: string;
    coreIndex: string;
    coreEyebrow: string;
    coreTitle: string;
    coreSubtitle: string;
    exampleLabel: string;
    areas: TechnologyArea[];
    officeIndex: string;
    officeEyebrow: string;
    officeTitle: string;
    officeSubtitle: string;
    officeTag: string;
    officeHeading: string;
    officeP1: string;
    officeP2: string;
    officeFooter: string;
    officeVisitLabel: string;
    ctaHeadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  products: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterLive: string;
    filterDev: string;
    filterExp: string;
    countAll: string;
    countFiltered: string;
    liveHeading: string;
    liveSub: string;
    devHeading: string;
    devSub: string;
    expHeading: string;
    expSub: string;
    notInvestmentAdviceBadge: string;
    forexShortDisclaimer: string;
    items: ProductItem[];
    ctaHeadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  businesses: {
    eyebrow: string;
    title: string;
    secondaryTitle: string;
    subtitle: string;
    contextCallout: string;
    currentFocusLabel: string;
    futureOpsLabel: string;
    planBadge: string;
    cardFooter: string;
    items: RealBusiness[];
    ctaHeadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    leftHeading: string;
    leftDesc: string;
    companyLabel: string;
    locationLabel: string;
    locationValue: string;
    directContactLabel: string;
    directContactValue: string;
    focusLabel: string;
    focusValue: string;
    successTitle: string;
    successBodyPrefix: string;
    successBodyMiddle: string;
    successBodySuffix: string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    orgLabel: string;
    orgPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    requiredHintPrefix: string;
    requiredHintSuffix: string;
    submitLabel: string;
    sendingLabel: string;
    submitErrorTitle: string;
    submitErrorFallback: string;
    errors: {
      name: string;
      emailEmpty: string;
      emailInvalid: string;
      subject: string;
      message: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, SiteCopy> = {
  en: {
    nav: {
      home: 'Home',
      company: 'Company',
      technology: 'Technology',
      products: 'Products',
      businesses: 'Businesses',
      contact: 'Contact',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Language',
    },
    statusLabels: {
      LIVE: 'LIVE',
      'IN DEVELOPMENT': 'IN DEVELOPMENT',
      EXPERIMENT: 'EXPERIMENT',
    },
    common: {
      viewProduct: 'View Product →',
      viewBusiness: 'View Business →',
      visitProduct: 'Open Product',
      backToProducts: 'Back to Products',
      backToBusinesses: 'Back to Businesses',
      fiversEcosystem: 'Fivers Corp Lineup',
      focusAreas: 'Focus Areas',
      inquireAbout: 'Inquire about',
      getInTouch: 'Get in Touch →',
      aboutFivers: 'About Fivers',
      potentialFutureAreas: 'Development plan',
      exploreBusinessesArrow: 'Explore Businesses →',
      backToTop: 'Back to top',
    },
    productDetail: {
      overviewEyebrow: '01 · Product Overview',
      overviewTitle: 'Purpose & Scope',
      whatItIs: 'What It Is',
      problemAddressed: 'Problem Addressed',
      intendedFor: 'Intended Audience',
      whyItExists: 'Why It Exists',
      capabilitiesEyebrow: '02 · Capabilities',
      capabilitiesTitle: 'Core Capabilities',
      statusEyebrow: '03 · Maturity & Approach',
      statusTitle: 'Product Status & Availability',
      availabilityLabel: 'Current Availability',
      techEyebrow: 'Technology & Approach',
      techTitle: 'Product & Technical Direction',
      exploreTechCta: 'Explore Fivers Technology →',
      contextEyebrow: '04 · Fivers Corp Context',
      contextTitle: 'Role at Fivers Corp',
      contextFlow: ['Technology', 'Product', 'Daily Application', 'Measured Value'],
      relatedEyebrow: '05 · More Products',
      relatedTitle: 'Explore Other Fivers Products',
      snapshotsEyebrow: 'Product Snapshot',
      snapshotsTitle: 'Desktop & Mobile Interface',
      snapshotsSubtitle:
        'Preview desktop and mobile views before opening the product or getting in touch.',
      snapshotsPreviewBadge: 'Preview · Work in progress',
      snapshotsPreviewNote:
        'This product is still in development / exploration and has not been publicly launched.',
      snapshotsIllustrationLabel: 'Illustration preview',
      snapshotsLiveLabel: 'Live application screenshot',
      snapshotsDesktopTab: 'Desktop',
      snapshotsMobileTab: 'Mobile',
      snapshotsZoomHint: 'Click screen to enlarge',
      snapshotsCloseLightbox: 'Close preview (Esc)',
      snapshotsPrevious: 'Previous snapshot',
      snapshotsNext: 'Next snapshot',
      ctaHeadline: 'Interested in this product or collaborating with Fivers?',
      ctaPrimary: 'Contact Fivers →',
      ctaSecondary: 'All Products',
    },
    businessDetail: {
      overviewEyebrow: '01 · Overview',
      overviewTitle: 'Business Context',
      currentEyebrow: '02 · Current State',
      currentTitle: 'Current Activities & Operations',
      contextEyebrow: '03 · Company Perspective',
      contextTitle: 'Why This Real-World Context Matters',
      contextNote:
        'Fivers Corp remains a technology company. These family-run farms operate independently and serve as grounded field context — not our primary product.',
      opportunitiesEyebrow: '04 · Development Plan',
      opportunitiesBadge: 'Plan',
      opportunitiesTitle: 'Planned Technology Applications',
      opportunitiesDisclaimer:
        'Note: The items below are planned opportunities where software may help later — they are not currently automated systems.',
      otherBusinessTitle: 'Other Real-World Business Context',
      ctaHeadline: 'Exploring how software can support everyday operations.',
      ctaPrimary: 'Contact Fivers →',
      ctaSecondary: 'Explore Technology',
    },
    footer: {
      line1: 'Software & Applied AI.',
      line2: 'Digital Products Built in Brebes.',
      navigationTitle: 'Navigation',
      locationTitle: 'Location',
      region: 'Brebes, Central Java',
      country: 'Indonesia',
      copyright: '© 2026 Fivers Corp. All rights reserved.',
      tags: 'Software · Applied AI · Digital Products · Brebes, Indonesia',
      disclaimer:
        'Financial Risk Disclaimer: Experimental projects such as Forex Agent explore AI-assisted market research for internal study only. Financial markets carry significant risk of loss and nothing on this website constitutes financial or investment advice.',
    },
    seo: {
      '/': {
        title: 'Fivers Corp — Software, Applied AI & Digital Products',
        description:
          'Fivers Corp builds web software, applied AI workflows, and digital products from Brebes, Central Java, alongside real-world farm context.',
      },
      '/company': {
        title: 'Company Profile — About Fivers Corp in Brebes',
        description:
          'Learn about Fivers Corp, our location in Brebes, Central Java, our engineering focus, and how we test software and AI ideas.',
      },
      '/technology': {
        title: 'Technology & Applied AI — How Fivers Corp Works',
        description:
          'See how Fivers Corp applies AI, web software, automation, and data logging across products and Fivers Digital Office.',
      },
      '/products': {
        title: 'Digital Products & Experiments — Fivers Corp',
        description:
          'Browse live consumer products and internal experiments built at Fivers Corp, including Veluna, Financial Tracker, LinguaFlow, and Fivers Digital Office.',
      },
      '/businesses': {
        title: 'Real-World Businesses in Brebes — Fivers Corp',
        description:
          'Discover the family-run agriculture and layer poultry operations in Brebes, Central Java connected to Fivers Corp.',
      },
      '/contact': {
        title: 'Contact Us — Fivers Corp Products & Collaboration',
        description:
          'Send an inquiry to Fivers Corp regarding Veluna, Financial Tracker, software development, or potential collaboration.',
      },
    },
    home: {
      heroEyebrow: 'FIVERS CORP · BREBES, INDONESIA',
      heroTitleLead: 'Software & Applied AI',
      heroTitleAccent: 'for Digital Products.',
      heroSubtitle:
        'We build consumer web apps, internal automation tools, and applied AI workflows while staying connected to real operations in Brebes, Central Java.',
      heroPrimaryCta: 'Explore Technology →',
      heroSecondaryCta: 'Explore Products →',
      heroImageAlt:
        'Desktop interface of Financial Tracker, a live personal finance web application built by Fivers Corp',
      heroCaptionLeft: 'Software · Applied AI',
      overviewIndex: '01',
      overviewEyebrow: 'Overview',
      overviewTitle: 'What We Do',
      overviewSubtitle:
        'Fivers Corp combines software engineering, applied AI workflows, and digital product launches from a single focused studio.',
      overviewCards: {
        technology: {
          title: 'Technology',
          lead: 'Applied AI, software, and automation.',
          desc: 'Building web systems, internal workflows, and data tools that cut repetitive manual steps.',
          cta: 'Explore Technology →',
        },
        products: {
          title: 'Products',
          lead: 'Digital products and active experiments.',
          desc: 'Developing consumer web applications like Veluna and Financial Tracker alongside internal prototypes.',
          cta: 'Explore Products →',
        },
        businesses: {
          title: 'Businesses',
          lead: 'Agriculture and layer poultry in Brebes.',
          desc: 'Connected to family-run rice, red onion, and layer poultry operations in Brebes, Central Java.',
          cta: 'Explore Businesses →',
        },
      },
      philosophyEyebrow: 'Philosophy',
      philosophyTitle: 'Technology Should Be a Practical Work Tool.',
      philosophySubtitle:
        'We build technology not because it is trendy, but to save time, organize daily work, and ship reliable web tools.',
      leverageFlow: [
        {
          verb: 'EXPLORE',
          subject: 'Technology & AI',
          description:
            'Investigate web tooling, automation, and applied AI where they save real effort.',
        },
        {
          verb: 'BUILD',
          subject: 'Software & Products',
          description:
            'Turn focused ideas into working consumer web apps and internal workspaces.',
        },
        {
          verb: 'APPLY',
          subject: 'Daily Workflows',
          description:
            'Test tools on real scheduling, finance tracking, and team documentation needs.',
        },
        {
          verb: 'LEARN',
          subject: 'From Usage',
          description:
            'Observe what actually works cleanly without forcing extra steps on users.',
        },
        {
          verb: 'IMPROVE',
          subject: 'Iterate Steadily',
          description:
            'Refine product interfaces and underlying systems through measured updates.',
        },
      ],
      productsIndex: '02',
      productsEyebrow: 'Products',
      productsTitle: "What We're Building",
      productsSubtitle:
        'Live consumer web apps, internal workspace builds, and focused experiments.',
      productsViewAll: 'View All Products →',
      businessIndex: '03',
      businessEyebrow: 'Business Context',
      businessTitle: 'Connected to Operations in Brebes.',
      businessP1:
        'Alongside our software projects, Fivers Corp is connected to family-run agriculture and layer poultry operations in Brebes, Central Java.',
      businessP2:
        'These physical businesses give our team direct insight into everyday operational workflows and future recordkeeping needs.',
      closingHeadline: 'Build Focused Software. Solve Everyday Needs.',
      closingSubtext:
        'Reach out if you want to discuss our products, software engineering, or collaboration opportunities.',
      closingPrimaryCta: 'Get in Touch →',
      closingSecondaryCta: 'About Fivers',
    },
    company: {
      eyebrow: 'COMPANY',
      title: 'About Fivers Corp',
      subtitle:
        'A technology studio in Brebes, Central Java building web software, applied AI workflows, and digital products.',
      whoIndex: '01',
      whoEyebrow: 'Identity',
      whoTitle: 'Who We Are',
      whoParagraphs: [
        'Fivers Corp is a technology studio based in Brebes, Central Java, focused on building web software, applying AI to daily workflows, and shipping digital products for individual users and small operations.',
        'We prioritize clear interfaces and working prototypes over unnecessary complexity—launching consumer apps like Veluna and Financial Tracker while testing internal workflow tools.',
        'Alongside software development, we stay connected to family-run agriculture and layer poultry farms in Brebes, keeping our engineering work grounded in everyday operational realities.',
      ],
      metricsEyebrow: 'Studio Snapshot & Placeholders',
      metricsItems: [
        {
          label: 'Base Location',
          value: 'Brebes, Central Java',
          note: 'Software studio & physical family business context',
        },
        {
          label: 'Released Products',
          value: '2 Live Platforms',
          note: 'Veluna & Financial Tracker publicly accessible online',
        },
        {
          label: 'Client & User Outcomes',
          value: '[metric/outcome]',
          note: '[team size, active user count, or client project metrics to be added]',
          isPlaceholder: true,
        },
      ],
      coreLabel: 'CORE CAPABILITY',
      coreTitle: 'Software, Applied AI & Digital Products',
      coreDesc:
        'Web development, applied AI tooling, workflow automation, and digital product engineering sit at the center of our daily work.',
      extLabel: 'FIELD CONTEXT',
      extTitle: 'Agriculture & Layer Poultry in Brebes',
      extDesc:
        'Independent family farms in Brebes give us direct exposure to manual recordkeeping and future opportunities for simple software tools.',
      howIndex: '02',
      howEyebrow: 'Working Method',
      howTitle: 'How We Work',
      howSubtitle:
        'Small, iterative software cycles guided by human judgment and backed by AI-assisted research.',
      howMantraLead: 'Human-led. Technology-enabled.',
      howMantraAccent: 'AI-assisted.',
      workflowSteps: [
        {
          step: '01',
          title: 'Human Thinking',
          description:
            'Every build starts by checking whether a problem genuinely needs software or a simpler fix.',
        },
        {
          step: '02',
          title: 'Software Design',
          description:
            'Clean web architecture and readable interfaces form the base of every product we ship.',
        },
        {
          step: '03',
          title: 'AI & Automation',
          description:
            'Used to summarize research, reduce repetitive tasks, and speed up internal preparation.',
        },
        {
          step: '04',
          title: 'Small Experiments',
          description:
            'Focused prototypes validate workflows early before committing to large builds.',
        },
        {
          step: '05',
          title: 'Public Release',
          description:
            'Shipping real web products for users to open, test, and rely on directly.',
        },
        {
          step: '06',
          title: 'Feedback & Refinement',
          description:
            'Reviewing real usage to remove friction and improve clarity over time.',
        },
      ],
      capIndex: '03',
      capEyebrow: 'Capabilities',
      capTitle: 'Capabilities Behind Fivers',
      capSubtitle:
        'Seven areas supporting product engineering, media workflows, and operational exploration.',
      capabilities: [
        {
          number: '01',
          title: 'Technology & Digital Solutions',
          description:
            'Building web applications such as event invitation platforms, personal finance trackers, and internal tools for individual users and small teams.',
          scope: 'Software & infrastructure',
          icon: 'engineering',
        },
        {
          number: '02',
          title: 'AI & Digital Product',
          description:
            'Applying AI across product prototyping, research summaries, and lightweight user features.',
          scope: 'Applied AI & product engineering',
          icon: 'ai',
        },
        {
          number: '03',
          title: 'Commercial & Business Development',
          description:
            'Evaluating real-market demand and shaping straightforward pricing and distribution models.',
          scope: 'Strategy & market execution',
          icon: 'commercial',
        },
        {
          number: '04',
          title: 'Digital Media & Content Ventures',
          description:
            'Testing short-form content clipping and multi-channel digital publishing workflows.',
          scope: 'Media systems & content',
          icon: 'media',
        },
        {
          number: '05',
          title: 'Data & Business Intelligence',
          description:
            'Turning product logs and daily operational notes into clear summaries for better decisions.',
          scope: 'Analytics & decision support',
          icon: 'data',
        },
        {
          number: '06',
          title: 'Capital & Market Research',
          description:
            'Conducting internal market research, risk checklists, and exploratory financial study.',
          scope: 'Market research & analysis',
          icon: 'capital',
        },
        {
          number: '07',
          title: 'Venture & Innovation Studio',
          description:
            'Taking early concepts from initial prototype through testing into standalone web products.',
          scope: 'Concept to execution',
          icon: 'venture',
        },
      ],
      founderIndex: '04',
      founderEyebrow: 'Leadership',
      founderTitle: 'Founder',
      founderRole: 'Founder — [additional team names & roles]',
      founderP1:
        'Afif started Fivers Corp to build long-term skills in web software, applied AI, and digital products while staying connected to family operations in Brebes.',
      founderP2:
        'Instead of chasing hype, his focus stays on shipping working software, refining interfaces, and testing where technology genuinely saves time.',
      ctaHeadline: 'Explore our technology and digital products.',
      ctaPrimary: 'Explore Technology →',
      ctaSecondary: 'View Products',
    },
    technology: {
      eyebrow: 'TECHNOLOGY & SYSTEMS',
      title: 'Technology',
      subtitle:
        'How we apply web software, AI, automation, and data logging across digital products and internal operations.',
      coreIndex: '01',
      coreEyebrow: 'Capabilities',
      coreTitle: 'Four Core Areas',
      coreSubtitle:
        'Each focus area supports real product builds and clear operational habits.',
      exampleLabel: 'Use case',
      areas: [
        {
          number: '01',
          title: 'Applied AI',
          summary:
            'Using AI as an everyday work tool across product prototyping, internal summaries, and research.',
          points: [
            'Summarizing research notes and exploring new domains',
            'Qualitative and quantitative information review',
            'Automating repetitive drafting steps',
            'Rapid prototype iteration',
          ],
          example:
            'Summarizing research notes and drafting weekly briefs inside Fivers Digital Office.',
          icon: 'ai',
        },
        {
          number: '02',
          title: 'Software & Systems',
          summary:
            'Designing and engineering web platforms, consumer utilities, and maintainable internal apps.',
          points: [
            'Consumer-facing web platforms and daily tools',
            'Internal workspaces tailored to small teams',
            'Clean full-stack web architecture',
            'Accessible interfaces for mobile and desktop',
          ],
          example:
            'Built Veluna for digital wedding invitations and Financial Tracker for personal finance.',
          icon: 'software',
        },
        {
          number: '03',
          title: 'Automation',
          summary:
            'Reducing repetitive administrative steps so small teams can focus on product execution.',
          points: [
            'Streamlining recurring administrative updates',
            'Syncing data smoothly between internal tools',
            'Lightweight task and status notifications',
          ],
          example:
            '[use case example: automated sync from daily operational logs into weekly team summaries]',
          icon: 'automation',
        },
        {
          number: '04',
          title: 'Data & Intelligence',
          summary:
            'Turning scattered operational and spending records into clean summaries for decisions.',
          points: [
            'Consistent daily record-keeping habits',
            'Clear visibility into monthly cashflow and usage trends',
            'Decision views backed by real logs',
          ],
          example:
            'Categorizing monthly cashflow entries in Financial Tracker so spending patterns stay clear.',
          icon: 'data',
        },
      ],
      officeIndex: '02',
      officeEyebrow: 'Internal Workspace',
      officeTitle: 'Digital Office',
      officeSubtitle:
        'Testing software and AI workflows internally before releasing tools outward.',
      officeTag: 'Internal Platform',
      officeHeading: 'Fivers Digital Office',
      officeP1:
        'Fivers Digital Office is an internal workspace concept designed to coordinate research notes, product documentation, and daily tasks in one web environment.',
      officeP2:
        'Rather than adding enterprise bureaucracy, it keeps a small multi-project team organized and aligned.',
      officeFooter: 'Human-led · Technology-enabled · AI-assisted',
      officeVisitLabel: 'Open Fivers Digital Office',
      ctaHeadline: 'See what we are building with these capabilities.',
      ctaPrimary: 'Explore Products →',
      ctaSecondary: 'Contact Fivers',
    },
    products: {
      eyebrow: 'DIGITAL PRODUCTS & EXPERIMENTS',
      title: 'Products',
      subtitle:
        'Live consumer web apps, internal software builds, and experimental projects at Fivers Corp.',
      filterAll: 'All Products',
      filterLive: 'Live',
      filterDev: 'In Development',
      filterExp: 'Experiments',
      countAll: '6 products & experiments',
      countFiltered: 'items',
      liveHeading: 'Live',
      liveSub: 'Public consumer web apps',
      devHeading: 'In Development',
      devSub: 'Active internal & product builds',
      expHeading: 'Experiments',
      expSub: 'Media & market research tests',
      notInvestmentAdviceBadge: 'Not investment advice',
      forexShortDisclaimer:
        'Financial risk notice: experimental market research tool for internal study only; not investment advice.',
      items: PRODUCTS_DATA.en,
      ctaHeadline: 'Interested in collaborating on a product or experiment?',
      ctaPrimary: 'Get in Touch →',
      ctaSecondary: 'Explore Real Businesses',
    },
    businesses: {
      eyebrow: 'REAL-WORLD CONTEXT · BREBES, CENTRAL JAVA',
      title: 'Real Businesses.',
      secondaryTitle: 'Brebes Operations.',
      subtitle:
        'Family-run agriculture and layer poultry farming in Brebes, Central Java connected to Fivers Corp.',
      contextCallout:
        'These businesses operate independently in Brebes. We separate their manual day-to-day state today from our planned software improvements for the future.',
      currentFocusLabel: 'Current state',
      futureOpsLabel: 'Development plan',
      planBadge: 'Plan',
      cardFooter: 'Independent family operations · Brebes field context',
      items: BUSINESSES_DATA.en,
      ctaHeadline: 'Exploring where simple software can help daily operations.',
      ctaPrimary: 'Get in Touch →',
      ctaSecondary: 'About Fivers',
    },
    contact: {
      eyebrow: 'CONTACT',
      title: 'Contact Us',
      subtitle:
        'Send us a message regarding our products, software engineering, or collaboration ideas.',
      leftHeading: 'Start a conversation',
      leftDesc:
        'Reach out directly using the form for questions about Veluna, Financial Tracker, or software collaboration.',
      companyLabel: 'Company',
      locationLabel: 'Location',
      locationValue: 'Brebes, Central Java, Indonesia',
      directContactLabel: 'Official Contact',
      directContactValue: '[official email / WhatsApp contact]',
      focusLabel: 'Core Focus',
      focusValue: 'Web Software, Applied AI & Digital Products',
      successTitle: 'Message sent',
      successBodyPrefix: 'Thank you,',
      successBodyMiddle: 'Your inquiry regarding',
      successBodySuffix: 'has been delivered to Fivers Corp.',
      sendAnother: 'Send another message',
      nameLabel: 'Name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@organization.com',
      orgLabel: 'Company / Organization',
      orgPlaceholder: 'Optional',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Product or collaboration topic',
      messageLabel: 'Message',
      messagePlaceholder: 'Write your message or project inquiry...',
      requiredHintPrefix: 'Fields marked with',
      requiredHintSuffix: 'are required.',
      submitLabel: 'Send Message',
      sendingLabel: 'Sending...',
      submitErrorTitle: 'Unable to send message',
      submitErrorFallback:
        'The message could not be submitted right now. Please try again in a moment.',
      errors: {
        name: 'Please enter your name.',
        emailEmpty: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        subject: 'Please add a short subject.',
        message: 'Please enter a message (at least 10 characters).',
      },
    },
  },
  id: {
    nav: {
      home: 'Beranda',
      company: 'Perusahaan',
      technology: 'Teknologi',
      products: 'Produk',
      businesses: 'Bisnis',
      contact: 'Kontak',
      openMenu: 'Buka menu',
      closeMenu: 'Tutup menu',
      languageLabel: 'Bahasa',
    },
    statusLabels: {
      LIVE: 'AKTIF',
      'IN DEVELOPMENT': 'PENGEMBANGAN',
      EXPERIMENT: 'EKSPERIMEN',
    },
    common: {
      viewProduct: 'Lihat Produk →',
      viewBusiness: 'Lihat Bisnis →',
      visitProduct: 'Buka Produk',
      backToProducts: 'Kembali ke Produk',
      backToBusinesses: 'Kembali ke Bisnis',
      fiversEcosystem: 'Jajaran Produk Fivers',
      focusAreas: 'Fokus Utama',
      inquireAbout: 'Tanyakan tentang',
      getInTouch: 'Hubungi Kami →',
      aboutFivers: 'Tentang Fivers',
      potentialFutureAreas: 'Rencana pengembangan',
      exploreBusinessesArrow: 'Jelajahi Bisnis →',
      backToTop: 'Kembali ke atas',
    },
    productDetail: {
      overviewEyebrow: '01 · Ringkasan Produk',
      overviewTitle: 'Tujuan & Ruang Lingkup',
      whatItIs: 'Apa Produk Ini',
      problemAddressed: 'Masalah yang Ditangani',
      intendedFor: 'Target Pengguna',
      whyItExists: 'Alasan Pengembangan',
      capabilitiesEyebrow: '02 · Fitur Utama',
      capabilitiesTitle: 'Kemampuan Inti',
      statusEyebrow: '03 · Status & Pendekatan',
      statusTitle: 'Status Produk & Ketersediaan',
      availabilityLabel: 'Ketersediaan Saat Ini',
      techEyebrow: 'Teknologi & Pendekatan',
      techTitle: 'Arah Produk & Teknis',
      exploreTechCta: 'Jelajahi Teknologi Fivers →',
      contextEyebrow: '04 · Konteks Fivers Corp',
      contextTitle: 'Peran di Fivers Corp',
      contextFlow: ['Teknologi', 'Produk', 'Pemakaian Harian', 'Manfaat Nyata'],
      relatedEyebrow: '05 · Produk Lainnya',
      relatedTitle: 'Jelajahi Produk Fivers Lainnya',
      snapshotsEyebrow: 'Tampilan Produk',
      snapshotsTitle: 'Antarmuka Desktop & Mobile',
      snapshotsSubtitle:
        'Lihat tampilan aplikasi di desktop dan ponsel sebelum membuka tautan atau menghubungi kami.',
      snapshotsPreviewBadge: 'Preview · Masih dalam pengembangan',
      snapshotsPreviewNote:
        'Produk ini masih dalam tahap pengembangan atau uji coba dan belum dirilis ke publik.',
      snapshotsIllustrationLabel: 'Pratinjau ilustrasi',
      snapshotsLiveLabel: 'Screenshot aplikasi aktif',
      snapshotsDesktopTab: 'Desktop',
      snapshotsMobileTab: 'Mobile',
      snapshotsZoomHint: 'Klik layar untuk memperbesar',
      snapshotsCloseLightbox: 'Tutup pratinjau (Esc)',
      snapshotsPrevious: 'Tampilan sebelumnya',
      snapshotsNext: 'Tampilan berikutnya',
      ctaHeadline: 'Tertarik dengan produk ini atau ingin bekerja sama?',
      ctaPrimary: 'Hubungi Fivers →',
      ctaSecondary: 'Semua Produk',
    },
    businessDetail: {
      overviewEyebrow: '01 · Ringkasan',
      overviewTitle: 'Konteks Bisnis',
      currentEyebrow: '02 · Kondisi Saat Ini',
      currentTitle: 'Aktivitas & Operasional Saat Ini',
      contextEyebrow: '03 · Sudut Pandang Perusahaan',
      contextTitle: 'Mengapa Konteks Lapangan Ini Penting',
      contextNote:
        'Fivers Corp tetap berfokus pada pengembangan teknologi. Usaha keluarga ini berjalan mandiri sebagai konteks lapangan, bukan produk utama kami.',
      opportunitiesEyebrow: '04 · Rencana Pengembangan',
      opportunitiesBadge: 'Rencana',
      opportunitiesTitle: 'Rencana Penerapan Teknologi ke Depan',
      opportunitiesDisclaimer:
        'Catatan: Poin di bawah ini merupakan rencana pengembangan di masa depan, bukan klaim sistem otomatis yang sudah berjalan sekarang.',
      otherBusinessTitle: 'Konteks Usaha Lainnya',
      ctaHeadline: 'Menjajaki penerapan perangkat lunak untuk membantu kerja lapangan.',
      ctaPrimary: 'Hubungi Fivers →',
      ctaSecondary: 'Jelajahi Teknologi',
    },
    footer: {
      line1: 'Perangkat Lunak & AI Terapan.',
      line2: 'Produk Digital dari Brebes, Jawa Tengah.',
      navigationTitle: 'Navigasi',
      locationTitle: 'Lokasi',
      region: 'Brebes, Jawa Tengah',
      country: 'Indonesia',
      copyright: '© 2026 Fivers Corp. Seluruh hak cipta dilindungi.',
      tags: 'Perangkat Lunak · AI Terapan · Produk Digital · Brebes',
      disclaimer:
        'Penafian Risiko Finansial: Proyek eksperimen seperti Forex Agent meneliti rangkuman informasi pasar hanya untuk pembelajaran internal. Pasar keuangan memiliki risiko kerugian yang besar dan tidak ada informasi di situs ini yang merupakan saran keuangan maupun saran investasi.',
    },
    seo: {
      '/': {
        title: 'Fivers Corp — Perangkat Lunak, AI Terapan & Produk Digital',
        description:
          'Fivers Corp mengembangkan perangkat lunak web, AI terapan, dan produk digital di Brebes, Jawa Tengah, sembari terhubung dengan usaha keluarga di lapangan.',
      },
      '/company': {
        title: 'Tentang Perusahaan — Profil Fivers Corp di Brebes',
        description:
          'Kenali Fivers Corp di Brebes, Jawa Tengah, fokus rekayasa perangkat lunak kami, dan cara tim membangun produk digital.',
      },
      '/technology': {
        title: 'Teknologi & AI Terapan — Cara Kerja Fivers Corp',
        description:
          'Lihat penerapan AI terapan, perangkat lunak web, otomasi, dan pencatatan data di Fivers Corp serta Fivers Digital Office.',
      },
      '/products': {
        title: 'Produk Digital & Eksperimen — Fivers Corp',
        description:
          'Jelajahi produk digital aktif dan eksperimen Fivers Corp seperti Veluna, Financial Tracker, LinguaFlow, dan Fivers Digital Office.',
      },
      '/businesses': {
        title: 'Usaha Nyata di Brebes — Pertanian & Ayam Petelur | Fivers Corp',
        description:
          'Profil usaha pertanian dan peternakan ayam petelur keluarga di Brebes, Jawa Tengah yang terhubung dengan Fivers Corp.',
      },
      '/contact': {
        title: 'Hubungi Kami — Fivers Corp Brebes',
        description:
          'Kirim pesan ke tim Fivers Corp untuk pertanyaan seputar Veluna, Financial Tracker, pengembangan perangkat lunak, atau kerja sama.',
      },
    },
    home: {
      heroEyebrow: 'FIVERS CORP · BREBES, INDONESIA',
      heroTitleLead: 'Perangkat Lunak & AI Terapan',
      heroTitleAccent: 'untuk Produk Digital.',
      heroSubtitle:
        'Kami membangun aplikasi web konsumen, alat bantu kerja internal, dan alur AI terapan dari Brebes, Jawa Tengah.',
      heroPrimaryCta: 'Jelajahi Teknologi →',
      heroSecondaryCta: 'Jelajahi Produk →',
      heroImageAlt:
        'Tampilan antarmuka desktop Financial Tracker, aplikasi web pencatatan keuangan pribadi buatan Fivers Corp',
      heroCaptionLeft: 'Perangkat Lunak · AI Terapan',
      overviewIndex: '01',
      overviewEyebrow: 'Ringkasan',
      overviewTitle: 'Apa yang Kami Kerjakan',
      overviewSubtitle:
        'Fivers Corp memadukan pengembangan perangkat lunak, AI terapan, dan peluncuran produk digital.',
      overviewCards: {
        technology: {
          title: 'Teknologi',
          lead: 'AI terapan, perangkat lunak, dan otomasi.',
          desc: 'Membangun aplikasi web, alat bantu kerja internal, dan alur data yang memangkas pekerjaan berulang.',
          cta: 'Jelajahi Teknologi →',
        },
        products: {
          title: 'Produk',
          lead: 'Produk digital aktif dan uji coba terarah.',
          desc: 'Mengembangkan aplikasi web seperti Veluna dan Financial Tracker serta beberapa prototipe internal.',
          cta: 'Jelajahi Produk →',
        },
        businesses: {
          title: 'Bisnis',
          lead: 'Pertanian dan ayam petelur di Brebes.',
          desc: 'Terhubung dengan usaha tani padi, bawang merah, dan peternakan ayam petelur milik keluarga di Brebes.',
          cta: 'Jelajahi Bisnis →',
        },
      },
      philosophyEyebrow: 'Prinsip Kerja',
      philosophyTitle: 'Teknologi Harus Menjadi Alat Bantu Kerja yang Nyata.',
      philosophySubtitle:
        'Kami membangun teknologi bukan sekadar mengikuti tren, melainkan untuk menghemat waktu, merapikan catatan, dan melahirkan produk yang langsung berguna.',
      leverageFlow: [
        {
          verb: 'EKSPLORASI',
          subject: 'Teknologi & AI',
          description:
            'Meneliti perangkat web, otomasi, dan kemampuan AI pada pekerjaan yang memakan waktu.',
        },
        {
          verb: 'BANGUN',
          subject: 'Aplikasi & Produk',
          description:
            'Mengubah ide terarah menjadi aplikasi web konsumen dan ruang kerja internal.',
        },
        {
          verb: 'TERAPKAN',
          subject: 'Alur Kerja Harian',
          description:
            'Menguji aplikasi pada kebutuhan acara, catatan kas, dan dokumentasi tim.',
        },
        {
          verb: 'PELAJARI',
          subject: 'Dari Pemakaian',
          description:
            'Mengamati fitur apa yang benar-benar membantu tanpa menambah kerumitan pengguna.',
        },
        {
          verb: 'PERBAIKI',
          subject: 'Pembaruan Bertahap',
          description:
            'Menyempurnakan antarmuka dan sistem secara berkala berdasarkan temuan nyata.',
        },
      ],
      productsIndex: '02',
      productsEyebrow: 'Produk',
      productsTitle: 'Apa yang Sedang Kami Bangun',
      productsSubtitle:
        'Produk digital aktif, perangkat kerja internal, dan proyek eksperimen.',
      productsViewAll: 'Lihat Semua Produk →',
      businessIndex: '03',
      businessEyebrow: 'Konteks Bisnis',
      businessTitle: 'Terhubung dengan Usaha di Brebes.',
      businessP1:
        'Di samping proyek perangkat lunak, Fivers Corp terhubung dengan usaha keluarga di bidang pertanian dan peternakan ayam petelur di Brebes, Jawa Tengah.',
      businessP2:
        'Usaha lapangan ini memberi gambaran langsung mengenai cara kerja manual dan peluang pencatatan digital di masa depan.',
      closingHeadline: 'Membangun Perangkat Lunak untuk Kebutuhan Sehari-hari.',
      closingSubtext:
        'Hubungi kami bila Anda ingin berdiskusi tentang produk digital, perangkat lunak, atau peluang kerja sama.',
      closingPrimaryCta: 'Hubungi Kami →',
      closingSecondaryCta: 'Tentang Fivers',
    },
    company: {
      eyebrow: 'PERUSAHAAN',
      title: 'Tentang Fivers Corp',
      subtitle:
        'Studio teknologi di Brebes, Jawa Tengah yang membangun perangkat lunak web, AI terapan, dan produk digital.',
      whoIndex: '01',
      whoEyebrow: 'Profil Singkat',
      whoTitle: 'Siapa Kami',
      whoParagraphs: [
        'Fivers Corp adalah perusahaan rintisan teknologi yang berbasis di Brebes, Jawa Tengah, dengan fokus pada pengembangan perangkat lunak web, penerapan AI dalam alur kerja, dan pembuatan produk digital bagi pengguna individu maupun tim kecil.',
        'Kami mengutamakan antarmuka yang bersih dan produk yang benar-benar bisa langsung dipakai—seperti Veluna untuk undangan digital dan Financial Tracker untuk pencatatan keuangan pribadi.',
        'Di luar pekerjaan perangkat lunak, kami tetap terhubung dengan usaha pertanian dan peternakan ayam petelur keluarga di Brebes sebagai pijakan agar teknologi yang dibuat selalu relevan dengan kebutuhan lapangan.',
      ],
      metricsEyebrow: 'Ringkasan Studio & Placeholder Data',
      metricsItems: [
        {
          label: 'Lokasi Operasional',
          value: 'Brebes, Jawa Tengah',
          note: 'Basis pengembangan software dan usaha lapangan keluarga',
        },
        {
          label: 'Produk Dirilis',
          value: '2 Aplikasi Aktif',
          note: 'Veluna dan Financial Tracker dapat diakses online',
        },
        {
          label: 'Hasil & Klien',
          value: '[angka/hasil]',
          note: '[jumlah pengguna aktif, proyek klien, atau capaian bisnis diisi setelah data resmi tersedia]',
          isPlaceholder: true,
        },
      ],
      coreLabel: 'FOKUS UTAMA',
      coreTitle: 'Perangkat Lunak, AI Terapan & Produk Digital',
      coreDesc:
        'Rekayasa web, perangkat AI terapan, otomasi tugas, dan pengembangan produk digital menjadi pekerjaan harian tim kami.',
      extLabel: 'KONTEKS LAPANGAN',
      extTitle: 'Pertanian & Ayam Petelur di Brebes',
      extDesc:
        'Usaha keluarga di Brebes memberi contoh nyata proses pencatatan manual dan rencana pengembangan aplikasi sederhana di masa depan.',
      howIndex: '02',
      howEyebrow: 'Cara Kerja',
      howTitle: 'Cara Kami Bekerja',
      howSubtitle:
        'Siklus pengembangan perangkat lunak yang ringkas, dipandu pertimbangan manusia dan dibantu AI untuk riset.',
      howMantraLead: 'Dipimpin manusia. Didukung teknologi.',
      howMantraAccent: 'Dibantu AI.',
      workflowSteps: [
        {
          step: '01',
          title: 'Pemikiran Manusia',
          description:
            'Setiap pengerjaan dimulai dengan memastikan apakah suatu masalah memang butuh perangkat lunak atau cukup solusi sederhana.',
        },
        {
          step: '02',
          title: 'Desain Perangkat Lunak',
          description:
            'Arsitektur web yang rapi dan antarmuka yang mudah dibaca menjadi dasar setiap produk.',
        },
        {
          step: '03',
          title: 'AI & Otomasi',
          description:
            'Dipakai untuk merangkum bahan riset, mengurangi tugas berulang, dan mempercepat penyiapan materi.',
        },
        {
          step: '04',
          title: 'Uji Coba Terarah',
          description:
            'Prototipe kecil menguji alur kerja lebih awal sebelum membangun fitur yang lebih besar.',
        },
        {
          step: '05',
          title: 'Peluncuran Nyata',
          description:
            'Merilis aplikasi web agar langsung bisa dibuka, dicoba, dan dipakai oleh pengguna.',
        },
        {
          step: '06',
          title: 'Evaluasi & Pembaruan',
          description:
            'Mengamati pemakaian nyata untuk memangkas hambatan dan memperbaiki kejelasan fitur.',
        },
      ],
      capIndex: '03',
      capEyebrow: 'Bidang Kerja',
      capTitle: 'Kapabilitas di Balik Fivers',
      capSubtitle:
        'Tujuh bidang kerja yang mendukung pembuatan aplikasi, konten media, dan analisis operasional.',
      capabilities: [
        {
          number: '01',
          title: 'Technology & Digital Solutions',
          description:
            'Membangun aplikasi web seperti platform undangan acara, pencatat keuangan pribadi, dan alat kerja internal untuk pengguna individu maupun tim kecil.',
          scope: 'Perangkat lunak & infrastruktur',
          icon: 'engineering',
        },
        {
          number: '02',
          title: 'AI & Digital Product',
          description:
            'Menerapkan AI pada pembuatan prototipe produk, rangkuman riset, dan fitur bantu pengguna.',
          scope: 'AI terapan & produk digital',
          icon: 'ai',
        },
        {
          number: '03',
          title: 'Commercial & Business Development',
          description:
            'Menilai kebutuhan pasar nyata dan menyusun skema layanan yang masuk akal bagi pengguna.',
          scope: 'Strategi & pengembangan pasar',
          icon: 'commercial',
        },
        {
          number: '04',
          title: 'Digital Media & Content Ventures',
          description:
            'Menguji alur pemotongan video pendek dan penyiapan konten untuk berbagai kanal digital.',
          scope: 'Sistem media & konten',
          icon: 'media',
        },
        {
          number: '05',
          title: 'Data & Business Intelligence',
          description:
            'Mengolah catatan produk dan aktivitas harian menjadi ringkasan angka yang mudah dibaca.',
          scope: 'Analitik & pelaporan',
          icon: 'data',
        },
        {
          number: '06',
          title: 'Capital & Market Research',
          description:
            'Menjalankan studi pasar internal, daftar periksa risiko, dan analisis ekonomi secara hati-hati.',
          scope: 'Riset pasar & analisis',
          icon: 'capital',
        },
        {
          number: '07',
          title: 'Venture & Innovation Studio',
          description:
            'Membawa ide awal dari purwarupa hingga pengujian lapangan menjadi aplikasi web mandiri.',
          scope: 'Konsep ke peluncuran',
          icon: 'venture',
        },
      ],
      founderIndex: '04',
      founderEyebrow: 'Tim & Kepemimpinan',
      founderTitle: 'Pendiri',
      founderRole: 'Pendiri — [nama tim & jabatan lain bila ada]',
      founderP1:
        'Afif mendirikan Fivers Corp di Brebes untuk membangun kemampuan jangka panjang di perangkat lunak web, AI terapan, dan produk digital.',
      founderP2:
        'Alih-alih mengejar tren sesaat, ia berfokus pada pengiriman produk yang benar-benar bisa dipakai dan terus menyempurnakan kualitas antarmukanya.',
      ctaHeadline: 'Jelajahi teknologi dan produk digital kami.',
      ctaPrimary: 'Jelajahi Teknologi →',
      ctaSecondary: 'Lihat Produk',
    },
    technology: {
      eyebrow: 'TEKNOLOGI & SISTEM',
      title: 'Teknologi',
      subtitle:
        'Cara kami menerapkan perangkat lunak web, AI, otomasi, dan pencatatan data di produk digital serta kerja internal.',
      coreIndex: '01',
      coreEyebrow: 'Fokus Teknologi',
      coreTitle: 'Empat Blok Layanan Utama',
      coreSubtitle:
        'Setiap blok mendukung pembuatan aplikasi nyata dan kebiasaan kerja yang rapi.',
      exampleLabel: 'Contoh penggunaan',
      areas: [
        {
          number: '01',
          title: 'AI Terapan',
          summary:
            'Memanfaatkan kecerdasan buatan sebagai alat bantu kerja dalam pembuatan produk, alur kerja internal, dan analisis.',
          points: [
            'Merangkum riset dan menjajaki bidang baru',
            'Analisis informasi kualitatif dan kuantitatif',
            'Otomasi penyiapan draf tugas berulang',
            'Pembuatan purwarupa produk secara cepat',
          ],
          example:
            'Merangkum catatan riset pasar dan menyusun ringkasan mingguan di Fivers Digital Office.',
          icon: 'ai',
        },
        {
          number: '02',
          title: 'Perangkat Lunak & Sistem',
          summary:
            'Merancang dan membangun aplikasi web konsumen, platform acara, dan perangkat kerja internal.',
          points: [
            'Aplikasi web konsumen untuk kebutuhan harian',
            'Alat bantu internal sesuai alur kerja tim kecil',
            'Arsitektur web full-stack yang mudah dirawat',
            'Antarmuka bersih untuk ponsel dan desktop',
          ],
          example:
            'Membangun Veluna untuk undangan digital dan Financial Tracker untuk pencatatan kas pribadi.',
          icon: 'software',
        },
        {
          number: '03',
          title: 'Otomasi',
          summary:
            'Mengurangi pekerjaan administratif yang berulang agar tim kecil bisa fokus menyelesaikan produk.',
          points: [
            'Penyederhanaan pembaruan administrasi rutin',
            'Menghubungkan catatan data antarperangkat internal',
            'Alur pemberitahuan dan koordinasi tugas ringan',
          ],
          example:
            '[contoh kasus: sinkronisasi rekap catatan harian operasional ke ringkasan mingguan otomatis]',
          icon: 'automation',
        },
        {
          number: '04',
          title: 'Data & Inteligensi',
          summary:
            'Mengubah catatan aktivitas produk dan keuangan menjadi ringkasan angka yang jelas untuk keputusan.',
          points: [
            'Kebiasaan pencatatan dan pelaporan harian',
            'Gambaran jelas atas pola arus kas dan pemakaian fitur',
            'Dasbor keputusan berbasis catatan nyata',
          ],
          example:
            'Mengelompokkan pemasukan dan pengeluaran bulanan di Financial Tracker agar pola belanja mudah dibaca.',
          icon: 'data',
        },
      ],
      officeIndex: '02',
      officeEyebrow: 'Ruang Kerja Internal',
      officeTitle: 'Digital Office',
      officeSubtitle:
        'Menguji perangkat lunak dan alur AI secara internal sebelum ditawarkan keluar.',
      officeTag: 'Platform Internal',
      officeHeading: 'Fivers Digital Office',
      officeP1:
        'Fivers Digital Office adalah ruang kerja web internal untuk menyatukan catatan riset, dokumentasi produk, dan koordinasi tugas harian tim.',
      officeP2:
        'Tanpa kerumitan sistem perusahaan besar, aplikasi ini menjaga tim kecil tetap rapi dan selaras.',
      officeFooter: 'Dipimpin manusia · Didukung teknologi · Dibantu AI',
      officeVisitLabel: 'Buka Fivers Digital Office',
      ctaHeadline: 'Lihat aplikasi yang sedang kami bangun.',
      ctaPrimary: 'Jelajahi Produk →',
      ctaSecondary: 'Hubungi Fivers',
    },
    products: {
      eyebrow: 'PRODUK DIGITAL & EKSPERIMEN',
      title: 'Produk',
      subtitle:
        'Aplikasi web aktif, perangkat kerja internal, dan eksperimen di Fivers Corp.',
      filterAll: 'Semua Produk',
      filterLive: 'Aktif',
      filterDev: 'Pengembangan',
      filterExp: 'Eksperimen',
      countAll: '6 produk & eksperimen',
      countFiltered: 'item',
      liveHeading: 'Aktif (Live)',
      liveSub: 'Aplikasi web yang sudah bisa digunakan',
      devHeading: 'Dalam Pengembangan',
      devSub: 'Produk & alat internal yang sedang dibangun',
      expHeading: 'Eksperimen',
      expSub: 'Uji coba media & riset pasar internal',
      notInvestmentAdviceBadge: 'Bukan saran investasi',
      forexShortDisclaimer:
        'Peringatan risiko finansial: alat riset pasar eksperimental hanya untuk studi internal; bukan saran investasi.',
      items: PRODUCTS_DATA.id,
      ctaHeadline: 'Tertarik bekerja sama pada produk atau eksperimen kami?',
      ctaPrimary: 'Hubungi Kami →',
      ctaSecondary: 'Jelajahi Bisnis Nyata',
    },
    businesses: {
      eyebrow: 'KONTEKS LAPANGAN · BREBES, JAWA TENGAH',
      title: 'Bisnis Nyata.',
      secondaryTitle: 'Operasional di Brebes.',
      subtitle:
        'Usaha pertanian dan peternakan ayam petelur milik keluarga di Brebes, Jawa Tengah yang terhubung dengan Fivers Corp.',
      contextCallout:
        'Usaha ini berjalan mandiri secara langsung di Brebes. Kami memisahkan kondisi operasional manual saat ini dari rencana pengembangan digital ke depan.',
      currentFocusLabel: 'Kondisi saat ini',
      futureOpsLabel: 'Rencana pengembangan',
      planBadge: 'Rencana',
      cardFooter: 'Usaha keluarga mandiri · Konteks lapangan Brebes',
      items: BUSINESSES_DATA.id,
      ctaHeadline: 'Menjajaki peran perangkat lunak sederhana bagi kerja lapangan.',
      ctaPrimary: 'Hubungi Kami →',
      ctaSecondary: 'Tentang Fivers',
    },
    contact: {
      eyebrow: 'KONTAK',
      title: 'Hubungi Kami',
      subtitle:
        'Kirim pesan untuk pertanyaan produk, kerja sama perangkat lunak, atau diskusi proyek bersama tim Fivers Corp.',
      leftHeading: 'Kirim pertanyaan atau ajakan kerja sama',
      leftDesc:
        'Gunakan formulir di samping untuk menghubungi tim Fivers Corp seputar Veluna, Financial Tracker, atau pengembangan aplikasi web.',
      companyLabel: 'Perusahaan',
      locationLabel: 'Lokasi',
      locationValue: 'Brebes, Jawa Tengah, Indonesia',
      directContactLabel: 'Kontak Resmi',
      directContactValue: '[email resmi / nomor WhatsApp perusahaan]',
      focusLabel: 'Fokus Utama',
      focusValue: 'Perangkat Lunak Web, AI Terapan & Produk Digital',
      successTitle: 'Pesan terkirim',
      successBodyPrefix: 'Terima kasih,',
      successBodyMiddle: 'Pesan Anda mengenai',
      successBodySuffix: 'sudah berhasil dikirim ke tim Fivers Corp.',
      sendAnother: 'Kirim pesan lain',
      nameLabel: 'Nama',
      namePlaceholder: 'Nama lengkap Anda',
      emailLabel: 'Email',
      emailPlaceholder: 'anda@organisasi.com',
      orgLabel: 'Perusahaan / Organisasi',
      orgPlaceholder: 'Opsional',
      subjectLabel: 'Subjek',
      subjectPlaceholder: 'Topik produk atau kerja sama',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Tulis pertanyaan atau ide kerja sama Anda...',
      requiredHintPrefix: 'Kolom bertanda',
      requiredHintSuffix: 'wajib diisi.',
      submitLabel: 'Kirim Pesan',
      sendingLabel: 'Mengirim...',
      submitErrorTitle: 'Pesan gagal dikirim',
      submitErrorFallback:
        'Terjadi kendala saat mengirim pesan. Mohon periksa isian Anda dan coba beberapa saat lagi.',
      errors: {
        name: 'Mohon masukkan nama Anda.',
        emailEmpty: 'Mohon masukkan alamat email Anda.',
        emailInvalid: 'Mohon masukkan alamat email yang valid.',
        subject: 'Mohon isi subjek singkat.',
        message: 'Mohon tulis pesan minimal 10 karakter.',
      },
    },
  },
};
