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

export interface ExpertiseArea {
  id: string;
  title: string;
  summary: string;
  skills: string[];
}

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: 'web-development',
    title: 'Web Development & Digital Products',
    summary: 'I design how people find and use content, then build the responsive site around it. On a rebuild, I plan redirects, preserve the archive and verify the release on the routes people already use.',
    skills: ['Website and information architecture', 'HTML, CSS and JavaScript', 'Responsive UI', 'Technical SEO', 'Accessibility testing', 'Release verification and rollback', 'Git and GitHub'],
  },
  {
    id: 'automation-engineering',
    title: 'Software Automation & AI Orchestration',
    summary: 'I build Python integrations and define how agent workflows move work from intake to review. A run records what was approved, what happened and where someone can resume it.',
    skills: ['Python applications', 'REST APIs', 'SQLite transactions', 'Scheduling and queues', 'Data processing and validation', 'Approval workflows', 'Data integrity and deduplication', 'Integration and contract testing', 'Recovery workflows'],
  },
  {
    id: 'wordpress-engineering',
    title: 'WordPress Engineering',
    summary: 'I develop child themes, custom article models and plugins. Tawerna Gothic Bridge checks that the CMS contains the approved draft or update. Grytycy Core gives editors a consistent way to create drafts, attach coverage to hubs and generate card thumbnails.',
    skills: ['WordPress, PHP and MySQL', 'Content modelling and migration validation', 'Custom plugins and themes', 'WordPress REST API', 'WooCommerce'],
  },
  {
    id: 'interactive-applications',
    title: 'Interactive Applications & Data Pipelines',
    summary: 'I extract and transform game records into versioned map data, align positions with rendered map layers and validate the result. The public apps use Leaflet, search and filters to make it usable.',
    skills: ['Leaflet', 'Data extraction and transformation', 'Map tiles and rendering', 'Search and filtering', 'Versioned data and reproducible releases'],
  },
  {
    id: 'media-production',
    title: 'Media Production & Engineering',
    summary: 'I build tools for film and short-form editing and adapt existing production software. My workflows automate source review, media processing, audio and caption alignment, rendering and delivery checks. I also prototype vertical-video tools and test layouts at mobile sizes.',
    skills: ['Media automation', 'Source and transcript validation', 'Caption timing', 'Preview and render QA', 'Delivery verification'],
  },
  {
    id: 'data-and-commerce',
    title: 'Data, Business & E-commerce',
    summary: 'I ran a Shopify store and used analytics to guide decisions on the offer and customer acquisition. I bring the same attention to reporting, search performance and analytics consent to digital products.',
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
    description: 'I have built and managed websites, blogs and digital content since 2002. That work grew into custom WordPress platforms, content architecture, migrations, SEO and product ownership.',
  },
  {
    context: 'Independent business',
    title: 'Shopify Store Owner & Operator',
    description: 'I built and ran my own Shopify store. I managed the assortment, product pages, pricing and promotions, used SEO and analytics to guide acquisition, and coordinated fulfilment with an external printing partner.',
  },
  {
    context: 'Current work',
    title: 'Software, Applications & Automation',
    description: 'I develop plugins, browser applications and data pipelines. I also design publishing and agent workflows, test integrations and verify releases before people depend on them.',
  },
];
