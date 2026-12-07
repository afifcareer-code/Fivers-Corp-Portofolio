import { Language } from '@/context/LanguageContext';
import {
  Capability,
  LeverageStep,
  ProductItem,
  ProductSlug,
  ProductSnapshotItem,
  RealBusiness,
  TechnologyArea,
  WorkflowStep,
} from '@/types';

export const FIVERS_IMAGES = {
  heroShowcase: '/images/products/financial-tracker/desktop-1.webp',
  heroTechCore: '/images/products/financial-tracker/desktop-1.webp',
  onionBrebes: '/images/business_onion_brebes_1795654591854.jpg',
  layerChicken: '/images/business_layer_chicken_1795654591768.jpg',
  digitalOffice: '/images/tech_digital_office_1795654591568.jpg',
  founderPortrait:
    '/assets/aistudio/WhatsApp_Image_2026-06-22_at_15.44.13_18ea9c48.jpeg',
} as const;

export const PRODUCT_SNAPSHOTS: Record<ProductSlug, ProductSnapshotItem[]> = {
  veluna: [
    {
      type: 'desktop',
      src: '/images/products/veluna/desktop-1.webp',
      caption: 'Landing overview & wedding invitation experience',
      captionId: 'Halaman utama & ringkasan undangan digital',
    },
    {
      type: 'mobile',
      src: '/images/products/veluna/mobile-1.webp',
      caption: 'Mobile landing & invitation preview',
      captionId: 'Tampilan mobile halaman utama & pratinjau undangan',
    },
    {
      type: 'desktop',
      src: '/images/products/veluna/desktop-2.webp',
      caption: 'Design catalog with theme & style filters',
      captionId: 'Katalog desain dengan filter tema & gaya',
    },
    {
      type: 'mobile',
      src: '/images/products/veluna/mobile-2.webp',
      caption: 'Mobile design catalog & category filters',
      captionId: 'Katalog desain & filter kategori di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/veluna/desktop-3.webp',
      caption: 'Theme detail & curated color palette',
      captionId: 'Detail tema & palet warna pilihan',
    },
    {
      type: 'mobile',
      src: '/images/products/veluna/mobile-3.webp',
      caption: 'Mobile theme preview & palette selection',
      captionId: 'Pratinjau detail tema & pilihan warna di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/veluna/desktop-4.webp',
      caption: 'Veluna Atelier Workspace sign-in portal',
      captionId: 'Portal masuk Veluna Atelier Workspace',
    },
    {
      type: 'mobile',
      src: '/images/products/veluna/mobile-4.webp',
      caption: 'Mobile workspace sign-in screen',
      captionId: 'Layar masuk workspace versi ponsel',
    },
  ],
  'financial-tracker': [
    {
      type: 'desktop',
      src: '/images/products/financial-tracker/desktop-1.webp',
      caption: 'Financial Tracker overview & personal cashflow control',
      captionId: 'Financial Tracker: ringkasan & kendali arus kas pribadi',
    },
    {
      type: 'mobile',
      src: '/images/products/financial-tracker/mobile-1.webp',
      caption: 'Financial Tracker mobile overview & key features',
      captionId: 'Financial Tracker: tampilan mobile ringkasan & fitur utama',
    },
    {
      type: 'desktop',
      src: '/images/products/financial-tracker/desktop-2.webp',
      caption: 'Financial Tracker subscription plans & feature access',
      captionId: 'Financial Tracker: paket langganan & akses fitur lengkap',
    },
    {
      type: 'mobile',
      src: '/images/products/financial-tracker/mobile-2.webp',
      caption: 'Financial Tracker mobile subscription plans view',
      captionId: 'Financial Tracker: perbandingan paket langganan di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/financial-tracker/desktop-3.webp',
      caption: 'Financial Tracker sign-in & account access',
      captionId: 'Financial Tracker: halaman masuk & ringkasan akun',
    },
    {
      type: 'mobile',
      src: '/images/products/financial-tracker/mobile-3.webp',
      caption: 'Financial Tracker mobile sign-in screen',
      captionId: 'Financial Tracker: layar masuk aplikasi versi ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/financial-tracker/desktop-4.webp',
      caption: 'Financial Tracker onboarding & account registration',
      captionId: 'Financial Tracker: alur pendaftaran akun & mulai cepat',
    },
    {
      type: 'mobile',
      src: '/images/products/financial-tracker/mobile-4.webp',
      caption: 'Financial Tracker mobile registration form',
      captionId: 'Financial Tracker: formulir pendaftaran akun di ponsel',
    },
  ],
  'fivers-digital-office': [
    {
      type: 'desktop',
      src: '/images/products/fivers-digital-office/desktop-1.webp',
      caption: 'Internal workspace overview',
      captionId: 'Ringkasan ruang kerja internal',
    },
    {
      type: 'mobile',
      src: '/images/products/fivers-digital-office/mobile-1.webp',
      caption: 'Mobile workspace overview',
      captionId: 'Ringkasan ruang kerja di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/fivers-digital-office/desktop-2.webp',
      caption: 'Operational notes & documentation',
      captionId: 'Catatan operasional & dokumentasi',
    },
    {
      type: 'mobile',
      src: '/images/products/fivers-digital-office/mobile-2.webp',
      caption: 'Mobile documentation view',
      captionId: 'Tampilan dokumentasi di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/fivers-digital-office/desktop-3.webp',
      caption: 'AI-assisted workflow coordination',
      captionId: 'Koordinasi alur kerja berbantuan AI',
    },
    {
      type: 'mobile',
      src: '/images/products/fivers-digital-office/mobile-3.webp',
      caption: 'Mobile workflow coordination view',
      captionId: 'Koordinasi alur kerja di ponsel',
    },
  ],
  linguaflow: [
    {
      type: 'desktop',
      src: '/images/products/linguaflow/desktop-1.webp',
      caption: 'Contextual study session workspace',
      captionId: 'Sesi belajar kontekstual',
    },
    {
      type: 'mobile',
      src: '/images/products/linguaflow/mobile-1.webp',
      caption: 'Mobile contextual study session',
      captionId: 'Sesi belajar kontekstual di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/linguaflow/desktop-2.webp',
      caption: 'Vocabulary & phrase review workflow',
      captionId: 'Latihan kosakata & frasa sehari-hari',
    },
    {
      type: 'mobile',
      src: '/images/products/linguaflow/mobile-2.webp',
      caption: 'Mobile vocabulary review card',
      captionId: 'Kartu latihan kosakata di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/linguaflow/desktop-3.webp',
      caption: 'Comprehension progress overview',
      captionId: 'Ringkasan progres pemahaman',
    },
    {
      type: 'mobile',
      src: '/images/products/linguaflow/mobile-3.webp',
      caption: 'Mobile progress overview',
      captionId: 'Ringkasan progres di ponsel',
    },
  ],
  fiveclip: [
    {
      type: 'desktop',
      src: '/images/products/fiveclip/desktop-1.webp',
      caption: 'Media segmentation & timeline workspace',
      captionId: 'Ruang kerja segmentasi & linimasa media',
    },
    {
      type: 'mobile',
      src: '/images/products/fiveclip/mobile-1.webp',
      caption: 'Mobile clip review queue',
      captionId: 'Antrean tinjauan klip di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/fiveclip/desktop-2.webp',
      caption: 'AI-assisted highlight selection',
      captionId: 'Pemilihan bagian utama berbantuan AI',
    },
    {
      type: 'mobile',
      src: '/images/products/fiveclip/mobile-2.webp',
      caption: 'Mobile highlight preview',
      captionId: 'Pratinjau potongan klip di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/fiveclip/desktop-3.webp',
      caption: 'Multi-format publishing preparation',
      captionId: 'Persiapan publikasi multi-format',
    },
    {
      type: 'mobile',
      src: '/images/products/fiveclip/mobile-3.webp',
      caption: 'Mobile publishing status view',
      captionId: 'Status publikasi multi-format di ponsel',
    },
  ],
  'forex-agent': [
    {
      type: 'desktop',
      src: '/images/products/forex-agent/desktop-1.webp',
      caption: 'Market context synthesis workspace',
      captionId: 'Ruang kerja rangkuman konteks pasar',
    },
    {
      type: 'mobile',
      src: '/images/products/forex-agent/mobile-1.webp',
      caption: 'Mobile market context summary',
      captionId: 'Ringkasan konteks pasar di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/forex-agent/desktop-2.webp',
      caption: 'Analytical research checklist',
      captionId: 'Daftar periksa riset analitis',
    },
    {
      type: 'mobile',
      src: '/images/products/forex-agent/mobile-2.webp',
      caption: 'Mobile research checklist view',
      captionId: 'Tampilan daftar periksa riset di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/forex-agent/desktop-3.webp',
      caption: 'Macroeconomic & session notes',
      captionId: 'Catatan makroekonomi & sesi pasar',
    },
    {
      type: 'mobile',
      src: '/images/products/forex-agent/mobile-3.webp',
      caption: 'Mobile session notes',
      captionId: 'Catatan sesi pasar di ponsel',
    },
  ],
};

export const PRODUCTS_DATA: Record<Language, ProductItem[]> = {
  en: [
    {
      id: 'veluna',
      slug: 'veluna',
      route: '/products/veluna',
      name: 'Veluna',
      subtitle: 'Digital Wedding & Event Platform',
      positioning:
        'Web-based digital wedding invitations and guest experience coordination built for modern celebrations.',
      description:
        'A web platform for creating digital wedding invitations and managing guest RSVPs through one mobile-friendly link.',
      focusArea: 'Digital Products & Consumer Software',
      status: 'LIVE',
      category: 'Event Platform',
      icon: 'veluna',
      highlights: [
        'Clean digital wedding invitations',
        'RSVP and guest attendance coordination',
        'Responsive editorial layout across devices',
      ],
      overview: {
        whatItIs:
          'Veluna is a live consumer web platform built by Fivers Corp for publishing digital wedding invitations and organizing guest information in one accessible link.',
        problemAddressed:
          'Printed invitations and scattered chat messages make it difficult to share schedule updates, venue directions, and track guest attendance on mobile devices.',
        intendedFor:
          'Couples, families, and event hosts looking for a clean, mobile-friendly digital invitation and guest coordination tool.',
        whyItExists:
          'To provide a clear digital alternative to static flyers and fragmented event messaging.',
      },
      capabilities: [
        {
          title: 'Digital Invitation Presentation',
          description:
            'Presents couple stories, event schedules, and venue details in a clean mobile-first layout.',
        },
        {
          title: 'RSVP & Guest Coordination',
          description:
            'Collects attendance responses so hosts can organize guest counts without manual spreadsheets.',
        },
        {
          title: 'Shareable Web Delivery',
          description:
            'Delivers invitations via standard web links that open cleanly across smartphones and desktop browsers.',
        },
      ],
      statusDetail: {
        summary:
          'Veluna is an active, live digital platform within the Fivers Corp product portfolio.',
        availability:
          'Available as a live Fivers Corp product. Reach out through our Contact page for inquiries or collaboration.',
      },
      technologyApproach: {
        summary:
          'Built with responsive web architecture prioritizing fast mobile loading, readable typography, and direct guest interactions without requiring guests to install an app.',
        relatedCapabilityLabel: 'Software & Systems',
      },
      productContext:
        'Veluna demonstrates how Fivers applies software engineering and editorial design to everyday social milestones.',
      relatedIds: ['financial-tracker', 'linguaflow', 'fiveclip'],
      seo: {
        title: 'Veluna — Digital Wedding & Event Platform | Fivers Corp',
        description:
          'Veluna is a live digital wedding and event platform developed by Fivers Corp for creating digital invitations and coordinating guests.',
      },
      url: 'https://veluna.fiverscorp.site/',
      visitLabel: 'Open Veluna',
      snapshots: PRODUCT_SNAPSHOTS.veluna,
    },
    {
      id: 'financial-tracker',
      slug: 'financial-tracker',
      route: '/products/financial-tracker',
      name: 'Financial Tracker',
      subtitle: 'Personal Finance Platform',
      positioning:
        'Focused personal finance software built for clear cashflow visibility, budgeting, and everyday financial discipline.',
      description:
        'A personal finance web application focused on daily cashflow visibility, budgeting, and spending awareness.',
      focusArea: 'Consumer Software & Personal Utility',
      status: 'LIVE',
      category: 'Personal Finance',
      icon: 'finance',
      highlights: [
        'Income and expense categorization',
        'Clear monthly cashflow overview',
        'Focused daily budgeting workflow',
      ],
      overview: {
        whatItIs:
          'Financial Tracker is a live personal finance web application created by Fivers Corp to keep recording and reviewing daily finances straightforward.',
        problemAddressed:
          'Many finance tools either overwhelm individuals with accounting jargon or scatter records across notes and spreadsheets.',
        intendedFor:
          'Individuals seeking clear visibility over personal income, recurring spending, and monthly budgets.',
        whyItExists:
          'To turn everyday income and expense tracking into a fast, low-friction web utility.',
      },
      capabilities: [
        {
          title: 'Income & Expense Categorization',
          description:
            'Organizes inflows and outflows into clear categories for quick daily logging.',
        },
        {
          title: 'Monthly Cashflow Visibility',
          description:
            'Summarizes monthly spending and balance patterns so users can see where money actually goes.',
        },
        {
          title: 'Lightweight Daily Workflow',
          description:
            'Designed around low-friction entry so tracking stays manageable over months rather than abandoned after a week.',
        },
      ],
      statusDetail: {
        summary:
          'Financial Tracker is a live personal utility platform in the Fivers Corp portfolio.',
        availability:
          'Live at financialtracker.fiverscorp.site. Inquiries regarding the platform can be sent via our Contact page.',
      },
      technologyApproach: {
        summary:
          'Engineered as a responsive web application focused on clean data tables, fast entry, and mobile-ready access.',
        relatedCapabilityLabel: 'Data & Intelligence',
      },
      productContext:
        'Financial Tracker reflects Fivers Corp’s focus on clear personal financial records as a starting point for everyday digital tools.',
      relatedIds: ['veluna', 'fivers-digital-office', 'forex-agent'],
      seo: {
        title: 'Financial Tracker — Personal Finance Web App | Fivers Corp',
        description:
          'Financial Tracker is a live personal finance web application built by Fivers Corp for clear cashflow tracking and monthly budgeting.',
      },
      url: 'https://financialtracker.fiverscorp.site/',
      visitLabel: 'Open Financial Tracker',
      snapshots: PRODUCT_SNAPSHOTS['financial-tracker'],
    },
    {
      id: 'fivers-digital-office',
      slug: 'fivers-digital-office',
      route: '/products/fivers-digital-office',
      name: 'Fivers Digital Office',
      subtitle: 'Internal Digital Workplace',
      positioning:
        'An evolving internal workspace exploring how AI, software, and automation support company operations.',
      description:
        'An internal workspace in development for coordinating company documentation, research notes, and AI-assisted workflows.',
      focusArea: 'Internal Systems & Operations',
      status: 'IN DEVELOPMENT',
      category: 'Digital Workplace',
      icon: 'office',
      highlights: [
        'Unified internal coordination and documentation',
        'AI-assisted research and workflow support',
        'Built around real day-to-day company needs',
      ],
      overview: {
        whatItIs:
          'Fivers Digital Office is an internal operating workspace and software initiative currently in development at Fivers Corp.',
        problemAddressed:
          'A small team running software builds, experiments, and physical operations needs one place to organize notes and decisions without heavy enterprise bloat.',
        intendedFor:
          'Internal Fivers Corp coordination — not positioned as a public SaaS offering at this stage.',
        whyItExists:
          'To test AI-assisted workflows and internal tools on Fivers Corp’s own daily work first.',
      },
      capabilities: [
        {
          title: 'Internal Coordination & Documentation',
          description:
            'Brings project notes, operational records, and internal documentation into a single organized workspace.',
        },
        {
          title: 'AI-Assisted Research Support',
          description:
            'Applies human-led AI synthesis to speed up background research and weekly summaries.',
        },
        {
          title: 'Workflow Automation Trials',
          description:
            'Tests lightweight automation patterns aimed at cutting down repetitive admin tasks.',
        },
      ],
      statusDetail: {
        summary:
          'Currently in active internal development. It is an internal company workspace rather than a publicly launched SaaS product.',
        availability: 'Internal / In Development within Fivers Corp.',
      },
      technologyApproach: {
        summary:
          'Combines web workspace architecture with applied AI summaries under direct human oversight.',
        relatedCapabilityLabel: 'Applied AI & Automation',
      },
      productContext:
        'Fivers Digital Office serves as our internal testbed where software tools and AI workflows are evaluated on real company tasks.',
      relatedIds: ['financial-tracker', 'linguaflow', 'fiveclip'],
      seo: {
        title: 'Fivers Digital Office — Internal Workspace | Fivers Corp',
        description:
          'Fivers Digital Office is an internal workplace platform in development at Fivers Corp for AI-assisted workflows and documentation.',
      },
      url: 'https://office.fiverscorp.site/',
      visitLabel: 'Open Fivers Digital Office',
      snapshots: PRODUCT_SNAPSHOTS['fivers-digital-office'],
    },
    {
      id: 'linguaflow',
      slug: 'linguaflow',
      route: '/products/linguaflow',
      name: 'LinguaFlow',
      subtitle: 'Language Learning Platform',
      positioning:
        'An in-development language learning platform focused on interactive, distraction-free study.',
      description:
        'An in-development language learning web app focused on calm, contextual reading and phrase practice.',
      focusArea: 'EdTech & Interactive Software',
      status: 'IN DEVELOPMENT',
      category: 'Language Learning',
      icon: 'lingua',
      highlights: [
        'Interactive contextual study sessions',
        'Vocabulary and phrase comprehension loops',
        'Clean, distraction-free learning environment',
      ],
      overview: {
        whatItIs:
          'LinguaFlow is a language learning web application currently in development at Fivers Corp.',
        problemAddressed:
          'Many learning apps rely on noisy gamification instead of calm, contextual practice that helps learners retain real phrases.',
        intendedFor:
          'Self-directed learners who want a quiet, focused study tool for everyday reading and comprehension.',
        whyItExists:
          'To test how clean web software can make daily language practice easier to stick with.',
      },
      capabilities: [
        {
          title: 'Contextual Study Sessions',
          description:
            'Organizes practice around realistic phrases and short dialogues rather than isolated word lists.',
        },
        {
          title: 'Vocabulary & Comprehension Review',
          description:
            'Supports spaced repetition loops tailored for steady familiarity and recall.',
        },
        {
          title: 'Distraction-Free Interface',
          description:
            'Built with readable typography and calm visual pacing so learners stay focused on study.',
        },
      ],
      statusDetail: {
        summary:
          'Currently in development. Core learning flows and exercise screens are being built and tested.',
        availability: 'In Development — not yet publicly launched.',
      },
      technologyApproach: {
        summary:
          'Built with modern interactive web technology focused on fast feedback and clean typography.',
        relatedCapabilityLabel: 'Software & Applied AI',
      },
      productContext:
        'LinguaFlow extends Fivers Corp’s product work into language education and everyday study habits.',
      relatedIds: ['veluna', 'fivers-digital-office', 'fiveclip'],
      seo: {
        title: 'LinguaFlow — Language Learning Web App | Fivers Corp',
        description:
          'LinguaFlow is an in-development language learning web application by Fivers Corp for calm, contextual study.',
      },
      snapshots: PRODUCT_SNAPSHOTS.linguaflow,
    },
    {
      id: 'fiveclip',
      slug: 'fiveclip',
      route: '/products/fiveclip',
      name: 'FiveClip',
      subtitle: 'Digital Media & Content Workflows',
      positioning:
        'An experimental media workflow project exploring AI-assisted content clipping and publishing.',
      description:
        'An experimental workflow tool exploring AI-assisted video segmentation and multi-format content prep.',
      focusArea: 'Digital Media & Content Systems',
      status: 'EXPERIMENT',
      category: 'Media Experiment',
      icon: 'clip',
      highlights: [
        'Short-form content segmentation exploration',
        'AI-assisted media workflow testing',
        'Multi-format digital publishing research',
      ],
      overview: {
        whatItIs:
          'FiveClip is an experimental media project inside Fivers Corp examining how software can speed up clipping long-form content.',
        problemAddressed:
          'Repurposing long-form recordings into concise short-form clips manually takes repetitive editing effort.',
        intendedFor:
          'Internal media workflow trials and content publishing research at Fivers Corp.',
        whyItExists:
          'To evaluate where automated assistance saves preparation time while keeping human editorial review in control.',
      },
      capabilities: [
        {
          title: 'Content Segmentation Exploration',
          description:
            'Tests ways to flag and extract concise short-form highlights from longer recordings.',
        },
        {
          title: 'AI-Assisted Editorial Testing',
          description:
            'Evaluates automated drafting and caption prep ahead of human review.',
        },
        {
          title: 'Multi-Format Publishing Research',
          description:
            'Tests repeatable workflows for adapting clips across social and web formats.',
        },
      ],
      statusDetail: {
        summary:
          'FiveClip is an active internal experiment rather than an established commercial platform.',
        availability: 'Experiment — exploratory initiative within Fivers Corp.',
      },
      technologyApproach: {
        summary:
          'Combines media processing automation with applied AI while leaving final creative decisions to human editors.',
        relatedCapabilityLabel: 'Applied AI & Digital Media',
      },
      productContext:
        'FiveClip reflects Fivers Corp’s habit of testing lightweight workflow tools before committing to full product launches.',
      relatedIds: ['fivers-digital-office', 'linguaflow', 'forex-agent'],
      seo: {
        title: 'FiveClip — Media Workflow Experiment | Fivers Corp',
        description:
          'FiveClip is an experimental Fivers Corp initiative testing AI-assisted content clipping and media workflows.',
      },
      snapshots: PRODUCT_SNAPSHOTS.fiveclip,
    },
    {
      id: 'forex-agent',
      slug: 'forex-agent',
      route: '/products/forex-agent',
      name: 'Forex Agent',
      subtitle: 'Experimental Market Research',
      positioning:
        'An internal experimental market research tool for summarizing economic updates and analytical checklists.',
      description:
        'An experimental market research system for organizing macroeconomic notes and analytical checklists internally.',
      focusArea: 'Market Research & Data Analysis',
      status: 'EXPERIMENT',
      category: 'Experimental Market Research',
      icon: 'forex',
      highlights: [
        'Market context synthesis for internal study',
        'Repeatable analytical research checklists',
        'Human-reviewed decision-support notes',
      ],
      overview: {
        whatItIs:
          'Forex Agent is an internal research experiment developed within Fivers Corp to study how software and AI can organize macroeconomic notes.',
        problemAddressed:
          'Economic releases and market commentary are scattered across sources, making consistent research review slow.',
        intendedFor:
          'Internal research workflow testing within Fivers Corp — not a public advisory service or automated profit system.',
        whyItExists:
          'To test research summarization and risk-aware documentation habits in fast-moving information environments.',
      },
      capabilities: [
        {
          title: 'Market Context Synthesis',
          description:
            'Experiments with organizing macroeconomic releases and price observations into readable internal briefs.',
        },
        {
          title: 'Analytical Research Workflows',
          description:
            'Tests repeatable research checklists to support disciplined human review.',
        },
        {
          title: 'Exploratory Decision Support',
          description:
            'Focuses on presenting clearer context for human evaluation without claiming predictive certainty.',
        },
      ],
      statusDetail: {
        summary:
          'Forex Agent is strictly an internal experiment. It is not a commercial product, financial advisor, or guaranteed system.',
        availability:
          'Internal Experiment — subject to strict market risk limitations.',
      },
      technologyApproach: {
        summary:
          'Explores structured data organization and applied AI synthesis for research workflows under human oversight.',
        relatedCapabilityLabel: 'Data & Intelligence',
      },
      productContext:
        'Forex Agent explores analytical research tooling inside Fivers Corp with explicit risk boundaries.',
      relatedIds: ['financial-tracker', 'fiveclip', 'fivers-digital-office'],
      seo: {
        title: 'Forex Agent — Experimental Market Research | Fivers Corp',
        description:
          'Forex Agent is an experimental Fivers Corp internal market research project. Not investment advice.',
      },
      disclaimer:
        'Financial Risk Disclaimer: Forex Agent is an internal experimental market research project. Financial markets involve substantial risk of loss and are not suitable for every individual. Nothing presented here constitutes financial or investment advice.',
      snapshots: PRODUCT_SNAPSHOTS['forex-agent'],
    },
  ],
  id: [
    {
      id: 'veluna',
      slug: 'veluna',
      route: '/products/veluna',
      name: 'Veluna',
      subtitle: 'Platform Undangan Pernikahan & Acara Digital',
      positioning:
        'Platform undangan pernikahan digital berbasis web dengan fitur RSVP dan jadwal acara untuk tamu.',
      description:
        'Platform web untuk membuat undangan pernikahan digital dan mengelola konfirmasi kehadiran tamu lewat satu tautan.',
      focusArea: 'Produk Digital & Perangkat Lunak Konsumen',
      status: 'LIVE',
      category: 'Platform Acara',
      icon: 'veluna',
      highlights: [
        'Undangan pernikahan digital yang rapi di ponsel',
        'Pengelolaan RSVP dan daftar kehadiran tamu',
        'Tampilan editorial responsif di berbagai perangkat',
      ],
      overview: {
        whatItIs:
          'Veluna adalah platform web konsumen aktif dari Fivers Corp untuk mempublikasikan undangan pernikahan digital dan informasi acara tamu dalam satu tautan.',
        problemAddressed:
          'Undangan cetak dan pesan obrolan yang tersebar menyulitkan penyampaian pembaruan jadwal, lokasi, dan pencatatan kehadiran tamu di ponsel.',
        intendedFor:
          'Pasangan, keluarga, dan penyelenggara acara yang membutuhkan undangan digital serta koordinasi tamu yang rapi.',
        whyItExists:
          'Menghadirkan alternatif web yang bersih dan mudah dibuka dibanding selebaran statis atau pesan grup yang berantakan.',
      },
      capabilities: [
        {
          title: 'Penyajian Undangan Digital',
          description:
            'Menampilkan cerita pasangan, jadwal acara, dan detail lokasi dalam tata letak yang nyaman dibuka di ponsel.',
        },
        {
          title: 'Koordinasi RSVP & Tamu',
          description:
            'Mengumpulkan konfirmasi kehadiran tamu secara langsung agar tuan rumah tidak perlu merekap manual dari pesan obrolan.',
        },
        {
          title: 'Distribusi Tautan Web',
          description:
            'Dibagikan melalui tautan web standar yang langsung terbuka di peramban ponsel maupun desktop tanpa memasang aplikasi.',
        },
      ],
      statusDetail: {
        summary:
          'Veluna merupakan platform digital aktif (LIVE) di bawah naungan Fivers Corp.',
        availability:
          'Tersedia online di veluna.fiverscorp.site. Hubungi kami melalui halaman Kontak untuk pertanyaan atau kerja sama.',
      },
      technologyApproach: {
        summary:
          'Dibangun dengan arsitektur web responsif yang mengutamakan kecepatan muat di ponsel, tipografi rapi, dan alur RSVP langsung.',
        relatedCapabilityLabel: 'Perangkat Lunak & Sistem',
      },
      productContext:
        'Veluna menunjukkan penerapan rekayasa web dan desain antarmuka Fivers Corp untuk kebutuhan acara sehari-hari.',
      relatedIds: ['financial-tracker', 'linguaflow', 'fiveclip'],
      seo: {
        title: 'Veluna — Platform Undangan Pernikahan Digital | Fivers Corp',
        description:
          'Veluna adalah platform undangan pernikahan dan acara digital aktif dari Fivers Corp untuk mengelola undangan web dan RSVP tamu.',
      },
      url: 'https://veluna.fiverscorp.site/',
      visitLabel: 'Buka Veluna',
      snapshots: PRODUCT_SNAPSHOTS.veluna,
    },
    {
      id: 'financial-tracker',
      slug: 'financial-tracker',
      route: '/products/financial-tracker',
      name: 'Financial Tracker',
      subtitle: 'Aplikasi Keuangan Pribadi',
      positioning:
        'Aplikasi web keuangan pribadi untuk mencatat arus kas harian, anggaran bulanan, dan pola pengeluaran.',
      description:
        'Aplikasi web keuangan pribadi untuk memantau arus kas harian, mengatur anggaran bulanan, dan melihat pola pengeluaran.',
      focusArea: 'Perangkat Lunak Konsumen & Utilitas Pribadi',
      status: 'LIVE',
      category: 'Keuangan Pribadi',
      icon: 'finance',
      highlights: [
        'Kategorisasi pemasukan dan pengeluaran harian',
        'Ringkasan arus kas bulanan yang jelas',
        'Alur pencatatan anggaran yang ringan',
      ],
      overview: {
        whatItIs:
          'Financial Tracker adalah aplikasi web keuangan pribadi aktif dari Fivers Corp untuk mencatat pemasukan dan pengeluaran harian.',
        problemAddressed:
          'Banyak aplikasi keuangan terasa rumit dengan istilah akuntansi atau justru membuat catatan tersebar di catatan ponsel dan spreadsheet.',
        intendedFor:
          'Individu yang menginginkan gambaran jelas atas pemasukan, pengeluaran rutin, dan anggaran bulanan.',
        whyItExists:
          'Membuat kebiasaan mencatat keuangan pribadi menjadi cepat, ringan, dan mudah dijaga setiap hari.',
      },
      capabilities: [
        {
          title: 'Kategorisasi Pemasukan & Pengeluaran',
          description:
            'Mengelompokkan uang masuk dan keluar ke kategori yang jelas untuk pencatatan harian yang rapi.',
        },
        {
          title: 'Visibilitas Arus Kas Bulanan',
          description:
            'Merangkum pola pengeluaran dan sisa saldo bulanan agar pengguna tahu ke mana dana mengalir.',
        },
        {
          title: 'Alur Pencatatan Harian yang Ringan',
          description:
            'Dirancang agar cepat dipakai setiap hari sehingga kebiasaan mencatat tetap terjaga dalam jangka panjang.',
        },
      ],
      statusDetail: {
        summary:
          'Financial Tracker adalah aplikasi keuangan pribadi berstatus aktif (LIVE) milik Fivers Corp.',
        availability:
          'Tersedia online di financialtracker.fiverscorp.site. Pertanyaan terkait aplikasi ini dapat dikirim lewat halaman Kontak.',
      },
      technologyApproach: {
        summary:
          'Dirancang sebagai aplikasi web responsif dengan tabel data yang bersih, keterbacaan angka tinggi, dan akses cepat di ponsel maupun desktop.',
        relatedCapabilityLabel: 'Data & Inteligensi',
      },
      productContext:
        'Financial Tracker menjadi produk nyata Fivers Corp yang berfokus pada kerapian data keuangan pribadi.',
      relatedIds: ['veluna', 'fivers-digital-office', 'forex-agent'],
      seo: {
        title: 'Financial Tracker — Aplikasi Keuangan Pribadi | Fivers Corp',
        description:
          'Financial Tracker adalah aplikasi web keuangan pribadi aktif dari Fivers Corp untuk mencatat arus kas dan anggaran bulanan.',
      },
      url: 'https://financialtracker.fiverscorp.site/',
      visitLabel: 'Buka Financial Tracker',
      snapshots: PRODUCT_SNAPSHOTS['financial-tracker'],
    },
    {
      id: 'fivers-digital-office',
      slug: 'fivers-digital-office',
      route: '/products/fivers-digital-office',
      name: 'Fivers Digital Office',
      subtitle: 'Ruang Kerja Digital Internal',
      positioning:
        'Ruang kerja internal yang sedang dikembangkan untuk menyatukan dokumentasi, catatan proyek, dan alur kerja berbantuan AI.',
      description:
        'Platform ruang kerja internal yang sedang dibangun untuk menyatukan dokumentasi proyek dan alur kerja berbantuan AI.',
      focusArea: 'Sistem & Operasional Internal',
      status: 'IN DEVELOPMENT',
      category: 'Ruang Kerja Digital',
      icon: 'office',
      highlights: [
        'Koordinasi catatan dan dokumentasi internal',
        'Dukungan riset dan ringkasan berbantuan AI',
        'Dibangun sesuai kebutuhan tim kecil Fivers Corp',
      ],
      overview: {
        whatItIs:
          'Fivers Digital Office adalah ruang kerja digital internal yang saat ini sedang dikembangkan di Fivers Corp.',
        problemAddressed:
          'Tim kecil yang mengerjakan perangkat lunak, riset, dan operasional lapangan membutuhkan satu tempat untuk merapikan catatan tanpa kerumitan alat enterprise.',
        intendedFor:
          'Kebutuhan koordinasi internal Fivers Corp — belum dipasarkan sebagai layanan SaaS publik.',
        whyItExists:
          'Untuk menguji alur kerja berbantuan AI dan perangkat internal pada pekerjaan harian tim sendiri.',
      },
      capabilities: [
        {
          title: 'Koordinasi & Dokumentasi Internal',
          description:
            'Menyatukan catatan proyek, informasi operasional, dan dokumentasi kerja dalam satu lingkungan rapi.',
        },
        {
          title: 'Dukungan Riset Berbantuan AI',
          description:
            'Membantu tim merangkum materi riset dan menyusun catatan mingguan di bawah pengawasan manusia.',
        },
        {
          title: 'Uji Coba Otomasi Alur Kerja',
          description:
            'Menguji alur otomasi ringan guna mengurangi pekerjaan administratif yang berulang.',
        },
      ],
      statusDetail: {
        summary:
          'Saat ini dalam pengembangan internal aktif (IN DEVELOPMENT) dan digunakan khusus untuk kebutuhan tim internal.',
        availability: 'Internal / Dalam Pengembangan di Fivers Corp.',
      },
      technologyApproach: {
        summary:
          'Memadukan arsitektur ruang kerja web dengan ringkasan AI terapan di bawah kendali langsung tim.',
        relatedCapabilityLabel: 'AI Terapan & Otomasi',
      },
      productContext:
        'Fivers Digital Office menjadi tempat uji internal bagi alur kerja perangkat lunak dan bantuan AI sebelum dipakai lebih luas.',
      relatedIds: ['financial-tracker', 'linguaflow', 'fiveclip'],
      seo: {
        title: 'Fivers Digital Office — Ruang Kerja Internal | Fivers Corp',
        description:
          'Fivers Digital Office adalah ruang kerja digital internal yang dikembangkan Fivers Corp untuk dokumentasi dan alur kerja AI.',
      },
      url: 'https://office.fiverscorp.site/',
      visitLabel: 'Buka Fivers Digital Office',
      snapshots: PRODUCT_SNAPSHOTS['fivers-digital-office'],
    },
    {
      id: 'linguaflow',
      slug: 'linguaflow',
      route: '/products/linguaflow',
      name: 'LinguaFlow',
      subtitle: 'Aplikasi Pembelajaran Bahasa',
      positioning:
        'Aplikasi pembelajaran bahasa yang sedang dikembangkan dengan fokus pada latihan membaca kontekstual tanpa gangguan.',
      description:
        'Aplikasi belajar bahasa yang sedang dibangun untuk membantu latihan frasa kontekstual dengan tampilan yang tenang.',
      focusArea: 'EdTech & Perangkat Lunak Interaktif',
      status: 'IN DEVELOPMENT',
      category: 'Pembelajaran Bahasa',
      icon: 'lingua',
      highlights: [
        'Sesi belajar frasa berbasis konteks nyata',
        'Latihan kosakata dan pemahaman berkala',
        'Antarmuka tenang bebas distraksi',
      ],
      overview: {
        whatItIs:
          'LinguaFlow adalah aplikasi web pembelajaran bahasa yang sedang dikembangkan di Fivers Corp.',
        problemAddressed:
          'Banyak aplikasi bahasa mengandalkan gamifikasi yang ramai sehingga pembelajar sulit fokus memahami frasa dalam konteks nyata.',
        intendedFor:
          'Pembelajar mandiri yang menginginkan sesi belajar membaca dan kosakata yang tenang dan terarah.',
        whyItExists:
          'Menguji bagaimana antarmuka web yang bersih membantu membangun rutinitas belajar bahasa harian.',
      },
      capabilities: [
        {
          title: 'Sesi Belajar Kontekstual',
          description:
            'Menyusun latihan dari frasa sehari-hari dan dialog singkat, bukan sekadar daftar kata terpisah.',
        },
        {
          title: 'Latihan Kosakata & Pemahaman',
          description:
            'Mendukung pengulangan bertahap agar kosakata baru lebih mudah diingat.',
        },
        {
          title: 'Antarmuka Bebas Distraksi',
          description:
            'Dirancang dengan tipografi bersih dan tata letak lega agar perhatian pengguna tetap pada materi belajar.',
        },
      ],
      statusDetail: {
        summary:
          'Saat ini dalam tahap pengembangan (IN DEVELOPMENT). Alur latihan inti dan antarmuka sedang dibangun.',
        availability: 'Dalam Pengembangan — belum dirilis ke publik.',
      },
      technologyApproach: {
        summary:
          'Dibangun dengan teknologi web interaktif agar pengguna mendapatkan umpan balik latihan yang cepat dan jelas.',
        relatedCapabilityLabel: 'Perangkat Lunak & AI Terapan',
      },
      productContext:
        'LinguaFlow memperluas eksplorasi produk Fivers Corp ke ranah pendidikan digital.',
      relatedIds: ['veluna', 'fivers-digital-office', 'fiveclip'],
      seo: {
        title: 'LinguaFlow — Aplikasi Pembelajaran Bahasa | Fivers Corp',
        description:
          'LinguaFlow adalah aplikasi pembelajaran bahasa yang sedang dikembangkan Fivers Corp untuk latihan frasa kontekstual.',
      },
      snapshots: PRODUCT_SNAPSHOTS.linguaflow,
    },
    {
      id: 'fiveclip',
      slug: 'fiveclip',
      route: '/products/fiveclip',
      name: 'FiveClip',
      subtitle: 'Alur Kerja Media Digital & Konten',
      positioning:
        'Proyek eksperimen alur kerja media untuk memotong video panjang dan menyiapkan draf publikasi dengan bantuan AI.',
      description:
        'Alat eksperimen untuk menjajaki pemotongan video format pendek dan persiapan publikasi multi-format berbantuan AI.',
      focusArea: 'Media Digital & Sistem Konten',
      status: 'EXPERIMENT',
      category: 'Eksperimen Media',
      icon: 'clip',
      highlights: [
        'Segmentasi konten video berdurasi panjang',
        'Penyusunan draf takarir berbantuan AI',
        'Riset alur publikasi multi-format',
      ],
      overview: {
        whatItIs:
          'FiveClip adalah proyek eksperimen media digital di Fivers Corp untuk mempercepat proses pemotongan video dan persiapan konten.',
        problemAddressed:
          'Mengolah rekaman video panjang menjadi beberapa klip singkat secara manual menyita banyak waktu tim editorial.',
        intendedFor:
          'Uji coba alur produksi media internal dan riset format publikasi di Fivers Corp.',
        whyItExists:
          'Menilai sejauh mana bantuan otomasi dapat menghemat waktu persiapan tanpa mengorbankan kualitas penyuntingan manusia.',
      },
      capabilities: [
        {
          title: 'Segmentasi Konten',
          description:
            'Menguji cara menandai dan mengekstrak bagian penting dari rekaman panjang menjadi klip singkat.',
        },
        {
          title: 'Pengujian Editorial Berbantuan AI',
          description:
            'Membantu penyusunan draf ringkasan dan takarir sebelum ditinjau langsung oleh editor.',
        },
        {
          title: 'Riset Publikasi Multi-Format',
          description:
            'Meneliti alur penyesuaian rasio dan format materi untuk berbagai kanal digital.',
        },
      ],
      statusDetail: {
        summary:
          'FiveClip berstatus eksperimen aktif (EXPERIMENT) untuk uji alur kerja internal, bukan produk komersial.',
        availability: 'Eksperimen — inisiatif internal di Fivers Corp.',
      },
      technologyApproach: {
        summary:
          'Memadukan otomasi pemrosesan media dengan tinjauan AI ringan sambil tetap menempatkan keputusan kreatif pada editor manusia.',
        relatedCapabilityLabel: 'AI Terapan & Media Digital',
      },
      productContext:
        'FiveClip menjadi eksperimen terarah di bidang media sebelum diputuskan apakah layak dikembangkan menjadi produk penuh.',
      relatedIds: ['fivers-digital-office', 'linguaflow', 'forex-agent'],
      seo: {
        title: 'FiveClip — Eksperimen Alur Kerja Media | Fivers Corp',
        description:
          'FiveClip adalah eksperimen Fivers Corp yang menguji pemotongan konten dan persiapan media multi-format berbantuan AI.',
      },
      snapshots: PRODUCT_SNAPSHOTS.fiveclip,
    },
    {
      id: 'forex-agent',
      slug: 'forex-agent',
      route: '/products/forex-agent',
      name: 'Forex Agent',
      subtitle: 'Riset Pasar Eksperimental',
      positioning:
        'Sistem riset pasar eksperimental internal untuk merangkum berita makroekonomi dan daftar periksa analisis.',
      description:
        'Sistem riset pasar eksperimental berbantuan AI untuk merangkum berita makroekonomi dan catatan analisis internal.',
      focusArea: 'Riset Pasar & Analisis Data',
      status: 'EXPERIMENT',
      category: 'Riset Pasar Eksperimental',
      icon: 'forex',
      highlights: [
        'Rangkuman konteks makroekonomi untuk studi internal',
        'Daftar periksa riset analitis yang konsisten',
        'Catatan pendukung evaluasi manusia',
      ],
      overview: {
        whatItIs:
          'Forex Agent adalah sistem riset pasar eksperimental internal di Fivers Corp untuk merangkum berita ekonomi dan catatan analisis.',
        problemAddressed:
          'Rilis data makroekonomi dan catatan pasar tersebar di banyak sumber sehingga peninjauan riset rutin memakan waktu lama.',
        intendedFor:
          'Studi dan pengujian alur riset pasar eksperimental di internal Fivers Corp — bukan layanan penasihat publik atau sistem otomatis.',
        whyItExists:
          'Mempelajari bagaimana AI dapat merangkum konteks data ekonomi dengan tetap menjaga kesadaran risiko yang ketat.',
      },
      capabilities: [
        {
          title: 'Rangkuman Konteks Pasar',
          description:
            'Mencoba merangkum rilis berita makroekonomi dan pergerakan harga menjadi catatan internal yang mudah dibaca.',
        },
        {
          title: 'Alur Kerja Riset Analitis',
          description:
            'Menguji daftar periksa riset berulang untuk membantu peninjauan data secara disiplin.',
        },
        {
          title: 'Dukungan Evaluasi Manusia',
          description:
            'Berfokus pada kejelasan penyajian data bagi pembaca manusia tanpa mengklaim kepastian hasil.',
        },
      ],
      statusDetail: {
        summary:
          'Forex Agent sepenuhnya merupakan eksperimen internal. Ini bukan produk komersial, penasihat keuangan, ataupun layanan rekomendasi.',
        availability:
          'Eksperimen Internal — tunduk pada batas risiko finansial yang ketat.',
      },
      technologyApproach: {
        summary:
          'Menguji pengumpulan catatan ekonomi dan ringkasan AI terapan untuk riset internal di bawah pengawasan manusia.',
        relatedCapabilityLabel: 'Data & Inteligensi',
      },
      productContext:
        'Forex Agent merupakan bagian dari eksperimen analisis data internal di Fivers Corp dengan batasan risiko yang jelas.',
      relatedIds: ['financial-tracker', 'fiveclip', 'fivers-digital-office'],
      seo: {
        title: 'Forex Agent — Riset Pasar Eksperimental | Fivers Corp',
        description:
          'Forex Agent adalah eksperimen riset pasar internal Fivers Corp untuk merangkum catatan makroekonomi. Bukan saran investasi.',
      },
      disclaimer:
        'Penafian Risiko Finansial: Forex Agent merupakan eksperimen riset pasar internal. Aktivitas di pasar keuangan mengandung risiko kerugian yang besar dan tidak cocok untuk semua orang. Informasi di halaman ini bukan merupakan saran keuangan maupun saran investasi.',
      snapshots: PRODUCT_SNAPSHOTS['forex-agent'],
    },
  ],
};

export const BUSINESSES_DATA: Record<Language, RealBusiness[]> = {
  en: [
    {
      id: 'agriculture',
      slug: 'agriculture',
      route: '/businesses/agriculture',
      title: 'Agriculture',
      subtitle: 'Rice & Red Onion Farming',
      location: 'Brebes, Central Java, Indonesia',
      description:
        'Family-run rice and red onion farming in Brebes following seasonal planting cycles and local harvests. Independent field operations.',
      operationalFocus: [
        'Rice and red onion cultivation in Brebes',
        'Seasonal planting and field care routines',
        'Direct participation in local harvest cycles',
      ],
      futureOpportunities: [
        'Digital product profile & harvest origin showcase',
        'Online discoverability for regional buyers',
        'Digital planting & input logbooks',
        'Seasonal task & yield tracking notes',
      ],
      overview:
        'Alongside building software and digital products, Fivers Corp stays connected to family-run rice and red onion farming in Brebes, Central Java.',
      currentActivitiesSummary:
        'These agricultural operations run manually by family farmers following seasonal weather, irrigation, field maintenance, and harvest schedules in Brebes. They are physical operations today, not automated farms.',
      realWorldContext:
        'Staying close to physical farming gives our software team a clear view of how manual recordkeeping works on the ground and where simple digital tools could help later.',
      potentialApplications: [
        {
          area: 'Digital Presence & Origin Profile',
          note: 'Planned showcase for presenting Brebes harvest identity and buyer inquiries online.',
        },
        {
          area: 'Digital Planting & Input Records',
          note: 'Planned tool to replace scattered paper notes on seed, fertilizer, and planting dates.',
        },
        {
          area: 'Seasonal Schedule Tracking',
          note: 'Planned lightweight checklist to keep recurring field maintenance organized across plots.',
        },
        {
          area: 'Direct Buyer Visibility',
          note: 'Planned exploration of clearer seasonal harvest availability updates for regional buyers.',
        },
      ],
      seo: {
        title: 'Agriculture in Brebes — Rice & Red Onion Operations | Fivers Corp',
        description:
          'Family-run rice and red onion agriculture in Brebes, Central Java connected to Fivers Corp, covering current operations and future digital plans.',
      },
      image: FIVERS_IMAGES.onionBrebes,
      imageAlt:
        'Red onion and agricultural beds in Brebes, Central Java, Indonesia in natural morning light',
      ctaLabel: 'Explore this farm →',
    },
    {
      id: 'layer-poultry',
      slug: 'layer-poultry',
      route: '/businesses/layer-poultry',
      title: 'Layer Poultry',
      subtitle: 'Egg Production & Coop Operations',
      location: 'Brebes, Central Java, Indonesia',
      description:
        'Family-run layer poultry farm in Brebes managed through daily feeding schedules, flock care, and egg collection routines.',
      operationalFocus: [
        'Daily layer flock care and coop sanitation',
        'Consistent feeding schedule and egg collection',
        'Hands-on daily monitoring by farm staff',
      ],
      futureOpportunities: [
        'Daily digital egg yield & feed logbooks',
        'Flock cycle & vaccination schedule reminders',
        'Simple weekly feed-to-output summaries',
        'Direct wholesale partner visibility online',
      ],
      overview:
        'Fivers Corp is connected to a family-run layer poultry farm in Brebes, Central Java centered on daily egg production and consistent flock care.',
      currentActivitiesSummary:
        'Daily operations rely on regular feed schedules, coop upkeep, flock health checks, and manual egg counting. It operates as a traditional hands-on farm today rather than an automated poultry facility.',
      realWorldContext:
        'Daily egg counts and feed usage generate recurring numbers that are still tracked manually, helping us test practical ideas for lightweight farm logging software.',
      potentialApplications: [
        {
          area: 'Daily Production & Feed Logs',
          note: 'Planned digital form for recording daily egg tray counts, feed intake, and flock notes consistently.',
        },
        {
          area: 'Flock Health & Vaccination Schedules',
          note: 'Planned calendar and reminder tracking for coop maintenance and recurring flock care.',
        },
        {
          area: 'Weekly Feed-to-Yield Summaries',
          note: 'Planned lightweight reporting view to spot production dips or feed efficiency trends early.',
        },
        {
          area: 'Digital Profile & Buyer Coordination',
          note: 'Planned online presence to share daily stock availability clearly with local wholesale buyers.',
        },
      ],
      seo: {
        title: 'Layer Poultry Farm in Brebes — Daily Operations | Fivers Corp',
        description:
          'Family-run layer poultry farm in Brebes, Central Java connected to Fivers Corp, detailing daily farm routines and future digital plans.',
      },
      image: FIVERS_IMAGES.layerChicken,
      imageAlt:
        'Healthy brown layer chickens inside a clean naturally ventilated timber poultry house in Java',
      ctaLabel: 'Explore this poultry farm →',
    },
  ],
  id: [
    {
      id: 'agriculture',
      slug: 'agriculture',
      route: '/businesses/agriculture',
      title: 'Pertanian',
      subtitle: 'Budidaya Padi & Bawang Merah',
      location: 'Brebes, Jawa Tengah, Indonesia',
      description:
        'Usaha tani keluarga untuk budidaya padi dan bawang merah di Brebes yang mengikuti musim tanam dan panen lokal. Operasional masih berjalan manual di lapangan.',
      operationalFocus: [
        'Budidaya padi dan bawang merah di lahan Brebes',
        'Perencanaan musim tanam, pengairan, dan perawatan lahan',
        'Penjualan hasil panen melalui siklus pasar lokal',
      ],
      futureOpportunities: [
        'Profil digital komoditas & asal panen Brebes',
        'Keterjangkauan pembeli regional secara online',
        'Catatan digital jadwal tanam dan penggunaan pupuk',
        'Rekap tugas musiman serta catatan hasil panen',
      ],
      overview:
        'Di samping mengerjakan perangkat lunak dan produk digital, Fivers Corp terhubung dengan usaha tani keluarga untuk budidaya padi dan bawang merah di Brebes, Jawa Tengah.',
      currentActivitiesSummary:
        'Saat ini seluruh aktivitas pertanian dijalankan langsung oleh petani keluarga sesuai musim tanam, cuaca, pengairan, dan jadwal panen di Brebes. Operasional ini masih manual dan belum menggunakan sistem otomasi.',
      realWorldContext:
        'Kedekatan dengan pekerjaan lapangan memberi tim kami gambaran nyata bagian mana yang masih dicatat di kertas dan alat digital sederhana apa yang kelak bermanfaat.',
      potentialApplications: [
        {
          area: 'Profil Digital & Informasi Panen',
          note: 'Rencana pembuatan halaman profil komoditas untuk memperkenalkan hasil tani Brebes ke calon pembeli.',
        },
        {
          area: 'Catatan Tanam & Pemakaian Pupuk',
          note: 'Rencana alat catat digital sederhana untuk menggantikan catatan kertas mengenai bibit, pupuk, dan tanggal tanam.',
        },
        {
          area: 'Jadwal Perawatan Musiman',
          note: 'Rencana daftar periksa ringan agar jadwal pengairan dan perawatan tiap petak lahan mudah dipantau.',
        },
        {
          area: 'Informasi Ketersediaan Panen',
          note: 'Rencana penyampaian perkiraan waktu panen yang lebih jelas bagi mitra atau pembeli regional.',
        },
      ],
      seo: {
        title: 'Pertanian Padi & Bawang Merah Brebes — Fivers Corp',
        description:
          'Usaha pertanian padi dan bawang merah keluarga di Brebes, Jawa Tengah yang terhubung dengan Fivers Corp beserta rencana pengembangannya.',
      },
      image: FIVERS_IMAGES.onionBrebes,
      imageAlt:
        'Bedengan bawang merah dan lahan pertanian di Brebes, Jawa Tengah pada pagi hari',
      ctaLabel: 'Pelajari pertanian ini →',
    },
    {
      id: 'layer-poultry',
      slug: 'layer-poultry',
      route: '/businesses/layer-poultry',
      title: 'Ayam Petelur',
      subtitle: 'Peternakan & Produksi Telur Harian',
      location: 'Brebes, Jawa Tengah, Indonesia',
      description:
        'Peternakan ayam petelur milik keluarga di Brebes yang dijalankan dengan jadwal pakan teratur dan perawatan kandang harian. Pengelolaan masih dilakukan secara manual.',
      operationalFocus: [
        'Perawatan harian ayam petelur dan kebersihan kandang',
        'Jadwal pakan teratur serta pengambilan telur harian',
        'Pengawasan langsung oleh pengelola kandang di lapangan',
      ],
      futureOpportunities: [
        'Buku catatan digital produksi telur & pemakaian pakan harian',
        'Pengingat jadwal vaksinasi serta siklus pemeliharaan',
        'Ringkasan mingguan perbandingan pakan dan hasil telur',
        'Keterbukaan stok online bagi mitra pembeli grosir',
      ],
      overview:
        'Fivers Corp terhubung dengan peternakan ayam petelur milik keluarga di Brebes, Jawa Tengah yang berfokus pada produksi telur harian.',
      currentActivitiesSummary:
        'Saat ini pengelolaan kandang bertumpu pada jadwal pemberian pakan, kebersihan kandang, pemeriksaan kesehatan ayam, dan pencatatan telur secara manual. Usaha ini berjalan langsung di lapangan dan belum memakai otomasi kandang.',
      realWorldContext:
        'Pencatatan jumlah telur dan pakan setiap hari memberi contoh nyata bagaimana aplikasi pencatatan sederhana kelak dapat membantu pengelola kandang.',
      potentialApplications: [
        {
          area: 'Catatan Produksi & Pakan Harian',
          note: 'Rencana formulir digital harian untuk mencatat jumlah telur, berat pakan, dan kondisi ayam secara konsisten.',
        },
        {
          area: 'Jadwal Vaksinasi & Pemeliharaan',
          note: 'Rencana pengingat kalender agar jadwal vitamin, vaksinasi, dan sanitasi kandang tidak terlewat.',
        },
        {
          area: 'Ringkasan Rasio Pakan & Hasil Telur',
          note: 'Rencana laporan mingguan sederhana untuk memantau tren produktivitas tiap kandang.',
        },
        {
          area: 'Profil Digital & Koordinasi Pembeli',
          note: 'Rencana halaman informasi stok harian bagi pembeli grosir atau pelanggan tetap di sekitar Brebes.',
        },
      ],
      seo: {
        title: 'Peternakan Ayam Petelur Brebes — Fivers Corp',
        description:
          'Profil peternakan ayam petelur keluarga di Brebes, Jawa Tengah yang terhubung dengan Fivers Corp, mulai dari kondisi saat ini hingga rencana pengembangannya.',
      },
      image: FIVERS_IMAGES.layerChicken,
      imageAlt:
        'Ayam petelur cokelat yang sehat di dalam kandang kayu berventilasi alami di Jawa',
      ctaLabel: 'Pelajari peternakan ini →',
    },
  ],
};

export const PRODUCTS: ProductItem[] = PRODUCTS_DATA.en;
export const REAL_BUSINESSES: RealBusiness[] = BUSINESSES_DATA.en;

export const LEVERAGE_FLOW: LeverageStep[] = [
  {
    verb: 'EXPLORE',
    subject: 'Technology & AI',
    description:
      'Investigate practical software, automation, and emerging AI capabilities.',
  },
  {
    verb: 'BUILD',
    subject: 'Software & Digital Products',
    description:
      'Turn promising ideas into focused web applications and internal systems.',
  },
  {
    verb: 'APPLY',
    subject: 'Business Context',
    description:
      'Test where digital tools can support real workflows and commercial needs.',
  },
  {
    verb: 'LEARN',
    subject: 'From Real-World Results',
    description:
      'Observe what genuinely saves time, improves clarity, or adds practical value.',
  },
  {
    verb: 'IMPROVE',
    subject: 'Products, Systems & Operations',
    description:
      'Refine capabilities continuously with measured, long-term discipline.',
  },
];

export const TECHNOLOGY_AREAS: TechnologyArea[] = [
  {
    number: '01',
    title: 'Applied AI',
    summary:
      'Using artificial intelligence as a working tool across product building, internal workflows, and analysis.',
    points: [
      'Research synthesis and domain exploration',
      'Qualitative and quantitative analysis',
      'Workflow automation for repetitive tasks',
      'Rapid product prototyping',
      'Internal operational support',
    ],
    example:
      'Summarizing research notes and drafting weekly briefs inside Fivers Digital Office.',
    icon: 'ai',
  },
  {
    number: '02',
    title: 'Software & Systems',
    summary:
      'Designing and engineering web applications, consumer platforms, and internal tools.',
    points: [
      'Consumer-facing web platforms and utilities',
      'Internal tools tailored to small teams',
      'Maintainable full-stack web architecture',
      'Clear interfaces built for daily use',
    ],
    example:
      'Built and launched Veluna for digital event invitations and Financial Tracker for personal cashflow.',
    icon: 'software',
  },
  {
    number: '03',
    title: 'Automation',
    summary:
      'Cutting down repetitive manual work so small teams can focus on higher-judgment execution.',
    points: [
      'Streamlining recurring administrative tasks',
      'Connecting data across internal tools',
      'Lightweight operational coordination flows',
    ],
    example:
      '[use case example: automated sync from daily operational logs into weekly team summaries]',
    icon: 'automation',
  },
  {
    number: '04',
    title: 'Data & Intelligence',
    summary:
      'Turning scattered product, market, and operational records into clear information for decisions.',
    points: [
      'Consistent record-keeping and reporting habits',
      'Clearer visibility into spending and usage patterns',
      'Decision-support views grounded in real logs',
    ],
    example:
      'Categorizing monthly cashflow entries in Financial Tracker so spending patterns stay clear.',
    icon: 'data',
  },
];

export const CAPABILITIES: Capability[] = [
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
      'Applying artificial intelligence across product prototyping, research summaries, workflow automation, and user features.',
    scope: 'Applied AI & product engineering',
    icon: 'ai',
  },
  {
    number: '03',
    title: 'Commercial & Business Development',
    description:
      'Evaluating real-market viability, shaping sustainable business models, and connecting software builds with daily needs.',
    scope: 'Strategy & market execution',
    icon: 'commercial',
  },
  {
    number: '04',
    title: 'Digital Media & Content Ventures',
    description:
      'Testing digital media formats, content clipping workflows, and multi-channel publishing routines.',
    scope: 'Media systems & content',
    icon: 'media',
  },
  {
    number: '05',
    title: 'Data & Business Intelligence',
    description:
      'Organizing product logs and operational records into clear reports for everyday decisions.',
    scope: 'Analytics & decision support',
    icon: 'data',
  },
  {
    number: '06',
    title: 'Capital, Investment & Research',
    description:
      'Conducting disciplined market research, risk evaluation, and exploratory financial analysis.',
    scope: 'Market research & analysis',
    icon: 'capital',
  },
  {
    number: '07',
    title: 'Venture & Innovation Studio',
    description:
      'Taking early product ideas from initial prototype through real-world testing into standalone web tools.',
    scope: 'Concept to execution',
    icon: 'venture',
  },
];

export const COMPANY_WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Human Thinking',
    description:
      'Everything begins with human curiosity, judgment, and a clear understanding of what is worth building.',
  },
  {
    step: '02',
    title: 'Technology',
    description:
      'Reliable software engineering and system design form the core foundation behind Fivers.',
  },
  {
    step: '03',
    title: 'AI & Automation',
    description:
      'Applied to speed up research, cut repetitive tasks, and support product creation.',
  },
  {
    step: '04',
    title: 'Experimentation',
    description:
      'Small, disciplined experiments validate ideas in practice before expanding commitment.',
  },
  {
    step: '05',
    title: 'Execution',
    description:
      'Shipping real digital products and evaluating grounded applications across business contexts.',
  },
  {
    step: '06',
    title: 'Learning',
    description:
      'Observing real-world results honestly to sharpen future systems, products, and decisions.',
  },
];
