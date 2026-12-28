import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';

const distDirectory = new URL('../dist/', import.meta.url);
const projectDirectory = new URL('../', import.meta.url);
const expectedRoutes = ['index.html', 'projects/ai-workflow-orchestration/index.html', 'projects/content-publishing-automation/index.html', 'projects/grytycy/index.html', 'projects/tawerna-gothic/index.html', 'services/index.html'];
const polishRoutes = ["pl/index.html","pl/projekty/orkiestracja-ai/index.html","pl/projekty/automatyzacja-publikacji/index.html","pl/projekty/grytycy/index.html","pl/projekty/tawerna-gothic/index.html", "pl/oferta/index.html"];
const allRoutes = [...expectedRoutes, ...polishRoutes].sort();
const htmlFiles = (await readdir(distDirectory, { recursive: true }))
  .filter((file) => file.endsWith('.html'))
  .map((file) => file.replaceAll('\\', '/'))
  .sort();

assert.deepEqual(htmlFiles, allRoutes, 'build must generate both homepages, all eight case studies and both short offers');

const homepage = await readFile(new URL('index.html', distDirectory), 'utf8');
const caseStudy = await readFile(new URL('projects/tawerna-gothic/index.html', distDirectory), 'utf8');
const generatedPages = await Promise.all(htmlFiles.map((file) => readFile(new URL(file, distDirectory), 'utf8')));
const generatedHtml = generatedPages.join('\n');

for (const route of ['projects/grytycy/index.html', 'projects/content-publishing-automation/index.html', 'projects/ai-workflow-orchestration/index.html']) {
  const html = generatedPages[htmlFiles.indexOf(route)];
  assert.match(html, /<dt>Status \/ December 2026<\/dt>/, `${route} must show the reviewed status date`);
}
const grytycyCaseStudy = generatedPages[htmlFiles.indexOf('projects/grytycy/index.html')];
assert.ok(grytycyCaseStudy.includes('A new site that kept its archive.'), 'Grytycy must describe the deployed editorial homepage');


const ignoredSourceDirectories = new Set(['.git', '.superpowers', '.astro', 'dist', 'node_modules', 'qa']);
const sourceExtension = /\.(?:astro|css|js|json|md|mjs|ts|tsx|ya?ml)$/;
const readAuthoredSource = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const contents = [];
  for (const entry of entries) {
    if (entry.isDirectory() && !ignoredSourceDirectories.has(entry.name)) {
      contents.push(...(await readAuthoredSource(new URL(`${entry.name}/`, directory))));
    } else if (entry.isFile() && sourceExtension.test(entry.name)) {
      contents.push(await readFile(new URL(entry.name, directory), 'utf8'));
    }
  }
  return contents;
};
const authoredSource = (await readAuthoredSource(projectDirectory)).join('\n');
// M06.1: the owner fixed the exact wording of the two hero map captions, dash included. Only these two sentences are exempt.
const approvedDashCaptions = ['Mapa Gothic Remake \u2013 od danych gry do dzia\u0142aj\u0105cej aplikacji internetowej.', 'Gothic Remake Map \u2013 from game data to a live web app.'];
assert.doesNotMatch(approvedDashCaptions.reduce((source, caption) => source.replaceAll(caption, ''), authoredSource), /[\u2013\u2014]/, 'authored source must use only ASCII hyphens');

const homepageTitle = 'Maurycy Pytel | Web Development, WordPress & AI Automation';
const homepageDescription = 'Websites, WordPress development, web apps with API integrations, and process automation with AI agents. See the projects and tell me about yours.';
const homepageIds = ['main-content', 'projects', 'applications', 'expertise', 'experience', 'about', 'contact'];
const homepageText = [
  'Maurycy Pytel',
  'Selected Projects',
  'Tawerna Gothic',
  'Grytycy.pl',
  'Content Publishing Automation',
  'What I can do for you',
  'I build websites and web apps, and automate business processes.',
  'Gothic Remake Map',
  'Archolos Map',
  'Lockpicker',
  'Websites &amp; Digital Products',
  'WordPress, Themes, Plugins &amp; Integrations',
  'Process Automation &amp; AI Orchestration',
  'Web Applications &amp; Data Processing',
  'Audio &amp; Video Production Automation',
  'E-commerce, SEO &amp; Business Analytics',
  'How it works in practice',
  'The editing engines and voice models come from other authors.',
  'Business applications',
  'Tell me about your project',
  '451 eligible articles',
  'Shopify Store Owner &amp; Operator',
  'Dyrygent',
  'Since 2002',
  'Websites, CMS &amp; Digital Products',
  'Software, Applications &amp; Automation',
  'Tawerna Gothic Bridge',
  'Grytycy Core',
  'Source review and delivery.',
  'Editing and short-form video.',
  'Google Search Console',
  'Integration and contract testing',
  'Experience',
  'About',
  "Let's build something useful.",
  "I'm open to conversations about client projects, technical roles and practical collaborations.",
];
const contactLinks = [
  'https://github.com/Isentor',
  'https://www.linkedin.com/in/maurycy-pytel-032b2a107/',
  'mailto:maurycy.pytel@gmail.com',
];

assert.match(homepage, new RegExp(`<title>${homepageTitle.replace('&', '&amp;')}</title>`), 'homepage title must match');
assert.ok(homepage.includes(`content="${homepageDescription}"`), 'homepage description must match');
assert.ok(homepage.includes('rel="canonical" href="https://isentor.github.io/"'), 'homepage canonical must match');

for (const id of homepageIds) {
  assert.match(homepage, new RegExp(`id="${id}"`), `homepage must include #${id}`);
}

for (const text of homepageText) {
  assert.ok(homepage.includes(text), `homepage must include: ${text}`);
}

for (const link of contactLinks) {
  assert.ok(homepage.includes(`href="${link}"`), `homepage must link to: ${link}`);
}

assert.equal((homepage.match(/<h1(?:\s|>)/g) ?? []).length, 1, 'homepage must contain exactly one h1');
assert.equal((homepage.match(/Case study coming soon/g) ?? []).length, 0, 'all selected projects must have available case studies');
assert.equal((homepage.match(/href="\/projects\/tawerna-gothic\/"/g) ?? []).length, 1, 'homepage must link once to the Tawerna Gothic case study');
assert.match(homepage, /<a\b[^>]*href="\/projects\/tawerna-gothic\/"[^>]*>\s*View case study\s*<\/a>/, 'Tawerna Gothic must expose the View case study CTA');
for (const slug of ['grytycy', 'content-publishing-automation', 'ai-workflow-orchestration']) {
  assert.match(homepage, new RegExp(`<a\\b[^>]*href="/projects/${slug}/"[^>]*>\\s*View case study\\s*</a>`), `${slug} must expose an active case study CTA`);
}
assert.equal((homepage.match(/data-recovery(?=[\s>])/g) ?? []).length, 1, 'homepage must include one recovery demonstration');
assert.match(homepage, /<main\b[^>]*id="main-content"[^>]*tabindex="-1"/, 'skip-link target must accept focus');

const tawernaHomepageLink = (homepage.match(/<a\b[^>]*href="https:\/\/tawerna-gothic\.pl"[^>]*>[\s\S]*?<\/a>/) ?? [])[0] ?? '';
assert.ok(tawernaHomepageLink.includes('Visit live site'), 'Tawerna Gothic homepage card must retain its live CTA');
assert.ok(tawernaHomepageLink.includes('target="_blank"'), 'Tawerna Gothic homepage live CTA must open in a new tab');
assert.ok(tawernaHomepageLink.includes('rel="noopener noreferrer"'), 'Tawerna Gothic homepage live CTA must protect opener context');

const applications = homepage.match(/<section\b[^>]*id="applications"[\s\S]*?<\/section>/)?.[0] ?? '';
for (const href of [
  'https://interactivemap.tawerna-gothic.pl/',
  'https://interactivemap-archolos.tawerna-gothic.pl/',
  'https://interactivemap-archolos.tawerna-gothic.pl/przedmioty.html',
  'https://lockpicker.tawerna-gothic.pl/',
]) {
  assert.ok(applications.includes(`href="${href}"`), `tool section must link to ${href}`);
}
const contact = homepage.match(/<section\b[^>]*id="contact"[\s\S]*?<\/section>/)?.[0] ?? '';
for (const href of contactLinks) {
  assert.ok(contact.includes(`href="${href}"`), `protected contact must retain ${href}`);
}

assert.ok(grytycyCaseStudy.includes('grytycy-404-desktop.webp'), 'the separate 404 example must remain available');
assert.ok(!homepage.includes('grytycy-404-desktop.webp'), 'the homepage must present the Grytycy editorial layout');

const homepageImages = homepage.match(/<img\b[^>]*>/g) ?? [];
for (const name of ['grytycy-home-current-desktop', 'grytycy-home-current-mobile', 'map', 'map-mobile', 'lockpicker']) {
  const source = '/projects/portfolio-v2/' + name + '.webp';
  assert.ok(homepage.includes(source), 'homepage must expose V2 evidence ' + name);
  assert.ok((await readFile(new URL('.' + source, distDirectory))).byteLength > 0, 'V2 asset must be present in the build');
}
assert.ok(homepage.includes('Kamil Cieślik'), 'Lockpicker solver attribution must remain visible');
assert.match(homepage, /<h1 id="opening">I build websites and web apps, and automate business processes\.<\/h1>/, 'the offer must be the main heading');
assert.match(homepage, /<p class="home-signature">Maurycy Pytel<\/p>\s*<h1/, 'the name must stay as a visible signature above the offer');
for (const state of ['Intent saved', 'Result unknown', 'State check', 'Verified']) {
  assert.ok(homepage.includes(state), 'recovery state must be present: ' + state);
}

const homepageHeroImage = homepageImages.find((tag) => tag.includes('src="/projects/portfolio-v3/tawerna-home-960.webp"')) ?? '';
assert.match(homepageHeroImage, /alt="[^"]+"/, 'homepage proof image must have meaningful alt text');
assert.match(homepageHeroImage, /width="960" height="600"/, 'hero image must reserve its natural dimensions');
assert.ok(homepageHeroImage.includes('decoding="async"'), 'hero image must decode asynchronously');
assert.ok(homepageHeroImage.includes('fetchpriority="high"'), 'homepage hero screenshot must receive high fetch priority');
assert.ok(!homepageHeroImage.includes('loading="lazy"'), 'homepage hero screenshot must not be lazy loaded');
assert.equal(homepageImages.filter((tag) => tag.includes('fetchpriority="high"')).length, 1, 'only one homepage image may claim high priority');

for (const anchor of [...homepage.matchAll(/href="#([^"]+)"/g)].map((match) => match[1])) {
  assert.match(homepage, new RegExp(`id="${anchor}"`), `homepage local link #${anchor} must have a target`);
}

const caseStudyTitle = 'Tawerna Gothic: WordPress Migration Case Study | Maurycy Pytel';
const caseStudyDescription = 'Case study: a long-running gaming platform rebuilt on WordPress, with new information architecture, migration checks and AI-assisted work.';
const caseStudyText = [
  'WEB PLATFORM / CASE STUDY',
  'Tawerna Gothic',
  'From a hand-coded fan site to a modern content platform.',
  'Creator, Technical Owner &amp; Product Lead',
  'Overview',
  'My Role',
  'Evolution',
  'Migration Without Losing the Archive',
  '1,017',
  '428',
  '9,299',
  'Missing posts or detected content differences',
  'Information Architecture',
  'Custom WordPress Platform',
  'Platform Architecture',
  'Key Challenges',
  'Performance by Design',
  'LABORATORY SNAPSHOT / AUGUST 2026',
  'These values are a point-in-time laboratory snapshot from August 2026 and should not be interpreted as current field Core Web Vitals.',
  'SEO and Migration Validation',
  'AI-Assisted Development Workflow',
  'Implementation with Codex',
  'Validation',
  'Selected Views',
  'A Reusable Foundation',
  'What I Learned',
  'Explore the live platform.',
  'Visit Tawerna Gothic',
];

assert.match(caseStudy, new RegExp(`<title>${caseStudyTitle.replace('&', '&amp;')}</title>`), 'case study title must match');
assert.ok(caseStudy.includes(`content="${caseStudyDescription}"`), 'case study description must match');
assert.ok(caseStudy.includes('rel="canonical" href="https://isentor.github.io/projects/tawerna-gothic/"'), 'case study canonical must match');
assert.equal((caseStudy.match(/<h1(?:\s|>)/g) ?? []).length, 1, 'case study must contain exactly one h1');
assert.match(caseStudy, /<h1(?:\s[^>]*)?>Tawerna Gothic<\/h1>/, 'case study H1 must match');
assert.match(caseStudy, /<main\b[^>]*id="main-content"/, 'case study must expose the skip-link target');

for (const text of caseStudyText) {
  assert.ok(caseStudy.includes(text), `case study must include: ${text}`);
}

const stripMarkup = (value) => value
  .replace(/<[^>]+>/g, ' ')
  .replaceAll('&amp;', '&')
  .replaceAll('&gt;', '>')
  .replaceAll('&lt;', '<')
  .replaceAll('&#39;', "'")
  .replaceAll('&quot;', '"')
  .replace(/\s+/g, ' ')
  .trim();
// Preserve the previously approved platform narrative independently of the new progress sections.
const legacyCaseStudy = caseStudy.replace(/<section\b[^>]*data-progress-update[^>]*>[\s\S]*?<\/section>/g, '');
const caseStudyHeadings = [...legacyCaseStudy.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map((match) => stripMarkup(match[1]));
assert.deepEqual(
  caseStudyHeadings,
  [
    'Overview',
    'My Role',
    'Evolution',
    'Migration Without Losing the Archive',
    'Information Architecture',
    'Custom WordPress Platform',
    'Platform Architecture',
    'Key Challenges',
    'Performance by Design',
    'SEO and Migration Validation',
    'AI-Assisted Development Workflow',
    'Validation',
    'Selected Views',
    'A Reusable Foundation',
    'What I Learned',
    'Explore the live platform.',
  ],
  'case study sections must follow the approved order',
);

const approvedCopy = [
  'Tawerna Gothic is a long-running Polish gaming platform focused on the Gothic series. I originally created the website in 2005 as a hand-coded HTML fan project. Over the years it evolved through several generations of content management systems before being rebuilt as a modern WordPress platform around the release of Gothic Remake.',
  'The goal of the latest rebuild was not simply to give an old website a new visual design.',
  'Tawerna Gothic contains years of editorial content spanning multiple games, topics and content formats. The new platform needed to preserve that archive while making the website faster, easier to navigate and significantly easier to develop further.',
  'The result is a customized WordPress platform with a dedicated child theme, purpose-built content views, a redesigned information architecture, custom SEO functionality and integrations supporting publishing, analytics and the broader Tawerna Gothic ecosystem.',
  'I created Tawerna Gothic from scratch in 2005 and have remained responsible for the project throughout its evolution.',
  'For the current generation of the platform, I define the product direction, information architecture, functional and visual requirements, development priorities and acceptance criteria.',
  'I also manage the hosting environment, WordPress configuration, deployments, maintenance and part of the direct implementation work.',
  'For more complex development I use Codex as an implementation tool inside a structured AI-assisted development workflow. I define the problem and desired behavior, prepare specifications and development plans, review implementation and testing, and make the final product decisions.',
  'This allows me to focus more heavily on architecture, product decisions and parallel project development while using AI to accelerate implementation and verification.',
  'The migration process treated the archive as a data integrity problem rather than a simple import operation.',
  'The process used snapshots, staged validation and post-migration comparison to verify the resulting state.',
  'The final integrity audit found no missing migrated posts and no detected differences in the compared content.',
  'One of the most important changes was separating two different concepts that are difficult to represent with a conventional category tree.',
  'A custom hierarchical WordPress taxonomy supports the second dimension.',
  'This allows a single article to remain associated with its game or topic while also appearing inside the appropriate functional section, without duplicating the content itself.',
  'The current implementation uses WordPress with ColorMag as a parent theme and a dedicated Tawerna Gothic child theme.',
  'The homepage is deliberately structured as an editorial composition rather than a simple chronological WordPress feed.',
  'This provides stronger control over hierarchy and helps direct users toward the most useful or relevant content.',
  'A major principle of the rebuild was keeping the platform lightweight.',
  'Preserving discoverability was an important part of moving a long-running content platform.',
  'The migration included an audit of 9,299 URLs to identify broken links, redirects and references to obsolete environments.',
  'The objective was to make discoverability part of the platform architecture rather than an afterthought applied after migration.',
  'The current project uses a structured human-led, AI-assisted development workflow.',
  'AI accelerates implementation and analysis, but product decisions, architecture, requirements and final acceptance remain human-owned.',
  'The rebuild was verified beyond individual templates and local implementation checks.',
  'Tawerna Gothic also functions as a practical development environment for patterns that can later be adapted to other content-driven WordPress projects.',
  'The goal is not to clone Tawerna Gothic into other projects.',
  'Instead, proven technical patterns can be extracted, parameterized and adapted while each new project receives its own information architecture and visual identity.',
  'Tawerna Gothic has evolved alongside my own technical experience.',
  'What started as a simple HTML fan site became a long-running environment for learning web development, content architecture, WordPress, hosting, analytics, automation and increasingly structured software development.',
  'The platform remains actively maintained and continues to evolve as both a public gaming website and a practical technical project.',
];
for (const copy of approvedCopy) {
  assert.ok(caseStudy.includes(copy), `case study must preserve approved copy: ${copy}`);
}
assert.match(caseStudy, /<dt>0<\/dt><dd>Missing posts or detected content differences<\/dd>/, 'migration zero metric must remain paired with its approved label');
const caseStudyMain = (legacyCaseStudy.match(/<main\b[^>]*>([\s\S]*?)<\/main>/) ?? [])[1] ?? '';
const caseStudyCopyDigest = createHash('sha256').update(stripMarkup(caseStudyMain)).digest('hex');
assert.equal(
  caseStudyCopyDigest,
  'acd3c83bd2d5565b661925d07585f54ad535163e0023e67b4f93f3e6c93ea3ee',
  'case study visible copy and ordering must match the approved version',
);

for (const href of ['/#projects', '/#applications', '/#expertise', '/#experience', '/#about', '/#contact']) {
  assert.ok(caseStudy.includes(`href="${href}"`), `case study header must link to ${href}`);
}
assert.ok(caseStudy.includes('class="premium-brand" href="/"'), 'case study brand must link to the homepage');
assert.ok(caseStudy.includes('class="skip-link" href="#main-content"'), 'case study skip link must remain local');
assert.ok(caseStudy.includes('href="https://tawerna-gothic.pl"'), 'case study must link to the live project');
assert.ok(caseStudy.includes('href="/#projects"'), 'case study must link back to projects');
assert.match(caseStudy, /aria-label="Platform architecture"/, 'platform diagram must expose semantic labeling');
assert.match(caseStudy, /aria-label="AI-assisted development workflow"/, 'workflow diagram must expose semantic labeling');

const caseStudyImages = caseStudy.match(/<img\b[^>]*>/g) ?? [];
const expectedCaseStudyImages = [
  ['/projects/tawerna-gothic/homepage-desktop.webp', '1440', '900', false],
  ['/projects/tawerna-gothic/case-study/gothic-remake-hub-desktop.webp', '1440', '900', true],
  ['/projects/tawerna-gothic/case-study/gothic-remake-hub-mobile.webp', '390', '844', true],
  ['/projects/tawerna-gothic/case-study/search-desktop.webp', '1440', '900', true],
];

for (const [src, width, height, shouldLazyLoad] of expectedCaseStudyImages) {
  const image = caseStudyImages.find((tag) => tag.includes(src)) ?? '';
  assert.ok(image, `case study must include image ${src}`);
  assert.match(image, /alt="[^"]+"/, `${src} must have meaningful alt text`);
  assert.ok(image.includes(`width="${width}"`), `${src} must declare width ${width}`);
  assert.ok(image.includes(`height="${height}"`), `${src} must declare height ${height}`);
  assert.ok(image.includes('decoding="async"'), `${src} must decode asynchronously`);
  assert.equal(image.includes('loading="lazy"'), shouldLazyLoad, `${src} lazy-loading behavior must match its position`);
}

for (const link of generatedHtml.match(/<a\b[^>]*target="_blank"[^>]*>/g) ?? []) {
  assert.ok(link.includes('rel="noopener noreferrer"'), 'every external new-tab link must include noopener noreferrer');
}

for (const [index, html] of generatedPages.entries()) {
  const route = htmlFiles[index];
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1, `${route} must contain exactly one h1`);
  assert.match(html, /<main\b[^>]*id="main-content"/, `${route} must expose the skip-link target`);
  assert.ok(html.includes(route.startsWith('pl/') ? '<html lang="pl">' : '<html lang="en">'), `${route} must declare its language`);
  assert.match(html, /<header class="premium-header"[^>]*>/, `${route} must use the shared V3 header`);
  assert.match(html, /<footer class="premium-footer">/, `${route} must use the shared V3 footer`);
  assert.match(html, /<main\b[^>]*id="main-content"[^>]*tabindex="-1"/, `${route} must expose a focusable skip link target`);
  assert.doesNotMatch(html, /class="(?:site-header|site-footer|nav-toggle)"/, `${route} must not render legacy navigation`);
  const canonicalPath = route === 'index.html' ? '/' : `/${route.replace(/index\.html$/, '')}`;
  assert.ok(html.includes(`rel="canonical" href="https://isentor.github.io${canonicalPath}"`), `${route} must have its own canonical`);
  for (const match of html.matchAll(/href="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
    const path = match[1];
    if (path.endsWith('/')) {
      assert.ok(allRoutes.includes(`${path.slice(1)}index.html`), `${route} must not link to missing route ${path}`);
    }
  }
  for (const anchor of [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1])) {
    assert.ok(html.includes(`id="${anchor}"`), `${route} local link #${anchor} must have a target`);
  }
}

assert.doesNotMatch(generatedHtml, /href="(?:\s*|#)"/, 'generated HTML must not contain empty links');
assert.doesNotMatch(generatedHtml, /&amp;amp;/, 'visible labels must not contain double-escaped ampersands');
assert.doesNotMatch(approvedDashCaptions.reduce((html, caption) => html.replaceAll(caption, ''), generatedHtml), /[\u2013\u2014]/, 'generated HTML must use only ASCII hyphens');

const publishingCaseStudy = generatedPages[htmlFiles.indexOf('projects/content-publishing-automation/index.html')];
assert.ok(publishingCaseStudy.includes('Technical Owner &amp; Product Lead'), 'the publishing case study must preserve the full role');

// Generic rules only. Name-specific privacy rules are not kept in this public repository;
// they run locally before every commit and push.
const publicPrivacyPatterns = [
  /\bwp-admin\b/i,
  /\bAUTHORSHIP\b/,
  /\bSENSITIVE INFORMATION\b/,
  /\b\d+\.\d+\.\d+\b/,
  /[A-Za-z]:\\/,
];
const privacyHtml = generatedHtml.replaceAll('v1.0.0', '').replaceAll('0.6.9', '');
for (const forbidden of publicPrivacyPatterns) {
  assert.doesNotMatch(privacyHtml, forbidden, `generated HTML must not expose forbidden text matching ${forbidden}`);
}
assert.doesNotMatch(generatedHtml, /[A-Za-z]:\\(?:Users|Projects|Projekty|www|sites)\\/i, 'generated HTML must not expose a local Windows path');

for (const assetPath of [
  'projects/tawerna-gothic/homepage-desktop.webp',
  'projects/tawerna-gothic/hero-crop.webp',
  'projects/tawerna-gothic/case-study/gothic-remake-hub-desktop.webp',
  'projects/tawerna-gothic/case-study/gothic-remake-hub-mobile.webp',
  'projects/tawerna-gothic/case-study/search-desktop.webp',
]) {
  const asset = await readFile(new URL(assetPath, distDirectory));
  assert.ok(asset.byteLength > 10_000, `${assetPath} must be a non-empty optimized screenshot`);
}


const sitemap = await readFile(new URL('sitemap.xml', distDirectory), 'utf8');
const robots = await readFile(new URL('robots.txt', distDirectory), 'utf8');
assert.ok(robots.includes('Sitemap: https://isentor.github.io/sitemap.xml'));
const absolute = file => 'https://isentor.github.io/' + file.replace(/index\.html$/, '');
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]).sort(), allRoutes.map(absolute).sort());
for (const [index, english] of expectedRoutes.entries()) {
  const polish = polishRoutes[index];
  const alternates = { en: absolute(english), pl: absolute(polish), 'x-default': absolute(english) };
  for (const file of [english, polish]) {
    const html = generatedPages[htmlFiles.indexOf(file)];
    for (const [language, href] of Object.entries(alternates)) {
      assert.ok(html.includes('rel="alternate" hreflang="' + language + '" href="' + href + '"'), file + ': reciprocal alternate ' + language);
      const entry = sitemap.split('<url>').find(node => node.startsWith('<loc>' + absolute(file) + '</loc>'));
      assert.ok(entry?.includes('rel="alternate" hreflang="' + language + '" href="' + href + '"'), file + ': sitemap alternate ' + language);
    }
    const switcher = html.match(/<nav[^>]*class="[^"]*language-switch[^"]*"[^>]*>[\s\S]*?<\/nav>/)?.[0];
    assert.ok(switcher && ['en', 'pl'].every(language => switcher.includes('href="' + new URL(alternates[language]).pathname + '" hreflang="' + language + '"')), file + ': language switch targets');
    assert.equal((switcher.match(/aria-current="page"/g) ?? []).length, 1, file + ': one active locale');
    assert.doesNotMatch(html, /<meta[^>]+content="[^"]*noindex/i, file + ': must be indexable');
  }
}

const polishHomepage = generatedPages[htmlFiles.indexOf('pl/index.html')];
for (const text of ['W czym mogę pomóc', 'Wybrane projekty', 'Tworzę strony internetowe i aplikacje oraz automatyzuję procesy biznesowe.', 'Zastosowania biznesowe', 'Jak działa w praktyce', 'Silniki do montażu i modele głosu są dziełem innych autorów.', 'Tawerna Gothic Bridge', 'Grytycy Core', '451 artykułów', 'algorytm Kamila Cieślika', 'Własny sklep Shopify', 'Zbudujmy coś użytecznego.']) {
  assert.ok(polishHomepage.includes(text), 'Polish homepage must include: ' + text);
}
const offerRoutes = ['services/index.html', 'pl/oferta/index.html'];
const serviceIds = ['web-development', 'wordpress-engineering', 'automation-engineering', 'interactive-applications', 'media-production', 'data-and-commerce'];
for (const [language, html, home] of [['en', homepage, '/'], ['pl', polishHomepage, '/pl/']]) {
  for (const id of serviceIds) assert.ok(html.includes('<h3 id="' + id + '"'), language + ': service #' + id);
  assert.ok(html.indexOf('id="expertise"') < html.indexOf('id="projects"'), language + ': the offer must come before the projects');
  assert.match(html, /<a class="premium-button" href="#contact"/, language + ': the primary hero action must lead to contact');
  assert.equal((html.match(/<dl class="premium-story"/g) ?? []).length, 4, language + ': every main project must tell its story');
  for (const route of allRoutes.filter(file => file !== 'index.html' && file !== 'pl/index.html' && !offerRoutes.includes(file) && file.startsWith('pl/') === (language === 'pl'))) {
    assert.ok(generatedPages[htmlFiles.indexOf(route)].includes('class="premium-button" href="' + home + '#contact"'), route + ' must lead to contact');
  }
}

// Every image and srcset candidate must exist in the build.
for (const source of new Set([...generatedHtml.matchAll(/(?:src|srcset)="([^"]+)"/g)].flatMap((match) => match[1].split(',').map((part) => part.trim().split(' ')[0])).filter((path) => path.startsWith('/projects/')))) {
  assert.ok((await readFile(new URL('.' + source, distDirectory))).byteLength > 0, 'image must be present in the build: ' + source);
}

// v1.0.0 is Dyrygent's version. The evidence boundary must stay next to every orchestration page.
// M06.1: the release test lives only in the case study, so the homepages must not mention it at all.
for (const html of [homepage, generatedPages[htmlFiles.indexOf('pl/index.html')]]) assert.doesNotMatch(html, /release test|test wydania|teście wydania|v1\.0\.0/i, 'the homepage must not carry the release qualification');
assert.doesNotMatch(generatedHtml, /Codexa? v1\.0\.0/, 'v1.0.0 must not be presented as a Codex version');
for (const [route, markers] of [
  ['projects/ai-workflow-orchestration/index.html', ['How it works in practice', 'The formal qualification of Dyrygent v1.0.0 covered Codex', 'first acceptance checkpoint on all 12 workflows', 'The same test has not yet been conducted for Claude Code.']],
  ['pl/projekty/orkiestracja-ai/index.html', ['Jak działa w praktyce', 'Formalna kwalifikacja Dyrygenta v1.0.0 obejmowała Codex', 'pierwszego punktu odbioru na wszystkich 12 ścieżkach', 'Dla Claude Code tego testu jeszcze nie przeprowadzono.']],
]) {
  const html = generatedPages[htmlFiles.indexOf(route)];
  for (const marker of markers) assert.ok(html.includes(marker), route + ' must state: ' + marker);
}
// Claims the evidence does not support: qualification in both tools, autonomy, guaranteed or measured business results.
assert.doesNotMatch(generatedHtml, /fully autonomous|qualified in (?:both|Codex and Claude)|w pełni autonomiczn|zakwalifikowan\w* w obu|exactly[- ]once|(?:zwiększa|increases?) (?:sprzedaż|ruch|sales|traffic)/i, 'pages must not claim more than the evidence supports');
// Lockpicker is built around another author's MIT solver. The credit and its link must stay on every page that shows it.
for (const route of ['index.html', 'pl/index.html', 'projects/tawerna-gothic/index.html', 'pl/projekty/tawerna-gothic/index.html']) {
  const html = generatedPages[htmlFiles.indexOf(route)];
  assert.match(html, /<a href="https:\/\/github\.com\/kamilcieslik\/gothic-remake-lockbreaker"[^>]*>[^<]*Kamil[^<]* Cieślik[^<]*<\/a>[^.]*MIT/, route + ' must credit the Lockpicker solver author and licence');
}

for (const [index, html] of generatedPages.entries()) {
  for (const svg of html.match(/<svg\b[^>]*role="img"[^>]*>/g) ?? []) {
    const ids = svg.match(/aria-labelledby="([^"]+)"/)?.[1].split(' ') ?? [];
    assert.ok(ids.length === 2 && ids.every((id) => html.includes('id="' + id + '"')), htmlFiles[index] + ': diagram needs a title and a description');
  }
}

// Sharing metadata and structured data: unique, parseable and consistent with the page.
const seenTitles = new Set();
for (const [index, html] of generatedPages.entries()) {
  const route = htmlFiles[index];
  const lang = route.startsWith('pl/') ? 'pl' : 'en';
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const description = html.match(/name="description" content="([^"]*)"/)?.[1] ?? '';
  assert.ok(title && title.length <= 65 && !seenTitles.has(title), route + ': unique title of at most 65 characters');
  seenTitles.add(title);
  assert.ok(description.length >= 70 && description.length <= 160, route + ': description of 70 to 160 characters');
  assert.ok(html.includes('property="og:image" content="https://isentor.github.io/og/card-' + lang + '.png"'), route + ': sharing image');
  assert.ok(html.includes('name="twitter:card" content="summary_large_image"'), route + ': card type');
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(blocks.length, 1, route + ': one JSON-LD block');
  const graph = JSON.parse(blocks[0][1])['@graph'];
  const home = route === 'index.html' || route === 'pl/index.html';
  assert.deepEqual(graph.map((node) => node['@type']), ['WebSite', 'Person', home ? 'ProfilePage' : 'WebPage', ...(offerRoutes.includes(route) ? ['Service'] : [])], route + ': entity types');
  assert.equal(graph[2].url, 'https://isentor.github.io/' + route.replace(/index\.html$/, ''), route + ': entity url equals canonical');
  assert.equal(graph[2].inLanguage, lang, route + ': entity language');
  for (const key of ['aggregateRating', 'review', 'address', 'telephone']) assert.ok(!blocks[0][1].includes('"' + key + '"'), route + ': no ' + key);
}
for (const lang of ['en', 'pl']) {
  const png = await readFile(new URL('og/card-' + lang + '.png', distDirectory));
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], 'card size ' + lang);
}

// Search Console ownership: the exact tag, once, only on the root page.
const verificationTag = '<meta name="google-site-verification" content="lxOkQOr_Ym4zchX4pDDUQQFTjUG2B39b-jN4xDaOU4w">';
for (const [index, html] of generatedPages.entries()) {
  const expected = htmlFiles[index] === 'index.html' ? 1 : 0;
  assert.equal(html.split(verificationTag).length - 1, expected, htmlFiles[index] + ': verification tag count');
  assert.equal(html.split('google-site-verification').length - 1, expected, htmlFiles[index] + ': no other verification tag');
}

// Short offer (M07): seven situations, own protected contact, no prices, and a way in from every header and both homepages.
for (const [file, path, home, homeFile] of [['services/index.html', '/services/', '/', 'index.html'], ['pl/oferta/index.html', '/pl/oferta/', '/pl/', 'pl/index.html']]) {
  const html = generatedPages[htmlFiles.indexOf(file)];
  const situations = html.match(/<section id="situations"[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.equal((situations.match(/<h3/g) ?? []).length, 7, file + ': seven situations');
  const own = html.match(/<section\b[^>]*id="contact"[\s\S]*?<\/section>/)?.[0] ?? '';
  for (const href of contactLinks) assert.ok(own.includes(`href="${href}"`), file + ': contact must retain ' + href);
  assert.match(html, /<a class="premium-button" href="#contact"/, file + ': the primary action leads to contact');
  assert.ok(html.includes(`href="${home}"`), file + ': link to the full portfolio');
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? '';
  assert.doesNotMatch(main.replace(/<[^>]+>/g, ' '), /\d\s?(?:zł|PLN|EUR|USD|€)|[$€]\s?\d|gwarant|guarantee/i, file + ': no prices or guarantees');
  assert.doesNotMatch(main, /Grytycy|own add-on|napisałem/i, file + ': no unconfirmed claim of sole authorship');
  const offer = generatedPages[htmlFiles.indexOf(homeFile)].match(/<section id="expertise"[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.ok(offer.includes(`href="${path}"`), homeFile + ': the offer section links to the short offer');
  for (const [index, page] of generatedPages.entries()) {
    if (htmlFiles[index].startsWith('pl/') !== file.startsWith('pl/')) continue;
    const header = page.match(/<header[\s\S]*?<\/header>/)?.[0] ?? '';
    assert.ok(header.includes('class="offer-menu"') && header.includes(`href="${path}"`), htmlFiles[index] + ': header offers both offer paths');
  }
}

const assetDirectory = new URL('_astro/', distDirectory);
const cssFiles = (await readdir(assetDirectory)).filter((file) => file.endsWith('.css'));
assert.ok(cssFiles.length > 0, 'build must emit a stylesheet');
const css = (await Promise.all(cssFiles.map((file) => readFile(new URL(file, assetDirectory), 'utf8')))).join('\n');
assert.ok(css.includes('prefers-reduced-motion'), 'built CSS must include reduced motion handling');

console.log(`Verified ${homepageIds.length} homepage IDs, ${caseStudyText.length} case study markers, ${htmlFiles.length} HTML routes, screenshot assets, privacy guards, and reduced motion CSS.`);
