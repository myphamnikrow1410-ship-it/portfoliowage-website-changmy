/** Regenerate the two deployable HTML pages from src/content.json. No dependencies. */
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const data = JSON.parse(readFileSync(resolve(root, 'src/content.json'), 'utf8'));
const { profile, education, projects } = data;
const output = resolve(root, 'public');
const e = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iconPaths = {
 arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>', back:'<path d="M19 12H5m6-6-6 6 6 6"/>', external:'<path d="M13 5h6v6m0-6-9 9M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>', chevron:'<path d="m6 9 6 6 6-6"/>', up:'<path d="M12 19V5m-6 6 6-6 6 6"/>', sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', moon:'<path d="M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z"/>', menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>', file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6M8 13h8m-8 4h8"/>', image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m3 16 5-5 4 4 3-3 6 6"/>', download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3"/>', copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>', mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>', pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>', phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2A18 18 0 0 1 4 6.2 2 2 0 0 1 6 4h3l2 5-2.4 1.6a15 15 0 0 0 4.8 4.8L15 13l5 2a2 2 0 0 1 2 1.9Z"/>', briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-9 0v3"/>', home:'<path d="m3 10 9-7 9 7v10H3Zm6 10v-6h6v6"/>', court:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16M3 10h18M3 14h18"/>', check:'<path d="m5 12 4 4L19 6"/>'
};
const ic = (name, cls='') => `<svg class="icon ${e(cls)}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${iconPaths[name] || ''}</svg>`;
const mark = () => `<span class="monogram" aria-hidden="true"><svg viewBox="0 0 76 56" fill="none" width="76" height="56"><path d="M6 49V7l18 24L42 7v42M42 7l14 23L70 7M56 30v19" stroke="currentColor" stroke-width="4.5" stroke-linecap="square" stroke-linejoin="miter"/><path d="M6 55h64" stroke="currentColor" stroke-width="1" opacity=".35"/></svg></span>`;
const divider = () => '<div class="section-divider" aria-hidden="true"></div>';
const tags = items => `<ul class="tags" aria-label="Skills and tools">${items.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`;
const list = items => `<ul class="contributions">${items.map(x=>`<li>${e(x)}</li>`).join('')}</ul>`;
const external = u => /^https?:\/\//i.test(u || '');
function asset(u, base='') {
  if (!u) return null;
  if (external(u)) return u;
  if (!u.startsWith('assets/') || u.includes('..') || !existsSync(resolve(output,u))) throw Error(`Missing or unsafe asset: ${u}`);
  return base + u;
}
function outLink(url, label, cls='', base='', labelExtra='') {
  if (!url) return '';
  const href=asset(url,base);
  return `<a class="${e(cls)}" href="${e(href)}" target="_blank" rel="noopener noreferrer" aria-label="${e(labelExtra || label)} (opens in a new tab)">${e(label)} ${ic('external')}</a>`;
}
function cvAction(base='') {
  return profile.cv ? `<a class="button secondary" href="${e(asset(profile.cv,base))}" ${external(profile.cv)?'target="_blank" rel="noopener noreferrer"':'download'}>${ic('download')} Download CV</a>` : '';
}

const links = [
  ['About', 'about'],
  ['Education', 'education'],
  ['Projects', 'projects'],
  ['Research', 'achievements'],
  ['Skills', 'skills'],
  ['Credentials', 'certifications'],
  ['Contact', 'contact']
];

function header(casePage = false) {
  const menu = casePage
    ? '<a href="../../">Home</a><a href="../../#projects">Back to Projects</a>'
    : links.map(([label, id]) => `<a href="#${id}">${e(label)}</a>`).join('\n');
  return `<header class="site-header${casePage ? ' case-header' : ''}">
  <div class="header-inner">
    <nav id="primary-nav" class="primary-nav" aria-label="Primary navigation">${menu}</nav>
    <button type="button" class="menu-toggle icon-button" aria-expanded="false" aria-controls="primary-nav" hidden>${ic('menu', 'menu-open')}${ic('close', 'menu-close')}<span>Menu</span></button>
    <button type="button" class="theme-toggle icon-button" aria-label="Switch to dark mode" title="Switch to dark mode" hidden>${ic('sun', 'light-icon')}${ic('moon', 'dark-icon')}</button>
  </div>
</header>`;
}

function section(id, title, body, options = {}) {
  return `${divider()}
<section class="section ${options.className || ''}" id="${id}" aria-labelledby="heading-${id}">
  <div class="section-heading">${options.number ? `<span class="section-index">${options.number}</span>` : ''}<h2 id="heading-${id}">${e(title)}</h2></div>
  <div class="section-body">${body}</div>
</section>`;
}

function preview(project, base = '', className = 'project-cover') {
  return `<figure class="${className}">
  <img src="${e(asset(project.cover, base))}" alt="${e(project.coverAlt)}" width="${project.coverSize[0]}" height="${project.coverSize[1]}" loading="lazy" decoding="async">
  <figcaption>UI design artifact</figcaption>
</figure>`;
}

function dateInfo(value) {
  const [month, year] = value.split(' ');
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const number = String(months.indexOf(month) + 1).padStart(2, '0');
  return { label: `${number}/${year}`, iso: `${year}-${number}` };
}

function projectCard(project) {
  const date = dateInfo(project.date);
  const facts = project.role && project.platform ? `<dl class="project-facts">
    <div><dt>Role</dt><dd>${e(project.role)}</dd></div>
    <div><dt>Platform</dt><dd>${e(project.platform)}</dd></div>
  </dl>` : '';
  const action = project.id === 'hitalent'
    ? `<div class="actions"><a class="button primary" href="projects/hitalent/">Explore case study ${ic('arrow')}</a></div>`
    : '';
  return `<article class="project-card${project.id === 'hitalent' ? ' featured' : ''}" id="${e(project.id)}" aria-labelledby="title-${e(project.id)}">
  ${preview(project)}
  <div class="project-content">
    <header class="project-card-heading">
      <div><p class="project-kind">${e(project.type)}</p><h3 id="title-${e(project.id)}">${e(project.name)}</h3></div>
      <time class="meta date" datetime="${date.iso}">${date.label}</time>
    </header>
    <p class="project-description">${e(project.overview)}</p>
    ${facts}
    <h4>Research contributions</h4>
    ${list(project.contributions)}
    ${action}
  </div>
</article>`;
}

function artifactRows(items, base = '', library = false) {
  return `<ul class="artifact-list${library ? ' library-list' : ''}">${items.map(item => `
  <li>
    <div class="artifact-info">${ic('file')}<div><span class="artifact-name">${e(item.title)}</span>${library ? `<span class="artifact-category">${e(item.category)}</span>` : ''}</div></div>
    <div class="artifact-end">${item.count ? `<span class="artifact-count">${e(item.count)}</span>` : ''}${item.url ? outLink(item.url, 'View', 'artifact-link', base, `View ${item.title}`) : ''}</div>
  </li>`).join('')}
</ul>`;
}

function toolGroups(project) {
  return `<div class="tool-groups">${project.tools.map(group => `
  <div>${group.group ? `<div class="tool-label">${e(group.group)}</div>` : ''}${tags(group.items)}</div>`).join('')}
</div>`;
}

function footer() {
  return `<footer class="footer">
  <span>${e(profile.name)} <span class="footer-dot">·</span> Research &amp; Data Analysis</span>
  <a href="#top" class="back-top">Back to Top ${ic('up')}</a>
</footer>`;
}

function layout({ title, description, base = '', body, casePage = false }) {
  const canonical = new URL(casePage ? 'projects/hitalent/' : '.', profile.portfolio).href;
  const imageUrl = new URL(casePage ? 'assets/images/hitalent.webp' : profile.portrait, profile.portfolio).href;
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${e(description)}">
  <meta property="og:title" content="${e(title)}">
  <meta property="og:description" content="${e(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${e(canonical)}">
  <meta property="og:image" content="${e(imageUrl)}">
  <meta name="theme-color" content="#F5F4F8">
  <title>${e(title)}</title>
  <link rel="canonical" href="${e(canonical)}">
  <link rel="icon" type="image/svg+xml" href="${base}assets/favicon.svg">
  <script src="${base}assets/theme-init.js"></script>
  <link rel="preload" href="${base}assets/fonts/InterVariable.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${base}assets/styles.css">
  <script src="${base}assets/site.js" defer></script>
</head>
<body>
  <a href="#main-content" class="skip-link">Skip to content</a>
  <div class="page-frame" id="top">
    ${header(casePage)}
    <main id="main-content" tabindex="-1">
      ${body}
    </main>
    ${footer()}
  </div>
</body>
</html>
`;
}

const phoneHref = profile.phone.replace(/[^+\d]/g, '');
const profileSection = `<section id="profile" class="profile-section" aria-labelledby="profile-name">
  <div id="identity" class="identity-banner">${mark()}</div>
  <div class="profile profile-revised">
    <div class="profile-copy">
      <div class="profile-intro">
        <h1 id="profile-name">${e(profile.name)}</h1>
        <p class="profile-disciplines"><span>${e(profile.role)}</span><span>${e(profile.secondaryRole)}</span></p>
        <p class="positioning">${e(profile.positioning)}</p>
      </div>
      <div class="actions">
        <a class="button primary" href="#projects">Explore projects ${ic('arrow')}</a>
        ${cvAction()}
      </div>
      <address class="profile-contact" aria-label="Contact information">
        <div class="contact-line"><a href="tel:${e(phoneHref)}">${ic('phone')}<span>${e(profile.phone)}</span></a></div>
        <div class="email-row">
          <a class="email-link" href="mailto:${e(profile.email)}">${ic('mail')}<span>${e(profile.email)}</span></a>
          <button class="icon-button copy-button" type="button" data-copy="${e(profile.email)}" hidden aria-label="Copy email address" title="Copy email address">${ic('copy')}<span>Copy</span></button>
        </div>
        <p class="copy-status" role="status" aria-live="polite"></p>
        <div class="location">${ic('pin')}<span>${e(profile.location)}</span></div>
      </address>
    </div>
    <img class="portrait" src="${e(asset(profile.portrait))}" alt="Portrait of ${e(profile.name)}" width="280" height="420" decoding="async" fetchpriority="high">
  </div>
</section>`;

const about = section('about', 'About Me', `
  ${data.about.map(paragraph => `<p>${e(paragraph)}</p>`).join('\n  ')}
  <blockquote class="philosophy"><span class="quote-mark" aria-hidden="true">“</span><p>${e(data.philosophy)}</p></blockquote>`);

const educationSection = section('education', 'Education', `
  <div class="entry-top">
    <div><h3>${e(education.institution)}</h3><p class="entry-subtitle">${e(education.degree)}</p></div>
    <span class="meta date">${e(education.date)}</span>
  </div>
  <dl class="education-meta">
    <div><dt>GPA</dt><dd>${e(education.gpa)}</dd></div>
    <div><dt>Major</dt><dd>${e(education.major)}</dd></div>
  </dl>
  <h4>Recognition</h4>${list(education.recognition)}
  <div class="thesis"><h4>Graduation Thesis</h4><p>${e(education.thesis)}</p></div>`);

const projectSection = section('projects', 'Selected Projects', `
  <div class="project-list">${projects.map(projectCard).join('\n')}</div>`, { className: 'projects-section' });

const researchByYear = new Map();
for (const entry of data.research) {
  if (!researchByYear.has(entry.date)) researchByYear.set(entry.date, []);
  researchByYear.get(entry.date).push(entry);
}
const researchGroups = Array.from(researchByYear, ([year, entries]) => `
  <div class="research-year">
    <h3 class="research-year-label">${e(year)}</h3>
    <div class="research-list">${entries.map(entry => `
      <article class="research-entry">
        <h4>${e(entry.title)}</h4>
        <p>${e(entry.description)}</p>
      </article>`).join('')}
    </div>
  </div>`).join('');
const achievements = section('achievements', 'Achievements & Academic Research', researchGroups);

const skills = section('skills', 'Skills & Tools', `
  <div class="skills-grid">${Object.entries(data.skills).map(([group, items]) => `
    <div class="skill-group"><h3>${e(group)}</h3>${tags(items)}</div>`).join('')}
  </div>`);

const certificateGroups = Object.entries(data.certifications).map(([group, items]) => `
  <div class="certificate-group">
    <h3>${e(group)}</h3>
    <ul class="certificate-list">${items.map(item => `
      <li>${ic('file')}${item.url ? outLink(item.url, item.title, 'certificate-link') : `<span class="certificate-link">${e(item.title)}</span>`}</li>`).join('')}
    </ul>
  </div>`).join('');
const languages = data.languages.map(language => {
  const title = language.url ? outLink(language.url, language.title, 'text-link') : e(language.title);
  const scores = language.scores ? `<dl class="language-scores" aria-label="TOEIC scores">${Object.entries(language.scores).map(([skill, score]) => `
    <div><dt>${e(skill)}</dt><dd>${e(score)}</dd></div>`).join('')}
  </dl>` : '';
  return `<div class="language-group"><h4>${title}</h4>${scores}</div>`;
}).join('\n');
const credentials = section('certifications', 'Certifications & Languages', `
  <div class="credentials-layout">
    <div class="certificate-groups">${certificateGroups}</div>
    <div class="languages-block" id="languages"><h3>Languages</h3>${languages}</div>
  </div>`);

const contact = section('contact', "Let's Connect", `
  <p class="contact-intro">${e(profile.closing)}</p>
  <address class="contact-details">
    <a class="email-link" href="mailto:${e(profile.email)}">${ic('mail')}<span>${e(profile.email)}</span></a>
    <a class="contact-phone" href="tel:${e(phoneHref)}">${ic('phone')}<span>${e(profile.phone)}</span></a>
    <div class="location">${ic('pin')}<span>${e(profile.location)}</span></div>
  </address>
  <div class="actions"><a class="button primary" href="mailto:${e(profile.email)}">${ic('mail')} Email Me</a></div>`);

const homepage = layout({
  title: `${profile.name} — Research & Data Analysis Portfolio`,
  description: `${profile.name}, an Investment Economics graduate from the Academy of Finance. Explore market research, qualitative research, academic achievements and project work.`,
  body: [profileSection, about, educationSection, projectSection, achievements, skills, credentials, contact].join('\n')
});

const hitalent = projects.find(project => project.id === 'hitalent');
const caseBase = '../../';
const caseIntro = `<div class="case-intro">
  <a class="back-link" href="../../#projects">Back to Projects</a>
  <p class="eyebrow">Independent project · Case study</p>
  <h1>HiTalent</h1>
  <p class="case-description">Recruitment Management System</p>
  <dl class="case-meta">${[
    ['Role', hitalent.role], ['Project type', hitalent.type], ['Date', dateInfo(hitalent.date).label], ['Platform', hitalent.platform]
  ].map(([label, value]) => `<div><dt>${label}</dt><dd>${e(value)}</dd></div>`).join('')}
  </dl>
  <div class="actions">
    <a class="button primary" href="#overview">Explore the analysis</a>
    <a class="button secondary" href="#deliverables">Deliverable library</a>
  </div>
</div>`;
const caseSections = [{ id: 'overview', title: 'Project Overview' }, ...data.caseStudy, { id: 'deliverables', title: 'Deliverable Library' }];
const caseNav = `<nav class="case-contents" aria-label="Case study contents">
  <p class="eyebrow">On this page</p>
  <ol>${caseSections.map((stage, index) => `<li><a href="#${stage.id}"><span>${String(index + 1).padStart(2, '0')}</span>${e(stage.title)}</a></li>`).join('')}</ol>
</nav>`;
const overview = section('overview', 'Project Overview', `
  <p>${e(hitalent.overview)}</p>
  ${preview(hitalent, caseBase, 'project-preview has-image')}
  <h3 class="small-heading">Research contributions</h3>${list(hitalent.contributions)}
  <h3 class="small-heading">Project tools</h3>${toolGroups(hitalent)}`, { number: '01' });
const stages = data.caseStudy.map((stage, index) => section(stage.id, stage.title, `
  <p>${e(stage.intro)}</p>
  ${stage.artifacts.length ? artifactRows(stage.artifacts.map(id => hitalent.artifacts.find(item => item.id === id)), caseBase) : ''}`,
  { number: String(index + 2).padStart(2, '0') }
)).join('\n');
const library = section('deliverables', 'Deliverable Library', `
  <p>Project artifacts developed for HiTalent, with links to the original project materials.</p>
  ${artifactRows(hitalent.artifacts, caseBase, true)}
  <div class="actions">
    ${outLink(hitalent.url, 'View project materials', 'button primary', caseBase)}
    <a class="button secondary" href="../../#projects">Back to Projects</a>
  </div>`, { number: String(caseSections.length).padStart(2, '0') });
const casePage = layout({
  title: `HiTalent Case Study — ${profile.name}`,
  description: 'Market and competitor research, qualitative stakeholder insights, and the business analysis artifacts behind the HiTalent Recruitment Management System.',
  base: caseBase,
  casePage: true,
  body: [caseIntro, caseNav, overview, stages, library].join('\n')
});

for (const [file, html] of [['index.html', homepage], ['projects/hitalent/index.html', casePage]]) {
  const path = resolve(output, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, html);
}
console.log('Generated public/index.html and public/projects/hitalent/index.html.');
