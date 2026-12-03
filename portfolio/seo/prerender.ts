// Build-time SEO/AEO plugin.
//
// The app renders client-side, so the raw HTML that crawlers download is an
// empty <div id="root">. Many AI crawlers (GPTBot, ClaudeBot, PerplexityBot)
// don't run JavaScript, so this plugin writes the page content into the HTML
// at build time:
//   - dist/index.html           home content inside #root
//   - dist/projects/index.html  project index, with its own title/meta/canonical
//   - dist/llms.txt             plain-text profile for LLMs
// React replaces #root's contents on mount, so visitors see the normal app.
import type { Plugin } from 'vite'
import {
  CAPABILITIES,
  CERTIFICATES,
  EXPERIENCE,
  FEATURED_PROJECTS,
  PROJECT_INDEX,
  PROJECTS_DESCRIPTION,
  PROJECTS_TITLE,
  SITE_URL,
  SKILLS,
} from '../src/data/content.ts'

const EMAIL = 'rebadomiarobert@gmail.com'
const GITHUB = 'https://github.com/SHUUAA'
const LINKEDIN = 'https://www.linkedin.com/in/joshua-robert-rebadomia-980923312/'
const CV = '/Joshua_Rebadomia_CV_2026.pdf'
const HEADLINE = 'AI Engineer, Data Analyst & Full-Stack Developer'
const SUMMARY =
  'Joshua Robert Rebadomia is an AI Engineer, Data Analyst and Full-Stack Developer based in Cebu City, Philippines, currently a Backend Developer & AI Engineer at Polaris Dev. He builds agentic automation workflows, RAG chatbots, Power BI dashboards and report portals, IoT systems, and production web and mobile apps.'

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const year = (date: string) => new Date(date).getFullYear()

// Visually hidden until React mounts and replaces it.
const wrap = (inner: string) =>
  `<div data-prerender style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap">${inner}</div>`

const nav = `<nav><a href="/">Home</a> · <a href="/projects">Projects</a> · <a href="${CV}">Resume (PDF)</a> · <a href="${GITHUB}">GitHub</a> · <a href="${LINKEDIN}">LinkedIn</a></nav>`

function homeBody() {
  return wrap(`${nav}<main>
<h1>Joshua Rebadomia, ${esc(HEADLINE)}</h1>
<p>${esc(SUMMARY)}</p>
<section><h2>Experience</h2>${EXPERIENCE.map(
    (e) => `<article><h3>${esc(e.role)}, ${esc(e.company)}</h3><p>${esc(e.period)} · ${esc(e.location)}</p><p>${esc(e.description)}</p></article>`,
  ).join('')}</section>
<section><h2>Core capabilities</h2>${CAPABILITIES.map(
    (c) => `<article><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p></article>`,
  ).join('')}</section>
<section><h2>Selected work</h2>${FEATURED_PROJECTS.map(
    (p) => `<article><h3>${esc(p.title)}</h3><p>${esc(p.category)} · ${esc(p.year)}</p><p>${esc(p.description)}</p><p>Built with ${esc(p.tech.join(', '))}.</p></article>`,
  ).join('')}<p><a href="/projects">See all ${PROJECT_INDEX.length} projects</a></p></section>
<section><h2>Certifications</h2><ul>${CERTIFICATES.map(
    (c) => `<li>${esc(c.title)}, ${esc(c.issuer)} (${esc(c.date)})${'verifyUrl' in c && c.verifyUrl ? ` · <a href="${esc(c.verifyUrl)}">Verify</a>` : ''}</li>`,
  ).join('')}</ul></section>
<section><h2>Skills</h2><ul>${SKILLS.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></section>
<section><h2>Contact</h2><p>Email: <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="${GITHUB}">GitHub</a> · <a href="${LINKEDIN}">LinkedIn</a></p></section>
</main>`)
}

function projectsBody() {
  return wrap(`${nav}<main>
<h1>Projects</h1>
<p>${esc(PROJECTS_DESCRIPTION)}</p>
${PROJECT_INDEX.map(
    (p) => `<article><h2>${esc(p.title)}</h2><p>${year(p.date)}</p><p>${esc(p.description)}</p><p>Built with ${esc(p.tech.join(', '))}.</p><p><a href="https://github.com/${esc(p.repo)}">Source on GitHub</a></p></article>`,
  ).join('\n')}
</main>`)
}

function projectsJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/projects#page`,
    url: `${SITE_URL}/projects`,
    name: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#person` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: PROJECT_INDEX.length,
      itemListElement: PROJECT_INDEX.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: p.title,
          description: p.description,
          dateCreated: p.date,
          keywords: p.tech.join(', '),
          creator: { '@id': `${SITE_URL}/#person` },
        },
      })),
    },
  }
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
}

function llmsTxt() {
  const lines = [
    '# Joshua Robert Rebadomia',
    '',
    `> ${SUMMARY}`,
    '',
    '## Quick facts',
    '',
    `- Role: Backend Developer & AI Engineer at Polaris Dev (Oct 2026 to present)`,
    '- Location: Cebu City, Philippines',
    '- Focus: AI engineering, agentic automation, RAG chatbots, data analytics and Power BI, full-stack web and mobile development',
    '- Education: Cebu Institute of Technology - University',
    `- Contact: ${EMAIL}`,
    '',
    '## Experience',
    '',
    ...EXPERIENCE.map((e) => `- **${e.role}, ${e.company}** (${e.period}, ${e.location}): ${e.description}`),
    '',
    '## Core capabilities',
    '',
    ...CAPABILITIES.map((c) => `- **${c.title}**: ${c.desc}`),
    '',
    '## Projects',
    '',
    ...PROJECT_INDEX.map((p) => `- **${p.title}** (${year(p.date)}; ${p.tech.join(', ')}): ${p.description}`),
    '',
    '## Certifications',
    '',
    ...CERTIFICATES.map(
      (c) => `- ${c.title}, ${c.issuer} (${c.date})${'verifyUrl' in c && c.verifyUrl ? `: [verify](${c.verifyUrl})` : ''}`,
    ),
    '',
    '## Skills',
    '',
    SKILLS.join(', '),
    '',
    '## Links',
    '',
    `- [Home](${SITE_URL}/): Overview, experience, capabilities, certifications and selected work`,
    `- [Projects](${SITE_URL}/projects): Full project index`,
    `- [CV (PDF)](${SITE_URL}${CV}): Résumé`,
    `- [GitHub](${GITHUB}): Source code`,
    `- [LinkedIn](${LINKEDIN}): Professional profile`,
    '',
  ]
  return lines.join('\n')
}

function setMeta(html: string, attr: 'name' | 'property', key: string, value: string) {
  const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`)
  if (!re.test(html)) throw new Error(`prerender: missing <meta ${attr}="${key}">`)
  return html.replace(re, `$1${esc(value)}$2`)
}

function fillRoot(html: string, body: string) {
  if (!html.includes('<div id="root"></div>')) throw new Error('prerender: #root not found')
  return html.replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

export function seoPrerender(): Plugin {
  return {
    name: 'seo-prerender',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const index = bundle['index.html']
      if (!index || index.type !== 'asset') throw new Error('prerender: index.html not in bundle')
      const base = String(index.source)

      index.source = fillRoot(base, homeBody())

      let projects = fillRoot(base, projectsBody())
      const url = `${SITE_URL}/projects`
      projects = projects.replace(/<title>[^<]*<\/title>/, `<title>${esc(PROJECTS_TITLE)}</title>`)
      projects = projects.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
      projects = setMeta(projects, 'name', 'description', PROJECTS_DESCRIPTION)
      projects = setMeta(projects, 'property', 'og:url', url)
      projects = setMeta(projects, 'property', 'og:title', PROJECTS_TITLE)
      projects = setMeta(projects, 'property', 'og:description', PROJECTS_DESCRIPTION)
      projects = setMeta(projects, 'name', 'twitter:title', PROJECTS_TITLE)
      projects = setMeta(projects, 'name', 'twitter:description', PROJECTS_DESCRIPTION)
      projects = projects.replace('</head>', `${projectsJsonLd()}\n  </head>`)
      this.emitFile({ type: 'asset', fileName: 'projects/index.html', source: projects })

      this.emitFile({ type: 'asset', fileName: 'llms.txt', source: llmsTxt() })
    },
  }
}
