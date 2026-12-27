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
    technologies: ['WordPress', 'PHP', 'Content Modelling', 'Migration Validation'],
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
}

/** A service: the client's situation first, technology last. */
export interface ExpertiseArea {
  id: string;
  title: string;
  need: string;
  summary: string;
  result: string;
  proof: Proof[];
  skills: string[];
}

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: 'web-development',
    title: 'Websites & Digital Products',
    need: 'You are starting from scratch, or your current site makes it hard to find anything.',
    summary: 'I plan how visitors reach what they came for and build the site around that, for phones and desktops alike. On a rebuild I move your content and redirect the old addresses.',
    result: 'A site that is easy to get around, with your existing content carried over and the old links checked.',
    proof: [
      { label: 'Tawerna Gothic', href: '#tawerna', text: '1,017 posts moved to the new site and 9,299 URLs audited.' },
    ],
    skills: ['Website and information architecture', 'HTML, CSS and JavaScript', 'Responsive UI', 'Technical SEO', 'Accessibility testing', 'Release verification and rollback', 'Git and GitHub'],
  },
  {
    id: 'wordpress-engineering',
    title: 'WordPress, Themes, Plugins & Integrations',
    need: "WordPress can't do what you need, and another off-the-shelf plugin won't fix it.",
    summary: 'I develop themes and plugins around the way you work, connect WordPress to other systems and migrate content from an older site.',
    result: 'Editors get tools that match their work, and every change can be checked after it is saved.',
    proof: [
      { label: 'Grytycy.pl', href: '#grytycy', text: 'Grytycy Core brings drafts, card thumbnails and game hubs into one plugin.' },
      { label: 'Tawerna Gothic', href: '#tawerna', text: 'Tawerna Gothic Bridge checks that WordPress saved the approved draft or update.' },
    ],
    skills: ['WordPress, PHP and MySQL', 'Content modelling and migration validation', 'Custom plugins and themes', 'WordPress REST API', 'WooCommerce'],
  },
  {
    id: 'automation-engineering',
    title: 'Process Automation & AI Orchestration',
    need: 'Someone on the team keeps copying the same data, watching deadlines and checking whether everything went out.',
    summary: 'I map the process, automate the repetitive steps and mark the points where a person decides. If AI agents are involved, I define what they may do and what they must hand over for approval.',
    result: 'Less manual work, and a record of what was approved, what ran and where to resume after a failure.',
    proof: [
      { label: 'Content Publishing Automation', href: '#publishing', text: 'A full week of posts scheduled, each one confirmed in the external service.' },
      { label: 'Dyrygent', href: '#orchestration', text: '12 specialist routes checked in Codex up to the first acceptance gate. A person approves the decisions.' },
    ],
    skills: ['Python applications', 'REST APIs', 'SQLite transactions', 'Scheduling and queues', 'Data processing and validation', 'Approval workflows', 'Data integrity and deduplication', 'Integration and contract testing', 'Recovery workflows'],
  },
  {
    id: 'interactive-applications',
    title: 'Interactive Applications & Data Engineering',
    need: "You have data in files or another system, but people can't make use of it.",
    summary: 'I extract and organise the data, then build a browser app around it: a map, a catalogue, a search tool or a calculator.',
    result: 'People find the answer themselves, filter the results and share a link. The next data update goes through the same checked process.',
    proof: [
      { label: 'Archolos Map', href: '#archolos-title', text: '16 map sheets and a catalogue with 2,371 item pages.' },
      { label: 'Gothic Remake Map', href: '#remake-title', text: 'The Colony and five submaps in one search.' },
    ],
    skills: ['Leaflet', 'Data extraction and transformation', 'Map tiles and rendering', 'Search and filtering', 'Versioned data and reproducible releases'],
  },
  {
    id: 'media-production',
    title: 'Audio & Video Production Automation',
    need: 'Every video means the same chores: reviewing sources, timing captions, exporting and checking files.',
    summary: 'I automate those steps and adapt the software you already use. That includes short vertical formats, with layouts tested at phone sizes.',
    result: 'Captions, framing and audio length are checked before the file goes out. A person still does the final listen.',
    proof: [],
    skills: ['Media automation', 'Source and transcript validation', 'Caption timing', 'Preview and render QA', 'Delivery verification'],
  },
  {
    id: 'data-and-commerce',
    title: 'E-commerce, Analytics & Business Growth',
    need: "You run a shop or a site and can't tell what to improve first.",
    summary: 'I organise the offer and product pages, set up GA4 and Google Search Console with analytics consent, and use the data to decide which changes come first.',
    result: 'A list of changes in order of priority, based on your offer, traffic and search data.',
    proof: [
      { label: 'My own Shopify store', href: '#experience', text: 'Assortment, product pages, pricing, promotions, SEO and fulfilment.' },
      { label: 'Grytycy.pl', href: '#grytycy', text: 'Technical SEO and consent-based GA4 on a live site.' },
    ],
    skills: ['Shopify and e-commerce operations', 'Product and content architecture', 'SEO and digital acquisition', 'GA4 and Google Search Console', 'SQL, Excel, dashboards and reporting', 'Digital campaigns and social media workflows'],
  },
];

export interface ExperienceItem {
  context: string;
  title: string;
  description: string;
}

export const experienceItems: ExperienceItem[] = [
  {
    context: 'Since 2002',
    title: 'Websites, CMS & Digital Products',
    description: 'I have built and managed websites, blogs and digital content since 2002. That grew into custom WordPress platforms, content architecture, migrations, SEO and product ownership. Today I lead releases from the idea to the checks after launch: I set the scope, make the decisions and plan the way back if something fails.',
  },
  {
    context: 'Independent business',
    title: 'Shopify Store Owner & Operator',
    description: 'I built and ran my own Shopify store. I managed the assortment, product pages, pricing and promotions, used SEO and analytics to guide acquisition, and coordinated fulfilment with an external printing partner. I know a shop from the owner\'s side too.',
  },
  {
    context: 'Current work',
    title: 'Software, Applications & Automation',
    description: 'I develop plugins, browser applications and data pipelines. I also design publishing and agent workflows, test integrations and verify releases before people depend on them.',
  },
];
