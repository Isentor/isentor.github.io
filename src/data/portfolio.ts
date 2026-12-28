import { sitePaths } from './site';

export const externalLinks = {
  github: 'https://github.com/Isentor',
  linkedin: 'https://www.linkedin.com/in/maurycy-pytel-032b2a107/',
  email: 'maurycy.pytel@gmail.com',
  emailHref: 'mailto:maurycy.pytel@gmail.com',
} as const;

export interface Project {
  name: string;
  category: string;
  description: string;
  details?: string;
  technologies: string[];
  visualType: 'web' | 'architecture' | 'automation';
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  liveUrl?: string;
  liveLabel?: string;
  caseStudyUrl?: string;
  caseStudyLabel?: string;
}

export const projects: Project[] = [
  {
    name: 'Tawerna Gothic',
    category: 'WEB PLATFORM',
    description:
      'A gaming platform I started in 2005, now running on a custom WordPress site with two interactive maps and a browser-based lockpicking tool.',
    details:
      'I own the product and information architecture. I also design publishing tools that check the result after content changes in WordPress.',
    technologies: ['WordPress', 'PHP', 'Python', 'Workflow Orchestration'],
    visualType: 'web',
    image: '/projects/tawerna-gothic/homepage-desktop.webp',
    imageAlt: 'Screenshot of the Tawerna Gothic homepage',
    imageWidth: 1440,
    imageHeight: 900,
    liveUrl: 'https://tawerna-gothic.pl',
    liveLabel: 'Visit live site',
    caseStudyUrl: sitePaths.tawerna,
    caseStudyLabel: 'View case study',
  },
  {
    name: 'Grytycy.pl',
    category: 'WEB ARCHITECTURE',
    description:
      'I directed a staged rebuild of this gaming publication, starting with the article model and the URLs readers already used.',
    details:
      'The child theme and Grytycy Core now support a new homepage, global search and hubs that bring related articles together.',
    technologies: ['WordPress', 'PHP', 'Content Modeling', 'Migration Validation'],
    visualType: 'architecture',
    liveUrl: 'https://grytycy.pl/',
    liveLabel: 'Visit live site',
    caseStudyUrl: sitePaths.grytycy,
    caseStudyLabel: 'View case study',
  },
  {
    name: 'Content Publishing Automation',
    category: 'SOFTWARE & AUTOMATION',
    description:
      'A Python workflow for validating content, scheduling approved work and checking what the external service received.',
    details:
      'The workflow records intent before a request and reads back the result so it can recover safely from a timeout.',
    technologies: ['Python', 'SQLite', 'REST APIs', 'Recovery', 'Contract Testing'],
    visualType: 'automation',
    caseStudyUrl: sitePaths.publishing,
    caseStudyLabel: 'View case study',
  },
];

export interface Proof {
  label: string;
  href: string;
  text: string;
  /** Thumbnail of the delivered work, or the name of a drawn mark when there is no public interface. */
  image?: string;
}

/** A service: what I do for the client, what already exists and where to check it. Technology comes last. */
export interface ExpertiseArea {
  id: string;
  title: string;
  /** The client problem, stated before what I prepare. Main services only. */
  need?: string;
  summary: string;
  proof: Proof[];
  skills: string[];
}

const thumbs = '/projects/portfolio-v3/thumb-';

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: 'web-development',
    title: 'Websites & Digital Products',
    need: 'You need a business website or portal, or your current site is difficult to manage and navigate.',
    summary: 'I design and launch company websites, portals and news sites. For a modernization I sort out the structure, move the content and take care of old addresses, mobile layouts and technical SEO.',
    proof: [
      { label: 'Tawerna Gothic', href: '#tawerna', image: thumbs + 'tawerna.webp', text: 'Rebuilt on WordPress without losing the archive: 1,017 posts moved, 9,299 URLs checked.' },
      { label: 'Grytycy.pl', href: '#grytycy', image: thumbs + 'grytycy.webp', text: 'A publication with 451 migrated articles, modernized in stages.' },
    ],
    skills: ['Website and information architecture', 'HTML, CSS and JavaScript', 'Responsive UI', 'Technical SEO', 'Accessibility testing', 'Release verification and rollback', 'Git and GitHub'],
  },
  {
    id: 'wordpress-engineering',
    title: 'WordPress, Themes, Plugins & Integrations',
    need: 'A ready-made plugin does not fit the way your team works.',
    summary: 'I build WordPress themes, plugins and REST API integrations around your process.',
    proof: [
      { label: 'Grytycy Core', href: '#grytycy', image: thumbs + 'grytycy.webp', text: 'One plugin for drafts, card thumbnails and game hubs.' },
      { label: 'Tawerna Gothic Bridge', href: '#tawerna', image: thumbs + 'tawerna.webp', text: 'Confirms that WordPress saved the approved change.' },
    ],
    skills: ['WordPress, PHP and MySQL', 'Content modeling and migration validation', 'Custom plugins and themes', 'WordPress REST API', 'WooCommerce'],
  },
  {
    id: 'automation-engineering',
    title: 'Process Automation & AI Orchestration',
    need: 'Your team repeats the same steps by hand, and sooner or later one gets missed.',
    summary: 'I map a process and automate its repetitive steps: data flow, integrations, schedules and quality checks. AI agents get defined tasks and limits, and a person decides at the points we agree on.',
    proof: [
      { label: 'Dyrygent', href: '#orchestration', text: 'Gives tasks to AI agents and waits for a person to approve the result.' },
      { label: 'Content Publishing Automation', href: '#publishing', text: 'Checks the state of the service before it tries again.' },
    ],
    skills: ['Python applications', 'REST APIs', 'SQLite transactions', 'Scheduling and queues', 'Data processing and validation', 'Approval workflows', 'Data integrity and deduplication', 'Integration and contract testing', 'Recovery workflows'],
  },
  {
    id: 'interactive-applications',
    title: 'Web Applications & Data Processing',
    need: 'Your data sits in files or separate systems, and people struggle to find or use it.',
    summary: 'I turn it into applications people use in a browser: catalogs, search tools, calculators, maps and configurators.',
    proof: [
      { label: 'Archolos Map', href: '#archolos-title', image: thumbs + 'archolos.webp', text: '16 map sheets and a catalog with 2,371 item pages.' },
      { label: 'Lockpicker', href: '#lockpicker-title', image: thumbs + 'lockpicker.webp', text: 'A browser calculator that works out a sequence of moves.' },
    ],
    skills: ['Leaflet', 'Data extraction and transformation', 'Map tiles and rendering', 'Search and filtering', 'Versioned data and reproducible releases'],
  },
  {
    id: 'media-production',
    title: 'Audio & Video Production Automation',
    summary: 'I build tools that prepare source material, align audio and captions, render video and check the final files.',
    proof: [],
    skills: ['Media automation', 'Source and transcript validation', 'Caption timing', 'Preview and render QA', 'Delivery verification'],
  },
  {
    id: 'data-and-commerce',
    title: 'E-commerce, SEO & Business Analytics',
    summary: "I know a store from the owner's side: the offer, product pages and pricing. I help with SEO, spreadsheets and GA4, so you can see what to improve first.",
    proof: [
      { label: 'My own Shopify store', href: '#experience', text: 'Assortment, product pages, promotions and fulfillment.' },
      { label: 'Grytycy.pl', href: '#grytycy', text: 'Technical SEO and consent-based GA4 on a live site.' },
    ],
    skills: ['Shopify and e-commerce operations', 'Product and content architecture', 'SEO and digital acquisition', 'GA4 and Google Search Console', 'SQL, Excel, dashboards and reporting', 'Digital campaigns and social media workflows'],
  },
];

/** Supporting skills. They back up a project and are scoped separately. */
export const complementaryAreas = ['media-production', 'data-and-commerce'];

export interface ExperienceItem {
  context: string;
  title: string;
  description: string;
}

export const experienceItems: ExperienceItem[] = [
  {
    context: 'Since 2002',
    title: 'Websites, CMS & Digital Products',
    description: 'I started with websites and blogs. That grew into custom WordPress platforms, content architecture, migrations, SEO and product ownership.',
  },
  {
    context: 'Independent business',
    title: 'Shopify Store Owner & Operator',
    description: 'I built and ran my own store. I handled the assortment, product pages, pricing, promotions, SEO and analytics, and coordinated fulfillment with an external printing partner.',
  },
  {
    context: 'Current projects',
    title: 'Software, Applications & Automation',
    description: 'I develop plugins, browser applications and data pipelines, design publishing and AI agent workflows, and test integrations.',
  },
];
