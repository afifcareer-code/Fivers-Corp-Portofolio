export type ProductSlug =
  | 'veluna'
  | 'financial-tracker'
  | 'fivers-digital-office'
  | 'linguaflow'
  | 'fiveclip'
  | 'forex-agent'
  | 'fivers-labs'
  | 'fitmatch'
  | 'fivers-social-intelligence'
  | 'fivers-corp-portfolio'
  | 'afif-firmansyah-portfolio';

export type BusinessSlug = 'agriculture' | 'layer-poultry';

export type ProductRoute = `/products/${ProductSlug}`;
export type BusinessRoute = `/businesses/${BusinessSlug}`;

export type AppRoute =
  | '/'
  | '/company'
  | '/technology'
  | '/products'
  | ProductRoute
  | '/businesses'
  | BusinessRoute
  | '/contact';

export type ProductStatus = 'LIVE' | 'IN DEVELOPMENT' | 'EXPERIMENT';

export type ProductIconKey =
  | 'veluna'
  | 'finance'
  | 'office'
  | 'lingua'
  | 'clip'
  | 'forex'
  | 'labs'
  | 'fitmatch'
  | 'social'
  | 'corp'
  | 'portfolio';

export type CapabilityIconKey =
  | 'engineering'
  | 'ai'
  | 'commercial'
  | 'media'
  | 'data'
  | 'capital'
  | 'venture';

export type TechnologyIconKey = 'ai' | 'software' | 'automation' | 'data';

export interface ProductCapabilityItem {
  title: string;
  description: string;
}

export interface ProductSnapshotItem {
  type: 'desktop' | 'mobile';
  src: string;
  caption: string;
  captionId: string;
}

export interface ProductItem {
  id: ProductSlug;
  slug: ProductSlug;
  route: ProductRoute;
  name: string;
  subtitle: string;
  positioning: string;
  description: string;
  focusArea: string;
  status: ProductStatus;
  category: string;
  icon: ProductIconKey;
  highlights: string[];
  overview: {
    whatItIs: string;
    problemAddressed: string;
    intendedFor: string;
    whyItExists: string;
  };
  capabilities: ProductCapabilityItem[];
  statusDetail: {
    summary: string;
    availability: string;
  };
  technologyApproach: {
    summary: string;
    relatedCapabilityLabel: string;
  };
  productContext: string;
  relatedIds: ProductSlug[];
  seo: {
    title: string;
    description: string;
  };
  snapshots: ProductSnapshotItem[];
  disclaimer?: string;
  url?: string;
  visitLabel?: string;
  hosting?: string;
}

export interface Capability {
  number: string;
  title: string;
  description: string;
  scope: string;
  icon?: CapabilityIconKey;
}

export interface BusinessApplicationArea {
  area: string;
  note: string;
}

export interface RealBusiness {
  id: BusinessSlug;
  slug: BusinessSlug;
  route: BusinessRoute;
  title: string;
  subtitle: string;
  location: string;
  description: string;
  operationalFocus: string[];
  futureOpportunities: string[];
  overview: string;
  currentActivitiesSummary: string;
  realWorldContext: string;
  potentialApplications: BusinessApplicationArea[];
  seo: {
    title: string;
    description: string;
  };
  image: string;
  imageAlt: string;
  ctaLabel?: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface LeverageStep {
  verb: string;
  subject: string;
  description: string;
}

export interface TechnologyArea {
  number: string;
  title: string;
  summary: string;
  points: string[];
  example: string;
  icon?: TechnologyIconKey;
}
