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
      'I own the product and information architecture. I also designed the plugin that brings finished articles and their illustrations into the portal.',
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
      'The child theme and Grytycy Core now support a new homepage, global search, game hubs and the editorial work behind them.',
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
      'A system that prepares a weekly posting schedule, catches repeats and schedules only what the owner has approved.',
    details:
      'After a failure it first checks what the external service accepted, so it can resume without sending anything twice.',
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
    need: 'You need a new website, or your current one is hard to develop and a rebuild could cost you content and links.',
    summary: 'I design and launch websites, portals and news sites. I modernize existing ones in stages: I move the content, set up redirects and take care of mobile layouts and technical SEO.',
    proof: [
      { label: 'Tawerna Gothic', href: '#tawerna', image: thumbs + 'tawerna.webp', text: 'A portal on a new platform with its whole archive: 1,017 posts moved, 9,299 URLs checked.' },
      { label: 'Grytycy.pl', href: '#grytycy', image: thumbs + 'grytycy.webp', text: 'A staged rebuild: a new model for 451 articles, search and game hubs.' },
    ],
    skills: ['Website and information architecture', 'HTML, CSS and JavaScript', 'Responsive UI', 'Technical SEO', 'Accessibility testing', 'Release verification and rollback', 'Git and GitHub'],
  },
  {
    id: 'wordpress-engineering',
    title: 'WordPress, Themes, Plugins & Integrations',
    need: 'You have WordPress, but your team works around its plugins and pastes content in by hand.',
    summary: 'I develop existing WordPress sites, run migrations and build what ready-made products do not cover: themes, plugins, editorial tools and connections to other systems.',
    proof: [
      { label: 'Grytycy Core', href: '#grytycy', image: thumbs + 'grytycy.webp', text: 'The editorial backbone of Grytycy.pl: manages article structure, powers the homepage and game hubs, and handles SEO and remote editorial operations.' },
      { label: 'Tawerna Gothic Bridge', href: '#tawerna', image: thumbs + 'tawerna.webp', text: 'Connects WordPress with external editorial tools, enabling remote management of content, media, sections and menus, as well as controlled migrations.' },
    ],
    skills: ['WordPress, PHP and MySQL', 'Content modeling and migration validation', 'Custom plugins and themes', 'WordPress REST API', 'WooCommerce'],
  },
  {
    id: 'automation-engineering',
    title: 'Process Automation & AI Orchestration',
    need: 'Your team repeats the same steps by hand, and sooner or later one gets missed.',
    summary: 'I map the process and automate the parts that repeat: preparing material, moving data, scheduling and quality checks. AI agents get defined tasks and limits, and a person decides at the points we agree on.',
    proof: [
      { label: 'Dyrygent', href: '#orchestration', text: 'Runs multi-stage editorial work with AI agents, from research to material ready for publication: assigns tasks, checks quality and resumes interrupted work. A person approves the result.' },
      { label: 'Content Publishing Automation', href: '#publishing', text: 'Prepares a weekly social media schedule and, once the owner approves it, books the posts in the publishing service.' },
    ],
    skills: ['Python applications', 'REST APIs', 'SQLite transactions', 'Scheduling and queues', 'Data processing and validation', 'Approval workflows', 'Data integrity and deduplication', 'Integration and contract testing', 'Recovery workflows'],
  },
  {
    id: 'interactive-applications',
    title: 'Web Applications & Data Processing',
    need: 'Your data sits in files or separate systems, and people struggle to find or use it.',
    summary: 'I design custom web applications that organize data from different sources and make it accessible to customers or employees in one place.',
    proof: [
      { label: 'Archolos Map', href: '#archolos-title', image: thumbs + 'archolos.webp', text: 'Game files turned into a searchable atlas: 16 map sheets and 2,371 item pages.' },
      { label: 'Lockpicker', href: '#lockpicker-title', image: thumbs + 'lockpicker.webp', text: "Players enter clues and get the moves that open an in-game lock. I designed the browser-based interface using Kamil Cieślik's algorithm (MIT license)." },
    ],
    skills: ['Leaflet', 'Data extraction and transformation', 'Map tiles and rendering', 'Search and filtering', 'Versioned data and reproducible releases'],
  },
  {
    id: 'media-production',
    title: 'Audio & Video Production Automation',
    summary: 'Publishing video regularly means a lot of repeated checking: sources, captions, sound, language versions. I set up a workflow where tools catch errors and a person judges picture and sound.',
    proof: [],
    skills: ['Media automation', 'Source and transcript validation', 'Caption and dubbing timing', 'Preview and render QA', 'Delivery verification'],
  },
  {
    id: 'data-and-commerce',
    title: 'E-commerce, SEO & Business Analytics',
    summary: "I ran my own store, so I know product range, product pages, pricing and fulfillment from the owner's side. I can clean up product pages and SEO and set up GA4, so you can see what to look at first.",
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
    description: 'I started with websites and blogs. Today I am responsible for whole portals: product direction, content architecture, WordPress development, migrations, SEO and maintenance.',
  },
  {
    context: 'Independent business',
    title: 'Shopify Store Owner & Operator',
    description: 'I built and ran my own store. I handled the assortment, product pages, pricing, promotions, SEO and analytics, and coordinated fulfillment with an external printing partner.',
  },
  {
    context: 'Current projects',
    title: 'Software, Applications & Automation',
    description: 'I design plugins, browser applications and workflows with AI agents. I set the requirements, direct the work, test integrations and approve releases.',
  },
];
