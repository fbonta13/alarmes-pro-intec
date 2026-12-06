// Shared types for the bilingual content files.
// Text strings support a small markup:
//   {phone} {email} {rbq} {founded} {resClients} {comClients} {experience}
//   {warranty} {hours} {area} {address} {iq4} {officer} {retention}
//     -> replaced by the value in content/facts.json (TODO marker if unconfirmed)
//   [link text](@routeId) or [link text](@routeId#anchor) -> internal link
// French micro-typography (narrow no-break spaces before : ; ! ? and inside
// « guillemets ») is added automatically; type normal spaces.

export type Locale = 'fr' | 'en';

export type ServiceId =
  | 'upgrade'
  | 'alarm'
  | 'monitoring'
  | 'cameras'
  | 'smarthome'
  | 'fire'
  | 'access';

export type RouteId =
  | 'home'
  | 'services'
  | ServiceId
  | 'residential'
  | 'commercial'
  | 'design'
  | 'company'
  | 'faq'
  | 'quote'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface Meta {
  /** <title>, 60 characters or fewer, unique per page and language. */
  title: string;
  /** Meta description, about 140 to 155 characters. */
  description: string;
}

export interface Section {
  id?: string;
  h2: string;
  paras?: string[];
  list?: string[];
  dl?: [string, string][];
}

export interface Page {
  meta: Meta;
  h1: string;
  lead: string;
  sections: Section[];
}

export interface FaqItem {
  id: string;
  q: string;
  /** a[0] must answer the question in one sentence. */
  a: string[];
}

export interface Service {
  id: ServiceId;
  /** Short name used in nav, lists and the quote form. */
  name: string;
  /** One-line promise used in the services index. */
  short: string;
  meta: Meta;
  h1: string;
  promise: string;
  audience: ('residential' | 'commercial')[];
  keyFacts: [string, string][];
  intro: string[];
  included: string[];
  specTitle: string;
  spec: [string, string][];
  forWho: { residential?: string; commercial?: string };
  extra?: Section[];
  faq: string[];
  related: ServiceId[];
  deviceAlt: string;
}

export interface Brand {
  id: string;
  name: string;
  text: string;
}

export interface Step {
  title: string;
  text: string;
}

export interface Common {
  skip: string;
  nav: { id: RouteId; label: string }[];
  langSwitch: { label: string; aria: string };
  menu: string;
  close: string;
  callLabel: string;
  ctaQuote: string;
  mobileCall: string;
  mobileQuote: string;
  breadcrumbHome: string;
  footer: {
    tagline: string;
    servicesTitle: string;
    companyTitle: string;
    contactTitle: string;
    links: RouteId[];
    licence: string;
    hoursLabel: string;
    areaLabel: string;
    rights: string;
    social: string;
  };
  todo: string;
  related: string;
  faqTitle: string;
  quoteTitle: string;
  quoteLead: string;
  serviceLabels: { residential: string; commercial: string; both: string };
  form: FormStrings;
  noscriptForm: string;
}

export interface FormStrings {
  service: string;
  servicePlaceholder: string;
  serviceOther: string;
  propertyType: string;
  propertyTypes: { house: string; condo: string; business: string };
  needs: string;
  needsOptions: Record<string, string>;
  brand: string;
  brandNone: string;
  brandUnknown: string;
  postal: string;
  postalHint: string;
  name: string;
  phone: string;
  email: string;
  contactHint: string;
  message: string;
  messageHint: string;
  consent: string;
  optional: string;
  submit: string;
  sending: string;
  successTitle: string;
  successText: string;
  errorTitle: string;
  errorText: string;
  errors: {
    required: string;
    email: string;
    phone: string;
    postal: string;
    contact: string;
    consent: string;
    captcha: string;
  };
  captchaLabel: string;
}

export interface Home {
  meta: Meta;
  hero: { h1: string; lead: string; primary: string; secondary: string; phoneLabel: string };
  watch: { h2: string; lead: string; items: { name: string; where: string }[]; wireless: string };
  signal: {
    h2: string;
    lead: string;
    path: { name: string; text: string }[];
    outage: { h2: string; text: string[]; toggleOff: string; toggleOn: string; statusOn: string; statusOff: string; battery: string };
  };
  keep: {
    h2: string; lead: string; legend: string; cta: string; points: string[]; more: string;
    /** %s = brand name */ ctaBrand: string; status: string; statusUnknown: string; appConnected: string;
  };
  cameras: {
    h2: string; lead: string; dl: [string, string][]; more: string;
    lensLabel: string; lensStops: { deg: number; text: string; valuetext: string }[];
    nightLegend: string; nightBW: string; nightColour: string; nightText: { bw: string; colour: string };
    /** %s = degrees */ fovLabel: string;
  };
  smart: { h2: string; lead: string; items: { name: string; text: string }[]; more: string };
  business: { h2: string; lead: string; items: { name: string; text: string }[]; more: string };
  process: { h2: string; lead: string };
  proof: { h2: string; lead: string; dl: [string, string][]; reviewsTitle: string; reviewsText: string; reviewsLink: string };
  quote: { h2: string; lead: string };
  stageAlt: string;
  /** Short labels shown next to devices in the 3D stage (also present as page text). */
  stage: { panel: string; communicator: string; camera: string; fov: string; appTitle: string; armed: string; disarmed: string };
}

export interface DesignStrings {
  meta: Meta;
  h1: string;
  lead: string;
  steps: { property: string; concerns: string; panel: string; result: string };
  propertyTypes: { house: string; condo: string; business: string };
  concerns: Record<string, string>;
  concernsBusinessOnly: string;
  panelQuestion: string;
  panelNone: string;
  panelUnknown: string;
  resultEmpty: string;
  resultNote: string;
  devices: Record<string, { name: string; where: string }>;
  send: string;
}

export interface LocaleContent {
  common: Common;
  home: Home;
  servicesIndex: { meta: Meta; h1: string; lead: string; columns: [string, string, string] };
  services: Record<ServiceId, Service>;
  brands: Brand[];
  steps: Step[];
  faq: { meta: Meta; h1: string; lead: string; items: FaqItem[] };
  residential: Page & { services: ServiceId[] };
  commercial: Page & { services: ServiceId[] };
  company: Page;
  contact: Page;
  quote: Page;
  design: DesignStrings;
  privacy: Page;
  terms: Page;
  notFound: { title: string; h1: string; text: string };
}
