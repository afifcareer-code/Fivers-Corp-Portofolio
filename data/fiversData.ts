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
  heroShowcase: '/images/hero_fivers_horizon_1795654591626.jpg',
  heroTechCore: '/images/hero_fivers_horizon_1795654591626.jpg',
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
  'fivers-labs': [
    {
      type: 'desktop',
      src: '/images/products/fivers-labs/desktop-1.webp',
      caption: 'Fivers Labs home & Boomyard game launcher',
      captionId: 'Halaman utama Fivers Labs & peluncur game Boomyard',
    },
    {
      type: 'mobile',
      src: '/images/products/fivers-labs/mobile-1.webp',
      caption: 'Mobile Boomyard gameplay preview',
      captionId: 'Pratinjau permainan Boomyard di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/fivers-labs/desktop-2.webp',
      caption: 'Boomyard active game arena',
      captionId: 'Arena permainan Boomyard siap dimainkan',
    },
    {
      type: 'mobile',
      src: '/images/products/fivers-labs/mobile-2.webp',
      caption: 'Mobile game controls & score view',
      captionId: 'Kontrol permainan & skor di ponsel',
    },
  ],
  fitmatch: [
    {
      type: 'desktop',
      src: '/images/products/fitmatch/desktop-1.webp',
      caption: 'FitMatch men’s outfit color-matching studio',
      captionId: 'Studio padu padan warna pakaian pria FitMatch',
    },
    {
      type: 'mobile',
      src: '/images/products/fitmatch/mobile-1.webp',
      caption: 'Mobile outfit color palette selector',
      captionId: 'Pemilih palet warna pakaian di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/fitmatch/desktop-2.webp',
      caption: 'Color pairing preview & clothing combinations',
      captionId: 'Pratinjau kombinasi warna pakaian pria',
    },
    {
      type: 'mobile',
      src: '/images/products/fitmatch/mobile-2.webp',
      caption: 'Mobile pairing recommendations',
      captionId: 'Rekomendasi padu padan di ponsel',
    },
  ],
  'fivers-social-intelligence': [
    {
      type: 'desktop',
      src: '/images/products/fivers-social-intelligence/desktop-1.webp',
      caption: 'Analytics dashboard preview (demo data)',
      captionId: 'Dasbor analitik (masih berlabel data demo)',
    },
    {
      type: 'mobile',
      src: '/images/products/fivers-social-intelligence/mobile-1.webp',
      caption: 'Mobile analytics summary (demo data)',
      captionId: 'Ringkasan analitik di ponsel (data demo)',
    },
    {
      type: 'desktop',
      src: '/images/products/fivers-social-intelligence/desktop-2.webp',
      caption: 'Metric breakdown charts (demo data)',
      captionId: 'Grafik rincian metrik (data demo)',
    },
    {
      type: 'mobile',
      src: '/images/products/fivers-social-intelligence/mobile-2.webp',
      caption: 'Mobile metric trends view (demo data)',
      captionId: 'Tampilan tren metrik di ponsel (data demo)',
    },
  ],
  'fivers-corp-portfolio': [
    {
      type: 'desktop',
      src: '/images/products/fivers-corp-portfolio/desktop-1.webp',
      caption: 'Company profile & product showcase overview',
      captionId: 'Profil perusahaan dengan daftar produk',
    },
    {
      type: 'mobile',
      src: '/images/products/fivers-corp-portfolio/mobile-1.webp',
      caption: 'Mobile company profile overview',
      captionId: 'Tampilan profil perusahaan di ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/fivers-corp-portfolio/desktop-2.webp',
      caption: 'Product directory & company highlights',
      captionId: 'Daftar produk & ringkasan perusahaan',
    },
    {
      type: 'mobile',
      src: '/images/products/fivers-corp-portfolio/mobile-2.webp',
      caption: 'Mobile product directory view',
      captionId: 'Daftar produk versi ponsel',
    },
  ],
  'afif-firmansyah-portfolio': [
    {
      type: 'desktop',
      src: '/images/products/afif-firmansyah-portfolio/desktop-1.webp',
      caption: 'Personal portfolio landing page preview',
      captionId: 'Pratinjau halaman utama portofolio pribadi',
    },
    {
      type: 'mobile',
      src: '/images/products/afif-firmansyah-portfolio/mobile-1.webp',
      caption: 'Mobile portfolio preview',
      captionId: 'Pratinjau portofolio versi ponsel',
    },
    {
      type: 'desktop',
      src: '/images/products/afif-firmansyah-portfolio/desktop-2.webp',
      caption: 'Selected projects & experience overview',
      captionId: 'Ringkasan proyek & pengalaman',
    },
    {
      type: 'mobile',
      src: '/images/products/afif-firmansyah-portfolio/mobile-2.webp',
      caption: 'Mobile projects overview',
      captionId: 'Daftar proyek versi ponsel',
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
        'Web-based digital wedding invitations with design catalog, pricing, and guest coordination.',
      description:
        'A digital wedding invitation site complete with a design catalog, transparent pricing, and mobile-friendly guest RSVP links.',
      focusArea: 'Digital Products & Consumer Software',
      status: 'LIVE',
      category: 'Event Platform',
      icon: 'veluna',
      hosting: 'SkyCloud',
      highlights: [
        'Complete wedding invitation catalog & pricing',
        'RSVP and guest attendance coordination',
        'Responsive editorial layout across devices',
      ],
      overview: {
        whatItIs:
          'Veluna is a live wedding invitation web platform hosted on SkyCloud, featuring a browsable theme catalog and clear pricing.',
        problemAddressed:
          'Printed invitations and scattered chat messages make it difficult to share schedule updates, venue directions, and track guest attendance on mobile devices.',
        intendedFor:
          'Couples, families, and event hosts looking for a clean, mobile-friendly digital invitation with clear package pricing.',
        whyItExists:
          'To provide a clear digital alternative to static flyers and fragmented event messaging.',
      },
      capabilities: [
        {
          title: 'Theme Catalog & Pricing',
          description:
            'Lets couples compare wedding invitation designs and transparent package pricing directly on the site.',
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
          'Veluna is live on SkyCloud with a complete wedding invitation catalog and pricing.',
        availability:
          'Live at veluna.fiverscorp.site (SkyCloud). Reach out through our Contact page for inquiries or collaboration.',
      },
      technologyApproach: {
        summary:
          'Built with responsive web architecture prioritizing fast mobile loading, readable typography, and direct guest interactions without requiring guests to install an app.',
        relatedCapabilityLabel: 'Software & Systems',
      },
      productContext:
        'Veluna demonstrates how Fivers applies software engineering and editorial design to everyday social milestones.',
      relatedIds: ['financial-tracker', 'fitmatch', 'linguaflow'],
      seo: {
        title: 'Veluna — Digital Wedding & Event Platform | Fivers Corp',
        description:
          'Veluna is a live digital wedding invitation site on SkyCloud complete with design catalog, pricing, and RSVP coordination.',
      },
      url: 'https://veluna.fiverscorp.site',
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
        'Focused personal finance software built for clear cashflow visibility, budgeting, and a 14-day trial.',
      description:
        'A personal finance web application with a 14-day trial for daily cashflow visibility, budgeting, and spending awareness.',
      focusArea: 'Consumer Software & Personal Utility',
      status: 'LIVE',
      category: 'Personal Finance',
      icon: 'finance',
      hosting: 'SkyCloud',
      highlights: [
        '14-day trial available on sign-up',
        'Income and expense categorization',
        'Clear monthly cashflow overview',
      ],
      overview: {
        whatItIs:
          'Financial Tracker is a live personal finance web application hosted on SkyCloud that helps users try and adopt daily cashflow tracking with a 14-day trial.',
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
          title: '14-Day Trial Onboarding',
          description:
            'Gives new users full access for 14 days to evaluate daily tracking and budgeting before choosing a plan.',
        },
      ],
      statusDetail: {
        summary:
          'Financial Tracker is live on SkyCloud with a front-facing overview and 14-day trial.',
        availability:
          'Live at financialtracker.fiverscorp.site (SkyCloud). Inquiries can be sent via our Contact page.',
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
          'Financial Tracker is a live personal finance web application on SkyCloud with a 14-day trial for cashflow tracking and budgeting.',
      },
      url: 'https://financialtracker.fiverscorp.site',
      visitLabel: 'Open Financial Tracker',
      snapshots: PRODUCT_SNAPSHOTS['financial-tracker'],
    },
    {
      id: 'fivers-digital-office',
      slug: 'fivers-digital-office',
      route: '/products/fivers-digital-office',
      name: 'Fivers Office',
      subtitle: 'Digital Workplace Portal',
      positioning:
        'Fivers Office is our deployed workspace coordinating documentation, notes, and internal operations.',
      description:
        'A live web workspace hosted on SkyCloud for coordinating Fivers documentation, notes, and AI-assisted daily routines.',
      focusArea: 'Internal Systems & Operations',
      status: 'LIVE',
      category: 'Digital Workplace',
      icon: 'office',
      hosting: 'SkyCloud',
      highlights: [
        'Live web portal at office.fiverscorp.site',
        'Unified internal coordination and documentation',
        'Built around real day-to-day company needs',
      ],
      overview: {
        whatItIs:
          'Fivers Office (deployed from the Fivers-World repository) is Fivers Corp’s live digital workspace hosted on SkyCloud.',
        problemAddressed:
          'A small team running software builds, experiments, and physical operations needs one place to organize notes and decisions without heavy enterprise bloat.',
        intendedFor:
          'Fivers Corp team operations and workspace coordination.',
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
            'Supports lightweight automation patterns aimed at cutting down repetitive admin tasks.',
        },
      ],
      statusDetail: {
        summary:
          'Fivers Office is live on SkyCloud as Fivers Corp’s digital office workspace.',
        availability: 'Live at office.fiverscorp.site (SkyCloud).',
      },
      technologyApproach: {
        summary:
          'Combines web workspace architecture with applied AI summaries under direct human oversight.',
        relatedCapabilityLabel: 'Applied AI & Automation',
      },
      productContext:
        'Fivers Office serves as our workspace hub where software tools and AI workflows run on real company tasks.',
      relatedIds: ['financial-tracker', 'fivers-corp-portfolio', 'linguaflow'],
      seo: {
        title: 'Fivers Office — Digital Workplace | Fivers Corp',
        description:
          'Fivers Office is Fivers Corp’s live digital workspace hosted on SkyCloud for team coordination and documentation.',
      },
      url: 'https://office.fiverscorp.site',
      visitLabel: 'Open Fivers Office',
      snapshots: PRODUCT_SNAPSHOTS['fivers-digital-office'],
    },
    {
      id: 'fivers-labs',
      slug: 'fivers-labs',
      route: '/products/fivers-labs',
      name: 'Fivers Labs',
      subtitle: 'Interactive Web Games',
      positioning:
        'Playable web game experiments from Fivers Corp, led by the browser game Boomyard.',
      description:
        'A live experimental playground featuring Boomyard, a ready-to-play web game hosted on Vercel.',
      focusArea: 'Interactive Web & Playable Experiments',
      status: 'LIVE',
      category: 'Web Game',
      icon: 'labs',
      hosting: 'Vercel',
      highlights: [
        'Boomyard game ready to play in browser',
        'No download or installation required',
        'Fast deployment on Vercel',
      ],
      overview: {
        whatItIs:
          'Fivers Labs is a live web showcase hosted on Vercel featuring Boomyard, a browser game ready to play immediately.',
        problemAddressed:
          'Testing interactive UI loops, game physics, and responsive input controls directly in the browser.',
        intendedFor:
          'Casual players and visitors exploring interactive software built at Fivers Corp.',
        whyItExists:
          'To sharpen interactive frontend engineering skills by shipping playable web experiences.',
      },
      capabilities: [
        {
          title: 'Instant Browser Gameplay',
          description:
            'Opens straight into Boomyard without sign-ups, plugins, or app store installs.',
        },
        {
          title: 'Responsive Game Controls',
          description:
            'Designed for quick play sessions across desktop and mobile screens.',
        },
        {
          title: 'Iterative Game Lab',
          description:
            'Provides a dedicated space for shipping future mini-games and interactive demos.',
        },
      ],
      statusDetail: {
        summary: 'Fivers Labs is live on Vercel with Boomyard ready to play.',
        availability: 'Live at fivers-labs.vercel.app (Vercel).',
      },
      technologyApproach: {
        summary:
          'Focuses on low-latency browser rendering and responsive state handling deployed via Vercel.',
        relatedCapabilityLabel: 'Software & Systems',
      },
      productContext:
        'Fivers Labs explores playful frontend engineering outside traditional productivity apps.',
      relatedIds: ['fitmatch', 'fiveclip', 'linguaflow'],
      seo: {
        title: 'Fivers Labs — Boomyard Browser Game | Fivers Corp',
        description:
          'Play Boomyard on Fivers Labs, a live interactive web game deployment hosted on Vercel.',
      },
      url: 'https://fivers-labs.vercel.app',
      visitLabel: 'Open Fivers Game Lab',
      snapshots: PRODUCT_SNAPSHOTS['fivers-labs'],
    },
    {
      id: 'fitmatch',
      slug: 'fitmatch',
      route: '/products/fitmatch',
      name: 'Fivers FitMatch',
      subtitle: 'Men’s Outfit Color Studio',
      positioning:
        'A browser studio for pairing and previewing men’s clothing color combinations.',
      description:
        'A live men’s outfit color-matching studio hosted on Vercel for trying clean color pairings quickly.',
      focusArea: 'Consumer Web Utility & Style Tools',
      status: 'LIVE',
      category: 'Lifestyle Utility',
      icon: 'fitmatch',
      hosting: 'Vercel',
      highlights: [
        'Men’s outfit color-matching studio',
        'Visual palette pairing previews',
        'Fast web access on Vercel',
      ],
      overview: {
        whatItIs:
          'Fivers FitMatch is a live web studio hosted on Vercel designed to help men match clothing colors effortlessly.',
        problemAddressed:
          'Choosing coordinated shirts, trousers, and outerwear colors often relies on guesswork.',
        intendedFor:
          'Men looking for quick visual color pairing references before getting dressed or shopping.',
        whyItExists:
          'To apply clean visual design to a small, everyday styling decision.',
      },
      capabilities: [
        {
          title: 'Interactive Color Pairing',
          description:
            'Lets users mix and compare top, bottom, and layer color tones in one studio view.',
        },
        {
          title: 'Balanced Palette Previews',
          description:
            'Highlights readable contrast and neutral combinations for daily wear.',
        },
        {
          title: 'Mobile-Friendly Studio',
          description:
            'Works cleanly in smartphone browsers for quick checks on the go.',
        },
      ],
      statusDetail: {
        summary: 'Fivers FitMatch is live on Vercel as a men’s color-matching studio.',
        availability: 'Live at fitmatch-mu.vercel.app (Vercel).',
      },
      technologyApproach: {
        summary:
          'Built as a lightweight, fast-loading frontend studio deployed on Vercel.',
        relatedCapabilityLabel: 'Software & Systems',
      },
      productContext:
        'FitMatch showcases focused single-purpose consumer web utilities built at Fivers Corp.',
      relatedIds: ['veluna', 'fivers-labs', 'linguaflow'],
      seo: {
        title: 'Fivers FitMatch — Men’s Outfit Color Studio | Fivers Corp',
        description:
          'Fivers FitMatch is a live men’s clothing color-matching studio hosted on Vercel.',
      },
      url: 'https://fitmatch-mu.vercel.app',
      visitLabel: 'Open FitMatch',
      snapshots: PRODUCT_SNAPSHOTS.fitmatch,
    },
    {
      id: 'linguaflow',
      slug: 'linguaflow',
      route: '/products/linguaflow',
      name: 'LinguaFlow',
      subtitle: 'Language Learning Platform',
      positioning:
        'A language learning web platform featuring login, registration, and instant guest mode.',
      description:
        'A live language learning app on Vercel supporting user login, sign-up, and guest mode for immediate practice.',
      focusArea: 'EdTech & Interactive Software',
      status: 'LIVE',
      category: 'Language Learning',
      icon: 'lingua',
      hosting: 'Vercel',
      highlights: [
        'Account login & registration flows',
        'Instant guest mode without sign-up',
        'Clean, distraction-free learning interface',
      ],
      overview: {
        whatItIs:
          'LinguaFlow is a live language learning web platform hosted on Vercel with login, registration, and guest mode access.',
        problemAddressed:
          'Many learning apps force account creation immediately and rely on noisy gamification instead of focused practice.',
        intendedFor:
          'Self-directed learners who want to jump in via guest mode or keep progress with an account.',
        whyItExists:
          'To test how clean web software can make daily language practice easier to stick with.',
      },
      capabilities: [
        {
          title: 'Login, Sign-Up & Guest Mode',
          description:
            'Allows visitors to register an account or immediately try learning sessions as a guest.',
        },
        {
          title: 'Contextual Study Sessions',
          description:
            'Organizes practice around realistic phrases and comprehension checks rather than isolated word lists.',
        },
        {
          title: 'Distraction-Free Interface',
          description:
            'Built with readable typography and calm visual pacing so learners stay focused on study.',
        },
      ],
      statusDetail: {
        summary:
          'LinguaFlow is live on Vercel with login, sign-up, and guest mode ready to access.',
        availability: 'Live at language-learning-platform-pied.vercel.app (Vercel).',
      },
      technologyApproach: {
        summary:
          'Built with modern interactive web technology focused on fast feedback and clean typography.',
        relatedCapabilityLabel: 'Software & Applied AI',
      },
      productContext:
        'LinguaFlow extends Fivers Corp’s product work into language education and everyday study habits.',
      relatedIds: ['veluna', 'fivers-labs', 'fitmatch'],
      seo: {
        title: 'LinguaFlow — Language Learning Web App | Fivers Corp',
        description:
          'LinguaFlow is a live language learning web app on Vercel featuring login, registration, and guest mode.',
      },
      url: 'https://language-learning-platform-pied.vercel.app',
      visitLabel: 'Open LinguaFlow',
      snapshots: PRODUCT_SNAPSHOTS.linguaflow,
    },
    {
      id: 'fiveclip',
      slug: 'fiveclip',
      route: '/products/fiveclip',
      name: 'FIVECLIP Chronicles',
      subtitle: 'Digital Media & Content Project',
      positioning:
        'FIVECLIP Chronicles is a live web showcase for Fivers’ digital media and short-form content workflows.',
      description:
        'A live web project hosted on Vercel presenting FIVECLIP Chronicles and digital media storytelling.',
      focusArea: 'Digital Media & Content Systems',
      status: 'LIVE',
      category: 'Digital Media',
      icon: 'clip',
      hosting: 'Vercel',
      highlights: [
        'Live deployment at fiveclip-chronicles.fiverscorp.site',
        'Short-form content & storytelling showcase',
        'Hosted on Vercel',
      ],
      overview: {
        whatItIs:
          'FIVECLIP Chronicles is a live web deployment hosted on Vercel under the Fivers Corp media initiative.',
        problemAddressed:
          'Organizing short-form media outputs and storytelling experiments in one accessible web destination.',
        intendedFor:
          'Readers, viewers, and creators following Fivers Corp’s media experiments.',
        whyItExists:
          'To publish and organize media workflows cleanly on the web.',
      },
      capabilities: [
        {
          title: 'Media Showcase Delivery',
          description:
            'Presents FIVECLIP Chronicles cleanly across desktop and mobile web browsers.',
        },
        {
          title: 'Editorial Workflow Foundation',
          description:
            'Supports repeatable short-form content formatting and publishing experiments.',
        },
        {
          title: 'Fast Web Hosting',
          description:
            'Served on Vercel under a custom Fivers Corp subdomain.',
        },
      ],
      statusDetail: {
        summary: 'FIVECLIP Chronicles is live on Vercel.',
        availability: 'Live at fiveclip-chronicles.fiverscorp.site (Vercel).',
      },
      technologyApproach: {
        summary:
          'Combines clean editorial web layout with media workflow experimentation deployed on Vercel.',
        relatedCapabilityLabel: 'Applied AI & Digital Media',
      },
      productContext:
        'FIVECLIP Chronicles anchors Fivers Corp’s digital media and content workflow line.',
      relatedIds: ['fivers-social-intelligence', 'fivers-labs', 'fivers-corp-portfolio'],
      seo: {
        title: 'FIVECLIP Chronicles — Digital Media | Fivers Corp',
        description:
          'FIVECLIP Chronicles is live on Vercel at fiveclip-chronicles.fiverscorp.site.',
      },
      url: 'https://fiveclip-chronicles.fiverscorp.site',
      visitLabel: 'Open FIVECLIP Chronicles',
      snapshots: PRODUCT_SNAPSHOTS.fiveclip,
    },
    {
      id: 'fivers-corp-portfolio',
      slug: 'fivers-corp-portfolio',
      route: '/products/fivers-corp-portfolio',
      name: 'Fivers Corp Portfolio',
      subtitle: 'Company Profile & Product Index',
      positioning:
        'The company profile deployment listing Fivers Corp’s products and active initiatives.',
      description:
        'A live company profile site hosted on Vercel showcasing Fivers Corp’s overview and product lineup.',
      focusArea: 'Brand Presence & Product Catalog',
      status: 'LIVE',
      category: 'Company Profile',
      icon: 'corp',
      hosting: 'Vercel',
      highlights: [
        'Company overview and product listing',
        'Deployed live on Vercel',
        'Clean portfolio navigation across devices',
      ],
      overview: {
        whatItIs:
          'Fivers Corp Portfolio is a live company profile site deployed on Vercel that indexes Fivers Corp’s product roster.',
        problemAddressed:
          'Visitors need a single reference page showing what Fivers Corp builds across its repositories.',
        intendedFor:
          'Collaborators, prospective partners, and visitors exploring Fivers Corp’s catalog.',
        whyItExists:
          'To keep company capabilities and live web projects organized in one shareable link.',
      },
      capabilities: [
        {
          title: 'Product Directory',
          description:
            'Gathers active Fivers Corp projects into a browsable web catalog.',
        },
        {
          title: 'Company Profile Presentation',
          description:
            'Communicates studio focus, engineering work, and contact routes clearly.',
        },
        {
          title: 'Responsive Web Hosting',
          description:
            'Hosted on Vercel for fast delivery across mobile and desktop.',
        },
      ],
      statusDetail: {
        summary: 'Fivers Corp Portfolio is live on Vercel.',
        availability: 'Live at fivers-corp-portofolio.vercel.app (Vercel).',
      },
      technologyApproach: {
        summary:
          'Modern web profile architecture deployed cleanly on Vercel.',
        relatedCapabilityLabel: 'Software & Systems',
      },
      productContext:
        'Serves as the live company portfolio deployment alongside the main Fivers Corp site.',
      relatedIds: ['afif-firmansyah-portfolio', 'fivers-digital-office', 'veluna'],
      seo: {
        title: 'Fivers Corp Portfolio — Company Profile | Fivers Corp',
        description:
          'Fivers Corp Portfolio is a live company profile site on Vercel displaying the Fivers product catalog.',
      },
      url: 'https://fivers-corp-portofolio.vercel.app',
      visitLabel: 'Open Fivers Corp Portfolio',
      snapshots: PRODUCT_SNAPSHOTS['fivers-corp-portfolio'],
    },
    {
      id: 'afif-firmansyah-portfolio',
      slug: 'afif-firmansyah-portfolio',
      route: '/products/afif-firmansyah-portfolio',
      name: 'Afif Firmansyah Portfolio',
      subtitle: 'Founder Personal Website',
      positioning:
        'Founder portfolio site linked to afiffirmansyah.com, currently awaiting server recovery.',
      description:
        'Personal portfolio website for Afif Firmansyah pointing to afiffirmansyah.com. The domain is currently returning a 502 error and will resume normally once fixed.',
      focusArea: 'Personal Brand & Engineering Portfolio',
      status: 'IN DEVELOPMENT',
      category: 'Personal Portfolio',
      icon: 'portfolio',
      highlights: [
        'Linked directly to afiffirmansyah.com',
        'Currently under maintenance (HTTP 502)',
        'Will serve normally once server recovery finishes',
      ],
      overview: {
        whatItIs:
          'Afif Firmansyah Portfolio is the personal portfolio website for Fivers Corp’s founder, linked to afiffirmansyah.com.',
        problemAddressed:
          'Collecting personal engineering projects, background, and contact links under a dedicated personal domain.',
        intendedFor:
          'Recruiters, collaborators, and visitors wanting to learn more about Afif Firmansyah.',
        whyItExists:
          'To provide a permanent personal hub alongside Fivers Corp’s product sites.',
      },
      capabilities: [
        {
          title: 'Personal Project Archive',
          description:
            'Showcases software builds, experiments, and background details under afiffirmansyah.com.',
        },
        {
          title: 'Direct Domain Link',
          description:
            'Already wired to afiffirmansyah.com so visitors reach the live site automatically once hosting is restored.',
        },
        {
          title: 'Ongoing Maintenance',
          description:
            'Currently listed while server recovery (502 error) is being resolved.',
        },
      ],
      statusDetail: {
        summary:
          'Not live right now — afiffirmansyah.com returned HTTP 502 during the latest check. The link is intentionally listed so it opens normally once fixed.',
        availability: 'Awaiting server fix at afiffirmansyah.com (currently HTTP 502).',
      },
      technologyApproach: {
        summary:
          'Dedicated portfolio site deployment connected to the custom afiffirmansyah.com domain.',
        relatedCapabilityLabel: 'Software & Systems',
      },
      productContext:
        'Connects founder background directly to Fivers Corp’s product lineup.',
      relatedIds: ['fivers-corp-portfolio', 'fivers-digital-office', 'veluna'],
      seo: {
        title: 'Afif Firmansyah Portfolio | Fivers Corp',
        description:
          'Founder personal portfolio website linked to afiffirmansyah.com (currently undergoing server recovery).',
      },
      url: 'https://afiffirmansyah.com',
      visitLabel: 'Open Portfolio',
      snapshots: PRODUCT_SNAPSHOTS['afif-firmansyah-portfolio'],
    },
    {
      id: 'fivers-social-intelligence',
      slug: 'fivers-social-intelligence',
      route: '/products/fivers-social-intelligence',
      name: 'Fivers Social Intelligence',
      subtitle: 'Social Analytics Dashboard (Demo)',
      positioning:
        'An analytics dashboard deployment currently labeled with demo data for testing interface and reporting flows.',
      description:
        'A live analytics dashboard hosted on Vercel for exploring social insights; charts are currently populated with demo data.',
      focusArea: 'Data & Social Analytics',
      status: 'EXPERIMENT',
      category: 'Analytics Demo',
      icon: 'social',
      hosting: 'Vercel',
      highlights: [
        'Live analytics dashboard UI on Vercel',
        'Clearly labeled demo dataset',
        'Explores social performance reporting views',
      ],
      overview: {
        whatItIs:
          'Fivers Social Intelligence is an experimental analytics dashboard deployed on Vercel. All metrics currently shown are explicitly labeled as demo data.',
        problemAddressed:
          'Testing clean social performance dashboards and chart layouts before connecting live data feeds.',
        intendedFor:
          'Internal review and visitors exploring Fivers Corp’s data visualization prototypes.',
        whyItExists:
          'To validate social analytics UI patterns using realistic sample metrics first.',
      },
      capabilities: [
        {
          title: 'Analytics Dashboard Layout',
          description:
            'Presents high-level engagement summaries, trends, and comparative cards clearly.',
        },
        {
          title: 'Demo Data Transparency',
          description:
            'Labels placeholder figures clearly as demo data so visitors know live connectors are not active yet.',
        },
        {
          title: 'Vercel Preview Hosting',
          description:
            'Deployed online so interface refinements can be tested directly in the browser.',
        },
      ],
      statusDetail: {
        summary:
          'Accessible online on Vercel as an experimental dashboard running on demo data.',
        availability: 'Live demo at fiverssocialintelligence.vercel.app (Vercel · demo data).',
      },
      technologyApproach: {
        summary:
          'Responsive web analytics interface built to evaluate data presentation before backend ingestion.',
        relatedCapabilityLabel: 'Data & Intelligence',
      },
      productContext:
        'Fivers Social Intelligence complements our media projects like FIVECLIP Chronicles by prototyping reporting views.',
      relatedIds: ['fiveclip', 'forex-agent', 'financial-tracker'],
      seo: {
        title: 'Fivers Social Intelligence — Analytics Demo | Fivers Corp',
        description:
          'Fivers Social Intelligence is an experimental analytics dashboard on Vercel currently labeled with demo data.',
      },
      url: 'https://fiverssocialintelligence.vercel.app',
      visitLabel: 'Open Dashboard Demo',
      snapshots: PRODUCT_SNAPSHOTS['fivers-social-intelligence'],
    },
    {
      id: 'forex-agent',
      slug: 'forex-agent',
      route: '/products/forex-agent',
      name: 'Fivers FX Pilot',
      subtitle: 'Experimental Market Research',
      positioning:
        'An experimental market research web app deployed on Vercel for organizing economic updates and analytical checklists.',
      description:
        'Fivers FX Pilot is an experimental market research project on Vercel for organizing macroeconomic notes and analytical checklists.',
      focusArea: 'Market Research & Data Analysis',
      status: 'EXPERIMENT',
      category: 'Experimental Market Research',
      icon: 'forex',
      hosting: 'Vercel',
      highlights: [
        'Deployed live at fxpilot.fiverscorp.site',
        'Market context synthesis for internal study',
        'Human-reviewed decision-support checklists',
      ],
      overview: {
        whatItIs:
          'Fivers FX Pilot is an experimental market research web app hosted on Vercel to study how software and AI organize macroeconomic notes.',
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
            'Experiments with organizing macroeconomic releases and market observations into readable briefs.',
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
          'Fivers FX Pilot is accessible online on Vercel strictly as an experimental market research tool. It is not a financial advisor or guaranteed system.',
        availability:
          'Live experiment at fxpilot.fiverscorp.site (Vercel) — subject to strict market risk limitations.',
      },
      technologyApproach: {
        summary:
          'Explores organized data presentation and applied AI synthesis for research workflows under human oversight.',
        relatedCapabilityLabel: 'Data & Intelligence',
      },
      productContext:
        'Fivers FX Pilot explores analytical research tooling inside Fivers Corp with explicit risk boundaries.',
      relatedIds: ['financial-tracker', 'fivers-social-intelligence', 'fivers-digital-office'],
      seo: {
        title: 'Fivers FX Pilot — Experimental Market Research | Fivers Corp',
        description:
          'Fivers FX Pilot is an experimental Fivers Corp market research project hosted on Vercel. Not investment advice.',
      },
      url: 'https://fxpilot.fiverscorp.site',
      visitLabel: 'Open FX Pilot',
      disclaimer:
        'Financial Risk Disclaimer: Fivers FX Pilot is an experimental market research project. Financial markets involve substantial risk of loss and are not suitable for every individual. Nothing presented here constitutes financial or investment advice.',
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
        'Situs undangan pernikahan digital dengan katalog desain, daftar harga, dan fitur RSVP tamu.',
      description:
        'Situs undangan pernikahan digital lengkap dengan katalog tema, informasi harga, dan tautan RSVP tamu yang nyaman di ponsel.',
      focusArea: 'Produk Digital & Perangkat Lunak Konsumen',
      status: 'LIVE',
      category: 'Platform Acara',
      icon: 'veluna',
      hosting: 'SkyCloud',
      highlights: [
        'Katalog undangan pernikahan dan harga yang jelas',
        'Pengelolaan RSVP dan daftar kehadiran tamu',
        'Tampilan responsif di ponsel maupun desktop',
      ],
      overview: {
        whatItIs:
          'Veluna adalah situs undangan pernikahan digital aktif di SkyCloud yang dilengkapi katalog desain dan daftar harga.',
        problemAddressed:
          'Undangan cetak dan pesan obrolan yang tersebar menyulitkan penyampaian pembaruan jadwal, lokasi, dan pencatatan kehadiran tamu di ponsel.',
        intendedFor:
          'Pasangan, keluarga, dan penyelenggara acara yang membutuhkan undangan digital dengan pilihan tema dan harga yang terbuka.',
        whyItExists:
          'Menghadirkan alternatif web yang bersih dan mudah dibuka dibanding selebaran statis atau pesan grup yang berantakan.',
      },
      capabilities: [
        {
          title: 'Katalog Tema & Daftar Harga',
          description:
            'Memudahkan calon pengantin membandingkan pilihan desain undangan dan paket harga langsung di situs.',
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
          'Veluna aktif di SkyCloud sebagai situs undangan pernikahan lengkap dengan katalog dan harga.',
        availability:
          'Aktif di veluna.fiverscorp.site (SkyCloud). Hubungi kami melalui halaman Kontak untuk pertanyaan atau kerja sama.',
      },
      technologyApproach: {
        summary:
          'Dibangun dengan arsitektur web responsif yang mengutamakan kecepatan muat di ponsel, tipografi rapi, dan alur RSVP langsung.',
        relatedCapabilityLabel: 'Perangkat Lunak & Sistem',
      },
      productContext:
        'Veluna menunjukkan penerapan rekayasa web dan desain antarmuka Fivers Corp untuk kebutuhan acara sehari-hari.',
      relatedIds: ['financial-tracker', 'fitmatch', 'linguaflow'],
      seo: {
        title: 'Veluna — Platform Undangan Pernikahan Digital | Fivers Corp',
        description:
          'Veluna adalah situs undangan pernikahan digital aktif di SkyCloud lengkap dengan katalog tema, harga, dan RSVP tamu.',
      },
      url: 'https://veluna.fiverscorp.site',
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
        'Aplikasi web keuangan pribadi dengan masa uji coba 14 hari untuk memantau arus kas dan anggaran bulanan.',
      description:
        'Aplikasi web keuangan pribadi dengan trial 14 hari untuk mencatat pemasukan, pengeluaran harian, dan anggaran bulanan.',
      focusArea: 'Perangkat Lunak Konsumen & Utilitas Pribadi',
      status: 'LIVE',
      category: 'Keuangan Pribadi',
      icon: 'finance',
      hosting: 'SkyCloud',
      highlights: [
        'Tersedia masa coba (trial) 14 hari',
        'Kategorisasi pemasukan dan pengeluaran harian',
        'Ringkasan arus kas bulanan yang jelas',
      ],
      overview: {
        whatItIs:
          'Financial Tracker adalah aplikasi web keuangan pribadi aktif di SkyCloud dengan halaman depan dan akses trial 14 hari.',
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
          title: 'Masa Coba 14 Hari',
          description:
            'Memberi pengguna baru akses selama 14 hari untuk mencoba pencatatan harian sebelum memilih paket.',
        },
      ],
      statusDetail: {
        summary:
          'Financial Tracker aktif di SkyCloud lengkap dengan halaman depan aplikasi keuangan dan trial 14 hari.',
        availability:
          'Aktif di financialtracker.fiverscorp.site (SkyCloud). Pertanyaan terkait aplikasi ini dapat dikirim lewat halaman Kontak.',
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
          'Financial Tracker adalah aplikasi web keuangan pribadi aktif di SkyCloud dengan trial 14 hari untuk mencatat arus kas.',
      },
      url: 'https://financialtracker.fiverscorp.site',
      visitLabel: 'Buka Financial Tracker',
      snapshots: PRODUCT_SNAPSHOTS['financial-tracker'],
    },
    {
      id: 'fivers-digital-office',
      slug: 'fivers-digital-office',
      route: '/products/fivers-digital-office',
      name: 'Fivers Office',
      subtitle: 'Portal Ruang Kerja Digital',
      positioning:
        'Fivers Office adalah ruang kerja digital yang aktif di SkyCloud untuk dokumentasi dan koordinasi harian.',
      description:
        'Ruang kerja web Fivers Office yang aktif di SkyCloud untuk menyatukan dokumentasi proyek dan alur kerja internal.',
      focusArea: 'Sistem & Operasional Internal',
      status: 'LIVE',
      category: 'Ruang Kerja Digital',
      icon: 'office',
      hosting: 'SkyCloud',
      highlights: [
        'Aktif online di office.fiverscorp.site',
        'Koordinasi catatan dan dokumentasi internal',
        'Dibangun sesuai kebutuhan tim kecil Fivers Corp',
      ],
      overview: {
        whatItIs:
          'Fivers Office (dari repositori Fivers-World) adalah ruang kerja digital Fivers Corp yang sudah aktif di SkyCloud.',
        problemAddressed:
          'Tim kecil yang mengerjakan perangkat lunak, riset, dan operasional lapangan membutuhkan satu tempat untuk merapikan catatan tanpa kerumitan alat enterprise.',
        intendedFor:
          'Kebutuhan operasional dan koordinasi internal Fivers Corp.',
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
            'Mendukung alur otomasi ringan guna mengurangi pekerjaan administratif yang berulang.',
        },
      ],
      statusDetail: {
        summary: 'Fivers Office sudah aktif di SkyCloud.',
        availability: 'Aktif di office.fiverscorp.site (SkyCloud).',
      },
      technologyApproach: {
        summary:
          'Memadukan arsitektur ruang kerja web dengan ringkasan AI terapan di bawah kendali langsung tim.',
        relatedCapabilityLabel: 'AI Terapan & Otomasi',
      },
      productContext:
        'Fivers Office menjadi pusat kerja digital bagi proyek dan catatan harian tim Fivers Corp.',
      relatedIds: ['financial-tracker', 'fivers-corp-portfolio', 'linguaflow'],
      seo: {
        title: 'Fivers Office — Ruang Kerja Digital | Fivers Corp',
        description:
          'Fivers Office adalah ruang kerja digital Fivers Corp yang aktif di SkyCloud untuk koordinasi dan dokumentasi tim.',
      },
      url: 'https://office.fiverscorp.site',
      visitLabel: 'Buka Fivers Office',
      snapshots: PRODUCT_SNAPSHOTS['fivers-digital-office'],
    },
    {
      id: 'fivers-labs',
      slug: 'fivers-labs',
      route: '/products/fivers-labs',
      name: 'Fivers Labs',
      subtitle: 'Game Web Interaktif',
      positioning:
        'Wadah eksperimen game web dari Fivers Corp, termasuk game Boomyard yang sudah siap dimainkan.',
      description:
        'Halaman eksperimen interaktif aktif di Vercel dengan game Boomyard yang langsung siap dimainkan di peramban.',
      focusArea: 'Web Interaktif & Game',
      status: 'LIVE',
      category: 'Game Web',
      icon: 'labs',
      hosting: 'Vercel',
      highlights: [
        'Game Boomyard siap dimainkan langsung',
        'Tanpa unduhan atau instalasi tambahan',
        'Berjalan cepat melalui hosting Vercel',
      ],
      overview: {
        whatItIs:
          'Fivers Labs adalah halaman proyek interaktif aktif di Vercel yang menghadirkan game web Boomyard siap dimainkan.',
        problemAddressed:
          'Menguji responsivitas kontrol, animasi, dan pengalaman bermain langsung di peramban.',
        intendedFor:
          'Pengunjung umum dan penikmat game ringan di peramban web.',
        whyItExists:
          'Mengasah kemampuan rekayasa antarmuka interaktif melalui produk permainan yang langsung bisa dicoba.',
      },
      capabilities: [
        {
          title: 'Main Langsung di Peramban',
          description:
            'Boomyard dapat langsung dibuka dan dimainkan tanpa daftar akun atau memasang aplikasi.',
        },
        {
          title: 'Kontrol Responsif',
          description:
            'Dirancang agar nyaman dimainkan baik di layar desktop maupun ponsel.',
        },
        {
          title: 'Ruang Eksperimen Game',
          description:
            'Menjadi tempat rilis game web dan demo interaktif berikutnya dari Fivers Corp.',
        },
      ],
      statusDetail: {
        summary: 'Fivers Labs aktif di Vercel dengan game Boomyard siap dimainkan.',
        availability: 'Aktif di fivers-labs.vercel.app (Vercel).',
      },
      technologyApproach: {
        summary:
          'Mengutamakan respons input cepat dan tampilan ringan di peramban yang di-deploy lewat Vercel.',
        relatedCapabilityLabel: 'Perangkat Lunak & Sistem',
      },
      productContext:
        'Fivers Labs memperlihatkan sisi eksplorasi web interaktif di luar aplikasi produktivitas.',
      relatedIds: ['fitmatch', 'fiveclip', 'linguaflow'],
      seo: {
        title: 'Fivers Labs — Game Boomyard | Fivers Corp',
        description:
          'Mainkan game Boomyard di Fivers Labs, proyek game web interaktif Fivers Corp yang aktif di Vercel.',
      },
      url: 'https://fivers-labs.vercel.app',
      visitLabel: 'Open Fivers Game Lab',
      snapshots: PRODUCT_SNAPSHOTS['fivers-labs'],
    },
    {
      id: 'fitmatch',
      slug: 'fitmatch',
      route: '/products/fitmatch',
      name: 'Fivers FitMatch',
      subtitle: 'Studio Padu Padan Warna Pakaian Pria',
      positioning:
        'Studio web untuk membantu memadukan dan meninjau kombinasi warna pakaian pria.',
      description:
        'Studio padu padan warna pakaian pria berbasis web yang aktif di Vercel untuk mencoba kombinasi warna dengan cepat.',
      focusArea: 'Utilitas Web Konsumen & Gaya Hidup',
      status: 'LIVE',
      category: 'Utilitas Gaya',
      icon: 'fitmatch',
      hosting: 'Vercel',
      highlights: [
        'Studio padu padan warna pakaian pria',
        'Pratinjau kombinasi warna atasan dan bawahan',
        'Akses cepat lewat hosting Vercel',
      ],
      overview: {
        whatItIs:
          'Fivers FitMatch adalah studio web aktif di Vercel untuk membantu memilih padu padan warna pakaian pria.',
        problemAddressed:
          'Memilih warna baju, celana, dan luaran yang serasi sering kali hanya mengandalkan tebakan.',
        intendedFor:
          'Pria yang ingin referensi visual padu padan warna pakaian sebelum berpakaian atau berbelanja.',
        whyItExists:
          'Menerapkan desain visual yang bersih pada kebutuhan memilih pakaian sehari-hari.',
      },
      capabilities: [
        {
          title: 'Padu Padan Warna Interaktif',
          description:
            'Memungkinkan pengguna mencoba dan membandingkan warna atasan, bawahan, serta luaran dalam satu layar.',
        },
        {
          title: 'Pratinjau Palet Seimbang',
          description:
            'Menampilkan kontras dan kombinasi warna netral yang nyaman dilihat untuk pemakaian harian.',
        },
        {
          title: 'Nyaman di Ponsel',
          description:
            'Berjalan ringan di peramban ponsel agar mudah dibuka kapan saja.',
        },
      ],
      statusDetail: {
        summary: 'Fivers FitMatch aktif di Vercel sebagai studio padu padan warna pakaian pria.',
        availability: 'Aktif di fitmatch-mu.vercel.app (Vercel).',
      },
      technologyApproach: {
        summary:
          'Dibangun sebagai aplikasi web ringan dengan respons visual cepat di hosting Vercel.',
        relatedCapabilityLabel: 'Perangkat Lunak & Sistem',
      },
      productContext:
        'FitMatch memperluas portofolio utilitas web konsumen yang ringkas dari Fivers Corp.',
      relatedIds: ['veluna', 'fivers-labs', 'linguaflow'],
      seo: {
        title: 'Fivers FitMatch — Padu Padan Warna Pakaian Pria | Fivers Corp',
        description:
          'Fivers FitMatch adalah studio web padu padan warna pakaian pria yang aktif di Vercel.',
      },
      url: 'https://fitmatch-mu.vercel.app',
      visitLabel: 'Buka FitMatch',
      snapshots: PRODUCT_SNAPSHOTS.fitmatch,
    },
    {
      id: 'linguaflow',
      slug: 'linguaflow',
      route: '/products/linguaflow',
      name: 'LinguaFlow',
      subtitle: 'Aplikasi Pembelajaran Bahasa',
      positioning:
        'Platform pembelajaran bahasa berbasis web yang menyediakan login, daftar akun, dan mode tamu.',
      description:
        'Aplikasi belajar bahasa aktif di Vercel yang mendukung fitur login, pendaftaran akun, dan mode tamu tanpa perlu mendaftar.',
      focusArea: 'EdTech & Perangkat Lunak Interaktif',
      status: 'LIVE',
      category: 'Pembelajaran Bahasa',
      icon: 'lingua',
      hosting: 'Vercel',
      highlights: [
        'Tersedia login, daftar, dan mode tamu',
        'Akses latihan langsung tanpa hambatan awal',
        'Antarmuka tenang bebas distraksi',
      ],
      overview: {
        whatItIs:
          'LinguaFlow adalah aplikasi web pembelajaran bahasa aktif di Vercel yang dilengkapi halaman login, daftar, dan mode tamu.',
        problemAddressed:
          'Banyak aplikasi bahasa memaksa pengguna membuat akun sejak awal dan dipenuhi gamifikasi yang ramai.',
        intendedFor:
          'Pembelajar mandiri yang ingin mencoba langsung lewat mode tamu atau menyimpan progres lewat akun.',
        whyItExists:
          'Menguji bagaimana antarmuka web yang bersih membantu membangun rutinitas belajar bahasa harian.',
      },
      capabilities: [
        {
          title: 'Login, Daftar & Mode Tamu',
          description:
            'Pengguna dapat membuat akun baru, masuk kembali, atau langsung mencoba aplikasi melalui mode tamu.',
        },
        {
          title: 'Sesi Belajar Kontekstual',
          description:
            'Menyusun latihan dari frasa sehari-hari dan dialog singkat, bukan sekadar daftar kata terpisah.',
        },
        {
          title: 'Antarmuka Bebas Distraksi',
          description:
            'Dirancang dengan tipografi bersih dan tata letak lega agar perhatian pengguna tetap pada materi belajar.',
        },
      ],
      statusDetail: {
        summary:
          'LinguaFlow sudah aktif di Vercel lengkap dengan halaman login, daftar, dan mode tamu.',
        availability: 'Aktif di language-learning-platform-pied.vercel.app (Vercel).',
      },
      technologyApproach: {
        summary:
          'Dibangun dengan teknologi web interaktif agar pengguna mendapatkan umpan balik latihan yang cepat dan jelas.',
        relatedCapabilityLabel: 'Perangkat Lunak & AI Terapan',
      },
      productContext:
        'LinguaFlow memperluas karya produk Fivers Corp ke ranah pendidikan digital.',
      relatedIds: ['veluna', 'fivers-labs', 'fitmatch'],
      seo: {
        title: 'LinguaFlow — Aplikasi Pembelajaran Bahasa | Fivers Corp',
        description:
          'LinguaFlow adalah aplikasi pembelajaran bahasa aktif di Vercel dengan login, daftar, dan mode tamu.',
      },
      url: 'https://language-learning-platform-pied.vercel.app',
      visitLabel: 'Buka LinguaFlow',
      snapshots: PRODUCT_SNAPSHOTS.linguaflow,
    },
    {
      id: 'fiveclip',
      slug: 'fiveclip',
      route: '/products/fiveclip',
      name: 'FIVECLIP Chronicles',
      subtitle: 'Media Digital & Konten',
      positioning:
        'FIVECLIP Chronicles adalah situs aktif di Vercel untuk lini media digital dan konten Fivers Corp.',
      description:
        'Situs FIVECLIP Chronicles yang aktif di Vercel sebagai etalase cerita dan alur konten media digital Fivers Corp.',
      focusArea: 'Media Digital & Sistem Konten',
      status: 'LIVE',
      category: 'Media Digital',
      icon: 'clip',
      hosting: 'Vercel',
      highlights: [
        'Aktif online di fiveclip-chronicles.fiverscorp.site',
        'Etalase konten dan proyek media digital',
        'Hosting cepat di Vercel',
      ],
      overview: {
        whatItIs:
          'FIVECLIP Chronicles adalah proyek web media digital aktif dari Fivers Corp yang di-deploy di Vercel.',
        problemAddressed:
          'Menyatukan publikasi konten pendek dan catatan media dalam satu alamat web yang mudah diakses.',
        intendedFor:
          'Pembaca, penonton, dan kolaborator yang mengikuti eksperimen media Fivers Corp.',
        whyItExists:
          'Menyajikan karya media digital dan uji coba format konten secara rapi di web.',
      },
      capabilities: [
        {
          title: 'Penyajian Media Digital',
          description:
            'Menampilkan FIVECLIP Chronicles secara bersih di layar desktop maupun ponsel.',
        },
        {
          title: 'Landasan Alur Editorial',
          description:
            'Mendukung penyusunan konten pendek yang konsisten untuk publikasi web.',
        },
        {
          title: 'Akses Cepat di Vercel',
          description:
            'Berjalan pada subdomain khusus Fivers Corp dengan performa muat yang ringan.',
        },
      ],
      statusDetail: {
        summary: 'FIVECLIP Chronicles sudah aktif di Vercel.',
        availability: 'Aktif di fiveclip-chronicles.fiverscorp.site (Vercel).',
      },
      technologyApproach: {
        summary:
          'Memadukan tata letak editorial web yang rapi dengan hosting Vercel.',
        relatedCapabilityLabel: 'AI Terapan & Media Digital',
      },
      productContext:
        'FIVECLIP Chronicles menjadi etalase utama lini media digital di Fivers Corp.',
      relatedIds: ['fivers-social-intelligence', 'fivers-labs', 'fivers-corp-portfolio'],
      seo: {
        title: 'FIVECLIP Chronicles — Media Digital | Fivers Corp',
        description:
          'FIVECLIP Chronicles adalah situs media digital Fivers Corp yang aktif di Vercel.',
      },
      url: 'https://fiveclip-chronicles.fiverscorp.site',
      visitLabel: 'Buka FIVECLIP Chronicles',
      snapshots: PRODUCT_SNAPSHOTS.fiveclip,
    },
    {
      id: 'fivers-corp-portfolio',
      slug: 'fivers-corp-portfolio',
      route: '/products/fivers-corp-portfolio',
      name: 'Fivers Corp Portfolio',
      subtitle: 'Profil Perusahaan & Daftar Produk',
      positioning:
        'Situs profil perusahaan Fivers Corp di Vercel yang memuat ringkasan usaha dan daftar produk.',
      description:
        'Situs profil perusahaan aktif di Vercel yang menyajikan informasi Fivers Corp beserta daftar produknya.',
      focusArea: 'Identitas Perusahaan & Katalog Produk',
      status: 'LIVE',
      category: 'Profil Perusahaan',
      icon: 'corp',
      hosting: 'Vercel',
      highlights: [
        'Profil perusahaan dengan daftar produk',
        'Aktif online di Vercel',
        'Tampilan responsif lintas perangkat',
      ],
      overview: {
        whatItIs:
          'Fivers Corp Portfolio adalah situs profil perusahaan yang aktif di Vercel untuk menampilkan daftar produk Fivers Corp.',
        problemAddressed:
          'Pengunjung membutuhkan satu halaman rujukan yang merangkum produk dan inisiatif yang telah dibuat.',
        intendedFor:
          'Mitra, calon kolaborator, dan pengunjung yang ingin melihat katalog Fivers Corp.',
        whyItExists:
          'Menjaga daftar proyek aktif tetap mudah dibagikan dalam satu tautan.',
      },
      capabilities: [
        {
          title: 'Daftar Produk',
          description:
            'Mengumpulkan produk web Fivers Corp dalam satu katalog yang mudah ditelusuri.',
        },
        {
          title: 'Profil Perusahaan',
          description:
            'Memperkenalkan arah kerja, kemampuan utama, dan cara menghubungi Fivers Corp.',
        },
        {
          title: 'Hosting Responsif',
          description:
            'Di-deploy di Vercel agar cepat dibuka di ponsel maupun desktop.',
        },
      ],
      statusDetail: {
        summary: 'Fivers Corp Portfolio aktif di Vercel.',
        availability: 'Aktif di fivers-corp-portofolio.vercel.app (Vercel).',
      },
      technologyApproach: {
        summary:
          'Arsitektur web profil modern yang ringan dan di-deploy melalui Vercel.',
        relatedCapabilityLabel: 'Perangkat Lunak & Sistem',
      },
      productContext:
        'Mendampingi situs utama Fivers Corp sebagai etalase profil perusahaan dan produk.',
      relatedIds: ['afif-firmansyah-portfolio', 'fivers-digital-office', 'veluna'],
      seo: {
        title: 'Fivers Corp Portfolio — Profil Perusahaan | Fivers Corp',
        description:
          'Fivers Corp Portfolio adalah situs profil perusahaan aktif di Vercel dengan daftar produk Fivers Corp.',
      },
      url: 'https://fivers-corp-portofolio.vercel.app',
      visitLabel: 'Buka Fivers Corp Portfolio',
      snapshots: PRODUCT_SNAPSHOTS['fivers-corp-portfolio'],
    },
    {
      id: 'afif-firmansyah-portfolio',
      slug: 'afif-firmansyah-portfolio',
      route: '/products/afif-firmansyah-portfolio',
      name: 'Afif Firmansyah Portfolio',
      subtitle: 'Situs Pribadi Pendiri',
      positioning:
        'Portofolio pribadi pendiri yang mengarah ke afiffirmansyah.com dan saat ini sedang menunggu pemulihan server.',
      description:
        'Situs portofolio pribadi Afif Firmansyah dengan tautan langsung ke afiffirmansyah.com. Saat ini masih mengalami error 502 dan akan berjalan normal begitu perbaikan selesai.',
      focusArea: 'Portofolio Pribadi & Rekayasa Web',
      status: 'IN DEVELOPMENT',
      category: 'Portofolio Pribadi',
      icon: 'portfolio',
      highlights: [
        'Tautan langsung mengarah ke afiffirmansyah.com',
        'Saat ini masih error 502 (menunggu perbaikan)',
        'Langsung aktif normal begitu server pulih',
      ],
      overview: {
        whatItIs:
          'Afif Firmansyah Portfolio adalah situs portofolio pribadi pendiri Fivers Corp yang terhubung ke domain afiffirmansyah.com.',
        problemAddressed:
          'Menyatukan arsip proyek, latar belakang, dan informasi kontak pribadi di satu domain khusus.',
        intendedFor:
          'Mitra kerja, perekrut, dan pengunjung yang ingin mengenal lebih jauh rekam jejak Afif Firmansyah.',
        whyItExists:
          'Menyediakan halaman pribadi permanen yang berdampingan dengan katalog produk Fivers Corp.',
      },
      capabilities: [
        {
          title: 'Arsip Proyek Pribadi',
          description:
            'Menampilkan karya perangkat lunak, eksperimen, dan pengalaman di domain afiffirmansyah.com.',
        },
        {
          title: 'Tautan Domain Langsung',
          description:
            'Sudah diarahkan ke afiffirmansyah.com sehingga langsung berfungsi normal saat server kembali aktif.',
        },
        {
          title: 'Pemulihan Layanan',
          description:
            'Saat ini masih dalam tahap perbaikan kendala error 502.',
        },
      ],
      statusDetail: {
        summary:
          'Belum live saat dicek terakhir (error 502). Tetap dicantumkan beserta tautan ke afiffirmansyah.com agar langsung berjalan normal begitu selesai diperbaiki.',
        availability: 'Menunggu perbaikan server di afiffirmansyah.com (error 502).',
      },
      technologyApproach: {
        summary:
          'Situs portofolio pribadi terpisah yang terhubung langsung ke domain afiffirmansyah.com.',
        relatedCapabilityLabel: 'Perangkat Lunak & Sistem',
      },
      productContext:
        'Menghubungkan profil pendiri secara langsung dengan jajaran proyek Fivers Corp.',
      relatedIds: ['fivers-corp-portfolio', 'fivers-digital-office', 'veluna'],
      seo: {
        title: 'Afif Firmansyah Portfolio | Fivers Corp',
        description:
          'Situs portofolio pribadi Afif Firmansyah dengan tautan ke afiffirmansyah.com (saat ini menunggu perbaikan server 502).',
      },
      url: 'https://afiffirmansyah.com',
      visitLabel: 'Buka Portofolio',
      snapshots: PRODUCT_SNAPSHOTS['afif-firmansyah-portfolio'],
    },
    {
      id: 'fivers-social-intelligence',
      slug: 'fivers-social-intelligence',
      route: '/products/fivers-social-intelligence',
      name: 'Fivers Social Intelligence',
      subtitle: 'Dasbor Analitik (Data Demo)',
      positioning:
        'Dasbor analitik aktif di Vercel yang saat ini masih menampilkan data demo untuk pengujian tampilan laporan.',
      description:
        'Dasbor analitik media sosial di Vercel yang sudah dapat dibuka, namun seluruh metriknya masih berlabel data demo.',
      focusArea: 'Data & Analitik Media Sosial',
      status: 'EXPERIMENT',
      category: 'Demo Analitik',
      icon: 'social',
      hosting: 'Vercel',
      highlights: [
        'Tampilan dasbor analitik aktif di Vercel',
        'Masih berlabel data demo secara jelas',
        'Menguji alur penyajian laporan performa',
      ],
      overview: {
        whatItIs:
          'Fivers Social Intelligence adalah prototipe dasbor analitik aktif di Vercel. Seluruh angka yang tampil saat ini masih berlabel data demo.',
        problemAddressed:
          'Menguji kejelasan grafik dan susunan kartu laporan analitik sebelum menghubungkan sumber data nyata.',
        intendedFor:
          'Tinjauan internal dan pengunjung yang ingin melihat purwarupa visualisasi data Fivers Corp.',
        whyItExists:
          'Memvalidasi tampilan analitik media sosial dengan contoh data yang jelas.',
      },
      capabilities: [
        {
          title: 'Tata Letak Dasbor Analitik',
          description:
            'Menyajikan ringkasan performa, tren angka, dan kartu perbandingan secara rapi.',
        },
        {
          title: 'Label Data Demo yang Transparan',
          description:
            'Menandai angka simulasi sebagai data demo agar tidak disalahartikan sebagai data produksi.',
        },
        {
          title: 'Hosting Pratinjau di Vercel',
          description:
            'Dapat dibuka langsung melalui peramban untuk evaluasi antarmuka.',
        },
      ],
      statusDetail: {
        summary:
          'Sudah dapat dibuka di Vercel sebagai dasbor eksperimen yang masih berlabel data demo.',
        availability: 'Aktif di fiverssocialintelligence.vercel.app (Vercel · data demo).',
      },
      technologyApproach: {
        summary:
          'Antarmuka analitik web responsif untuk menguji penyajian metrik sebelum integrasi data langsung.',
        relatedCapabilityLabel: 'Data & Inteligensi',
      },
      productContext:
        'Fivers Social Intelligence melengkapi lini media digital seperti FIVECLIP Chronicles dengan prototipe laporan.',
      relatedIds: ['fiveclip', 'forex-agent', 'financial-tracker'],
      seo: {
        title: 'Fivers Social Intelligence — Demo Analitik | Fivers Corp',
        description:
          'Fivers Social Intelligence adalah dasbor analitik eksperimen di Vercel yang masih berlabel data demo.',
      },
      url: 'https://fiverssocialintelligence.vercel.app',
      visitLabel: 'Buka Dasbor Demo',
      snapshots: PRODUCT_SNAPSHOTS['fivers-social-intelligence'],
    },
    {
      id: 'forex-agent',
      slug: 'forex-agent',
      route: '/products/forex-agent',
      name: 'Fivers FX Pilot',
      subtitle: 'Riset Pasar Eksperimental',
      positioning:
        'Aplikasi web riset pasar eksperimental di Vercel untuk merangkum berita makroekonomi dan daftar periksa analisis.',
      description:
        'Fivers FX Pilot adalah proyek riset pasar eksperimental di Vercel untuk merangkum berita makroekonomi dan catatan analisis internal.',
      focusArea: 'Riset Pasar & Analisis Data',
      status: 'EXPERIMENT',
      category: 'Riset Pasar Eksperimental',
      icon: 'forex',
      hosting: 'Vercel',
      highlights: [
        'Aktif online di fxpilot.fiverscorp.site',
        'Rangkuman konteks makroekonomi untuk studi internal',
        'Daftar periksa riset pendukung evaluasi manusia',
      ],
      overview: {
        whatItIs:
          'Fivers FX Pilot adalah proyek riset pasar eksperimental di Vercel untuk merangkum berita ekonomi dan catatan analisis.',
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
            'Mencoba merangkum rilis berita makroekonomi dan pergerakan pasar menjadi catatan yang mudah dibaca.',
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
          'Fivers FX Pilot aktif di Vercel sebagai eksperimen riset pasar internal. Ini bukan produk penasihat keuangan ataupun layanan rekomendasi.',
        availability:
          'Aktif di fxpilot.fiverscorp.site (Vercel) — tunduk pada batas risiko finansial yang ketat.',
      },
      technologyApproach: {
        summary:
          'Menguji pengumpulan catatan ekonomi dan ringkasan AI terapan untuk riset di bawah pengawasan manusia.',
        relatedCapabilityLabel: 'Data & Inteligensi',
      },
      productContext:
        'Fivers FX Pilot merupakan bagian dari eksperimen analisis data Fivers Corp dengan batasan risiko yang jelas.',
      relatedIds: ['financial-tracker', 'fivers-social-intelligence', 'fivers-digital-office'],
      seo: {
        title: 'Fivers FX Pilot — Riset Pasar Eksperimental | Fivers Corp',
        description:
          'Fivers FX Pilot adalah eksperimen riset pasar Fivers Corp di Vercel untuk merangkum catatan makroekonomi. Bukan saran investasi.',
      },
      url: 'https://fxpilot.fiverscorp.site',
      visitLabel: 'Buka FX Pilot',
      disclaimer:
        'Penafian Risiko Finansial: Fivers FX Pilot merupakan eksperimen riset pasar. Aktivitas di pasar keuangan mengandung risiko kerugian yang besar dan tidak cocok untuk semua orang. Informasi di halaman ini bukan merupakan saran keuangan maupun saran investasi.',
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
