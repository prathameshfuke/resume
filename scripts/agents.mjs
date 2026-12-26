// Builds the machine-readable views of the portfolio for AI agents and crawlers,
// from src/data/resumeData.js (the same file the site renders), so they never drift:
//   public/llms.txt      plain markdown profile (llmstxt.org convention)
//   public/profile.json  the full structured data
// Runs automatically before `npm run build` (prebuild).
import { writeFileSync } from 'node:fs'
import { resumeData as d } from '../src/data/resumeData.js'

const site = d.personal.links.portfolio
const list = (xs) => xs.map((x) => `- ${x}`).join('\n')

const md = `# ${d.name}

> ${d.role}. ${d.personal.oneLiner}

${d.personal.bio}

- Location: Pune, India
- Email: ${d.contact.email}
- GitHub: ${d.personal.links.github}
- LinkedIn: ${d.personal.links.linkedin}
- CV (PDF): ${site}${d.cvLink}
- Structured data (JSON): ${site}/profile.json
- Availability: ${d.contact.availability}

## Recruiter brief

Target roles: AI/ML engineer, LLM and agentic systems engineer, full stack engineer. Graduating ${d.education.degree.year.split(' - ')[1]}; open to internships and full-time roles.

Strongest evidence, each verifiable from the links below:
- Production RAG: cut government tender review from 4+ hours to under 3 minutes per document (95%+) on CPU-only infrastructure, 85 to 90% extraction accuracy across 50+ PDF types (AIGenity).
- Open source: merged contributions to ${d.openSource.filter((o) => o.prs.some((p) => p.status === 'merged')).length} maintained scientific Python libraries (${d.openSource.filter((o) => o.prs.some((p) => p.status === 'merged')).map((o) => o.title).join(', ')}). Every PR is linked under "Open source".
- Shipping now: full stack intern at VenXR on AdsGPT, with an analytics service backed by about 195 automated tests.
- Hardware and research: Government of India patent application ${d.projects.find((p) => p.patent)?.patent}; L-EXEC loss with Sharpe 1.87 vs a 1.24 baseline.
- Academics: CGPA ${d.education.degree.cgpa}/10, academic rank 1 for two consecutive years. Amazon ML Summer School 2026 (selected from 1,34,000+ applicants).

Fastest way to verify: the GitHub profile and PR links, the CV PDF, and the live project demos listed under "Projects".

## Experience

${d.experience.map((e) => `### ${e.role}, ${e.company} (${e.duration}, ${e.location})
${e.description}
${list(e.achievements)}
Stack: ${e.skills.join(', ')}`).join('\n\n')}

## Open source

Merged contributions to ${d.openSource.filter((o) => o.prs.some((p) => p.status === 'merged')).length} maintained upstream libraries, plus more in review.

${d.openSource.map((o) => `### ${o.title}: ${o.subtitle} (${o.link})
${o.description}
${list(o.prs.map((p) => `[${p.status}] ${p.title}: ${p.url}`))}`).join('\n\n')}

### In review
${list((d.openSourceInReview ?? []).map((p) => `${p.repo}: ${p.title}: ${p.url}`))}

## Projects

${d.projects.map((p) => `### ${p.title}: ${p.subtitle} (${p.year})
${p.description}
${list(p.details)}
Tech: ${p.tech.join(', ')}${p.github ? `\nSource: ${p.github}` : ''}${p.demo ? `\nLive: ${p.demo}` : ''}${p.video ? `\nVideo: ${site}${p.video}` : ''}`).join('\n\n')}

## Skills

${Object.entries(d.skills).map(([k, v]) => `- ${k.replace(/_/g, ' ')}: ${v.join(', ')}`).join('\n')}

## Education

- ${d.education.degree.name}, ${d.education.degree.university} (${d.education.degree.year}). CGPA ${d.education.degree.cgpa}/10. ${d.education.degree.highlight}
${list(d.education.secondary.map((s) => `${s.name}, ${s.institution} (${s.year}), ${s.score}`))}

## Honors and certifications

${list(d.achievements.map((a) => `${a.title} (${a.year}). ${a.description}${a.verifyLink ? ` Verify: ${a.verifyLink}` : ''}`))}

## Interests

${list(d.interests)}
`

// `sections` holds 3D layout data for the landing page; agents don't need it.
// Phone and street address stay off the machine-readable copies (scraper bait).
const { sections, ...data } = d
const strip = ({ phone, location, ...rest }) => ({ ...rest, location: 'Pune, India' })
data.personal = strip(d.personal)
data.contact = strip(d.contact)
writeFileSync('public/llms.txt', md)
writeFileSync('public/profile.json', JSON.stringify(data, null, 2))
console.log(`agents: wrote public/llms.txt (${md.length} chars) and public/profile.json`)
