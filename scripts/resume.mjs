// Builds resume.tex and cv.tex (Jake Gutierrez's template, MIT) from src/data/resumeData.js,
// the same file the website renders, so the PDFs never drift from the site.
//   node scripts/resume.mjs            -> writes build/resume/{resume,cv}.tex
// CI compiles them with tectonic into public/{resume,cv}.pdf (.github/workflows/resume.yml).
import { mkdirSync, writeFileSync } from 'node:fs'
import { resumeData } from '../src/data/resumeData.js'

// On the site but never in the PDFs: this company's role, and any mention of it in a project.
const OFF_RESUME = 'Multiverz'
const d = {
    ...resumeData,
    experience: resumeData.experience.filter((e) => e.company !== OFF_RESUME),
    projects: resumeData.projects.map((p) => ({ ...p, description: p.description.replace(`Built at ${OFF_RESUME}. `, '') })),
}

const OUT = 'build/resume'
// The projects on the resume, by title, so adding one to the site doesn't change it; the CV lists all.
const RESUME_PROJECTS = ['Smriti', 'nuace-db', 'ARGUS', 'AgeWell']

// LaTeX-escape plain text. Applied to every string from the data file.
export function esc(s = '') {
    return String(s)
        .replace(/\\/g, '\\textbackslash{}')
        .replace(/([&%$#_{}])/g, '\\$1')
        .replace(/~/g, '\\textasciitilde{}')
        .replace(/\^/g, '\\textasciicircum{}')
        .replace(/</g, '\\textless{}')
        .replace(/>/g, '\\textgreater{}')
        .replace(/→/g, '$\\rightarrow$')
        .replace(/[–—]/g, '--')
        .replace(/"([^"]*)"/g, "``$1''") // LaTeX quotes, so the opening one isn't backwards
        .replace(/[“”]/g, '"')
        .replace(/[‘’]/g, "'")
}

const link = (url, text) => `\\link{${url.replace(/([%#&_])/g, '\\$1')}}{${esc(text)}}`
const dates = (s = '') => esc(s.replace(/\s+-\s+/g, ' -- '))
const bare = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

const PREAMBLE = String.raw`\documentclass[letterpaper,11pt]{article}

\usepackage{latexsym}
\usepackage[empty]{fullpage}
\usepackage{titlesec}
\usepackage{marvosym}
\usepackage[usenames,dvipsnames]{xcolor}
\usepackage{verbatim}
\usepackage{enumitem}
\usepackage[colorlinks=true,urlcolor=blue,linkcolor=blue]{hyperref}
\usepackage{fancyhdr}
\usepackage[english]{babel}
\usepackage{tabularx}
\usepackage{iftex}
\ifPDFTeX
  \input{glyphtounicode}
  \pdfgentounicode=1 % machine-readable for ATS
\fi

\pagestyle{fancy}
\fancyhf{}
\fancyfoot{}
\renewcommand{\headrulewidth}{0pt}
\renewcommand{\footrulewidth}{0pt}

\addtolength{\oddsidemargin}{-0.5in}
\addtolength{\evensidemargin}{-0.5in}
\addtolength{\textwidth}{1in}
\addtolength{\topmargin}{-.5in}
\addtolength{\textheight}{1.0in}

\urlstyle{same}
\raggedbottom
\raggedright
\setlength{\tabcolsep}{0in}

\titleformat{\section}{
  \vspace{-4pt}\scshape\raggedright\large
}{}{0em}{}[\color{black}\titlerule \vspace{-5pt}]

% Every link: blue and underlined.
\newcommand{\link}[2]{\href{#1}{\color{blue}\underline{#2}}}

\newcommand{\resumeItem}[1]{\item\small{{#1 \vspace{-2pt}}}}
\newcommand{\resumeSubheading}[4]{
  \vspace{-2pt}\item
    \begin{tabular*}{0.97\textwidth}[t]{l@{\extracolsep{\fill}}r}
      \textbf{#1} & #2 \\
      \textit{\small#3} & \textit{\small #4} \\
    \end{tabular*}\vspace{-7pt}
}
\newcommand{\resumeProjectHeading}[2]{
    \item
    \begin{tabular*}{0.97\textwidth}{l@{\extracolsep{\fill}}r}
      \small#1 & \small#2 \\
    \end{tabular*}\vspace{-7pt}
}
\renewcommand\labelitemii{$\vcenter{\hbox{\tiny$\bullet$}}$}
\newcommand{\resumeSubHeadingListStart}{\begin{itemize}[leftmargin=0.15in, label={}]}
\newcommand{\resumeSubHeadingListEnd}{\end{itemize}}
\newcommand{\resumeItemListStart}{\begin{itemize}}
\newcommand{\resumeItemListEnd}{\end{itemize}\vspace{-5pt}}
`

function heading() {
    const p = d.personal
    const line1 = [esc(p.phone), link(`mailto:${p.email}`, p.email), link(p.links.portfolio, bare(p.links.portfolio))]
    const line2 = [link(p.links.linkedin, bare(p.links.linkedin)), link(p.links.github, bare(p.links.github))]
    return String.raw`\begin{center}
    \textbf{\Huge \scshape ${esc(d.name)}} \\ \vspace{1pt}
    \small ${line1.join(' $|$ ')} \\
    \small ${line2.join(' $|$ ')}
\end{center}
`
}

const items = (list) => list.length
    ? `      \\resumeItemListStart\n${list.map((b) => `        \\resumeItem{${esc(b)}}`).join('\n')}\n      \\resumeItemListEnd`
    : ''

// maxBullets: a number, or a function of the role's position (newest first).
function experience(maxBullets, skip = () => false) {
    const cap = typeof maxBullets === 'function' ? maxBullets : () => maxBullets
    const rows = d.experience.filter((e) => !skip(e)).map((e, i) => {
        const bullets = e.achievements?.length ? e.achievements : [e.description].filter(Boolean)
        const where = e.companyLocation ? `${e.location} (${e.companyLocation})` : e.location
        return `    \\resumeSubheading
      {${esc(e.role)}}{${dates(e.duration)}}
      {${esc(e.company)}}{${esc(where)}}
${items(bullets.slice(0, cap(i)))}`
    })
    return `\\section{Experience}\n  \\resumeSubHeadingListStart\n${rows.join('\n')}\n  \\resumeSubHeadingListEnd\n`
}

function skills() {
    const s = d.skills
    const groups = [
        ['Languages', s.languages], ['AI/ML', s.ai_ml], ['Agentic AI Tools', s.agentic_tools], ['Agent Orchestration', s.agent_orchestration], ['LLMs and Agents', s.llms_agents],
        ['Backend and Data', s.backend_db], ['Frontend', s.frontend], ['Cloud and Tools', s.cloud_devops],
        ['Embedded', s.embedded],
    ].filter(([, v]) => v?.length)
    return `\\section{Technical Skills}
 \\begin{itemize}[leftmargin=0.15in, label={}]
    \\small{\\item{
${groups.map(([k, v]) => `     \\textbf{${esc(k)}}{: ${esc(v.join(', '))}}`).join(' \\\\\n')}
    }}
 \\end{itemize}
`
}

function projects(list, maxBullets, maxTech) {
    const rows = list.map((p) => {
        const links = [p.demo && link(p.demo, 'Live'), p.github && link(p.github, 'GitHub'), p.video && link(d.personal.links.portfolio + p.video, 'Video')].filter(Boolean)
        const right = links.length ? links.join(' $|$ ') : esc(p.year || '')
        return `      \\resumeProjectHeading
          {\\textbf{${esc(p.title)}} $|$ \\emph{${esc(p.tech.slice(0, maxTech).join(', '))}}}{${right}}
${items([p.description, ...p.details].slice(0, maxBullets))}`
    })
    return `\\section{Projects}\n    \\resumeSubHeadingListStart\n${rows.join('\n')}\n    \\resumeSubHeadingListEnd\n`
}

// full: every PR with its title; otherwise PR numbers and a status count, one line per project.
function openSource(full) {
    const rows = d.openSource.filter((o) => o.prs?.length).map((o) => {
        const state = (pr) => (pr.status === 'merged' ? 'merged' : 'in review')
        const prs = full
            ? o.prs.map((pr) => `${link(pr.url, `#${pr.number}`)} ${esc(pr.title)} (${state(pr)})`)
            : [o.prs.map((pr) => link(pr.url, `#${pr.number}`)).join(', ') + ` (${[...new Set(o.prs.map(state))].join(', ')})`]
        return `        \\resumeItem{\\textbf{${esc(o.title)}} (${esc(o.subtitle)}): ${prs.join('; ')}}`
    })
    return `\\section{Open Source}\n  \\resumeSubHeadingListStart\n    \\item\n      \\resumeItemListStart\n${rows.join('\n')}\n      \\resumeItemListEnd\n  \\resumeSubHeadingListEnd\n`
}

function education(full) {
    const g = d.education.degree
    const sgpa = full ? [`Semester SGPA: ${g.semesters.map((s) => `${s.sem} ${s.sgpa}`).join(', ')}.`] : []
    const rows = [`    \\resumeSubheading
      {${esc(g.university)}}{${esc(g.location)}}
      {${esc(g.name)}; CGPA ${esc(g.cgpa)}/10}{${dates(g.year)}}
${items([g.highlight, ...sgpa])}`]
    if (full) {
        for (const s of d.education.secondary) {
            rows.push(`    \\resumeSubheading\n      {${esc(s.institution)}}{${esc(s.score)}}\n      {${esc(s.name)}}{${dates(s.year)}}`)
        }
    }
    return `\\section{Education}\n  \\resumeSubHeadingListStart\n${rows.join('\n')}\n  \\resumeSubHeadingListEnd\n`
}

function listSection(title, list) {
    const rows = list.map((a) => {
        const name = a.verifyLink ? link(a.verifyLink, a.title) : esc(a.title)
        return `        \\resumeItem{\\textbf{${name}}: ${esc(a.description)} (${esc(a.year)})}`
    })
    return `\\section{${title}}\n  \\resumeSubHeadingListStart\n    \\item\n      \\resumeItemListStart\n${rows.join('\n')}\n      \\resumeItemListEnd\n  \\resumeSubHeadingListEnd\n`
}

const awards = d.achievements.filter((a) => a.kind !== 'certification')
const certs = d.achievements.filter((a) => a.kind === 'certification')
const doc = (body) => `${PREAMBLE}\n\\begin{document}\n\n${heading()}\n${body.join('\n')}\n\\end{document}\n`

// Resume rules: Experience, Technical Skills, Projects, Education, Achievements; ~2 pages.
export const resume = doc([
    experience((i) => (i < 2 ? 3 : i < 5 ? 2 : 1), (e) => e.company === 'IUCAA'),
    skills(),
    projects(d.projects.filter((p) => RESUME_PROJECTS.includes(p.title)), 2, 6),
    openSource(false),
    education(false),
    listSection('Achievements', awards),
])

// CV: everything.
export const cv = doc([
    experience(Infinity),
    skills(),
    projects(d.projects, Infinity, Infinity),
    openSource(true),
    education(true),
    listSection('Achievements', awards),
    listSection('Certifications', certs),
])

if (import.meta.url === `file://${process.argv[1]}`) {
    mkdirSync(OUT, { recursive: true })
    writeFileSync(`${OUT}/resume.tex`, resume)
    writeFileSync(`${OUT}/cv.tex`, cv)
    console.log(`wrote ${OUT}/resume.tex and ${OUT}/cv.tex`)
}
