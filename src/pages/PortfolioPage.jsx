import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import {
  ArrowLeft, ArrowUpRight, ChevronRight, Github, Linkedin, Mail, FileText,
  GitMerge, GitPullRequest, MapPin, GraduationCap, BadgeCheck
} from 'lucide-react'
import { resumeData as d } from '../data/resumeData'
import './portfolio.css'

// Planet colours come from the landing page's orbiting section markers.
const planet = Object.fromEntries(d.sections.map((s) => [s.id, s.color]))
const SECTIONS = [
  ['about', 'About', '#a9c6ff', 'Who I am and what I build.'],
  ['experience', 'Experience', planet.experience, 'Where I have shipped, newest first.'],
  ['open-source', 'Open Source', planet.open_source, 'Fixes merged into scientific Python libraries.'],
  ['projects', 'Projects', planet.projects, 'Things I built end to end.'],
  ['skills', 'Skills', planet.skills, 'The tools I reach for.'],
  ['education', 'Education', planet.education, 'Academic record.'],
  ['honors', 'Honors', planet.achievements, 'Awards and verified credentials.'],
  ['contact', 'Contact', planet.contact, 'Open a channel.']
]

const SKILL_LABELS = {
  languages: 'Languages',
  agentic_tools: 'Agentic coding tools',
  agent_orchestration: 'Agent orchestration',
  ai_ml: 'Machine learning',
  llms_agents: 'LLMs and agents',
  backend_db: 'Backend and data',
  frontend: 'Frontend',
  cloud_devops: 'Cloud and DevOps',
  embedded: 'Embedded'
}

const FILTERS = ['All', 'AI/ML', 'Open Source', 'Research', 'IoT']

const upstream = d.openSource.filter((o) => o.prs.some((p) => p.status === 'merged'))
const honors = d.achievements.filter((a) => a.kind !== 'certification')
const certs = d.achievements.filter((a) => a.kind === 'certification')

const fade = {
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
}

function Section({ i, aside, children }) {
  const [id, title, color, desc] = SECTIONS[i]
  return (
    <motion.section id={id} className="pf-sec" style={{ '--p': color }} {...fade}>
      <header className="pf-sh">
        <h2><span className="pf-planet" aria-hidden />{title}</h2>
        <p className="pf-desc">{desc}</p>
        {aside && <div className="aside">{aside}</div>}
      </header>
      {children}
    </motion.section>
  )
}

// Brand logos from Simple Icons (cdn.simpleicons.org). Matched on the chip text's first word(s).
const LOGOS = {
  python: 'python', javascript: 'javascript', pytorch: 'pytorch', tensorflow: 'tensorflow',
  'scikit-learn': 'scikitlearn', huggingface: 'huggingface', mlflow: 'mlflow', optuna: 'optuna',
  langchain: 'langchain', langgraph: 'langgraph', crewai: 'crewai', mistral: 'mistralai', llama: 'meta',
  mcp: 'modelcontextprotocol', fastmcp: 'modelcontextprotocol', fastapi: 'fastapi', flask: 'flask',
  postgresql: 'postgresql', supabase: 'supabase', firebase: 'firebase', redis: 'redis', sqlite: 'sqlite',
  mongodb: 'mongodb', react: 'react', typescript: 'typescript', html: 'html5', css: 'css',
  'tailwind css': 'tailwindcss', 'framer motion': 'framer', gcp: 'googlecloud', 'vertex ai': 'googlecloud',
  docker: 'docker', git: 'git', github: 'github', 'github actions': 'githubactions', linux: 'linux',
  vercel: 'vercel', netlify: 'netlify', 'raspberry pi': 'raspberrypi', esp32: 'espressif', mqtt: 'mqtt',
  django: 'django', pandas: 'pandas', numpy: 'numpy', scipy: 'scipy', streamlit: 'streamlit', rust: 'rust',
  tauri: 'tauri', 'next.js': 'nextdotjs', 'claude code': 'claude', claude: 'claude', cursor: 'cursor', gemini: 'googlegemini', yolov5: 'ultralytics',
  'cytoscape.js': 'cytoscapedotjs', c: 'c', vite: 'vite', 'react native': 'react'
}
// Brands whose own colour is too dark for this background get the page's light ink instead.
const DARK = new Set(['cursor', 'optuna', 'modelcontextprotocol', 'sqlite', 'css', 'github', 'vercel', 'raspberrypi', 'mqtt', 'django', 'pandas', 'numpy', 'rust', 'nextdotjs', 'ultralytics'])

function logoFor(t) {
  const k = t.toLowerCase()
  return LOGOS[k] ?? LOGOS[k.split(/[ (/]/)[0]] ?? LOGOS[k.split(' (')[0]]
}

function Chips({ items }) {
  return (
    <div className="pf-chips">
      {items.map((t) => {
        const slug = logoFor(t)
        return (
          <span key={t} className="pf-chip">
            {slug && <img src={`https://cdn.simpleicons.org/${slug}${DARK.has(slug) ? '/d6deea' : ''}`} alt="" width="11" height="11" loading="lazy" />}
            {t}
          </span>
        )
      })}
    </div>
  )
}

function Toggle({ open, onClick, children }) {
  return (
    <button className="pf-toggle" aria-expanded={open} onClick={onClick}>
      <ChevronRight size={11} /> {children}
    </button>
  )
}

function Ext({ href, label, children }) {
  if (!href) return null
  return <a className="pf-ico" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>{children}</a>
}

function ExperienceStop({ e }) {
  const [open, setOpen] = useState(!!e.active)
  return (
    <article className={`pf-stop${e.active ? ' now' : ''}`}>
      <motion.span
        className="pf-node"
        aria-hidden
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -30% 0px' }}
        transition={{ type: 'spring', stiffness: 320, damping: 16 }}
      />
      <div className="pf-side"><span>{e.duration}</span><span>{e.location}</span></div>
      <div className="pf-main">
        <h3>{e.role}, <span className="co">{e.company}</span></h3>
        <p className="pf-sub">{e.description}</p>
        {e.achievements.length > 0 && (
          <>
            <Toggle open={open} onClick={() => setOpen(!open)}>{open ? 'collapse log' : 'mission log'}</Toggle>
            {open && <ul className="pf-list">{e.achievements.map((a) => <li key={a}>{a}</li>)}</ul>}
          </>
        )}
        <Chips items={e.skills} />
      </div>
    </article>
  )
}

// The rail draws itself down as the section scrolls past.
function Trajectory({ children }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <div ref={ref} className="pf-trajectory">
      <div className="pf-rail" aria-hidden />
      <motion.div className="pf-rail fill" style={{ scaleY }} aria-hidden />
      {children}
    </div>
  )
}

function OpenSourceRow({ o }) {
  const [open, setOpen] = useState(false)
  const m = o.prs.filter((p) => p.status === 'merged').length
  return (
    <article className="pf-lib">
      <div>
        <h3>{o.title}</h3>
        <p className="pf-tagline">{o.subtitle}</p>
      </div>
      <div className="pf-main">
        <p className="pf-sub">{o.description}</p>
        {o.prs.length > 0 && (
          <Toggle open={open} onClick={() => setOpen(!open)}>{o.prs.length} pull request{o.prs.length > 1 ? 's' : ''}</Toggle>
        )}
      </div>
      <div className="pf-lib-end">
        {o.prs.length > 0 && <span className="pf-badge"><GitMerge size={12} /> {m}/{o.prs.length} merged</span>}
        <Ext href={o.link} label={`${o.title} on GitHub`}><ArrowUpRight size={16} /></Ext>
      </div>
      {open && (
        <div className="pf-prs">
          {o.prs.map((p) => (
            <a key={p.url} className="pf-pr" href={p.url} target="_blank" rel="noopener noreferrer">
              {p.status === 'merged' ? <GitMerge size={13} className="merged" /> : <GitPullRequest size={13} className="open" />}
              <span>{p.title}</span>
              <span className="num">#{p.number}</span>
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

function ProjectRow({ p }) {
  const [open, setOpen] = useState(false)
  return (
    <article className={`pf-row${p.video ? ' film' : ''}`}>
      <div className="pf-tile">{p.logo ? <img src={p.logo} alt="" loading="lazy" /> : p.title[0]}</div>
      <div className="pf-main">
        <h3>{p.title}</h3>
        <p className="pf-tagline">{p.subtitle}</p>
        <p className="pf-sub">{p.description}</p>
        {p.video && <Chips items={p.tech} />}
        {p.details?.length > 0 && (
          <Toggle open={open} onClick={() => setOpen(!open)}>{open ? 'hide notes' : 'engineering notes'}</Toggle>
        )}
      </div>
      <div className="pf-end">
        <div className="pf-end-top">
          <span>{p.year}</span>
          <Ext href={p.github} label={`${p.title} source`}><Github size={14} /> Source</Ext>
          <Ext href={p.demo} label={`${p.title} live`}><ArrowUpRight size={14} /> Live</Ext>
        </div>
        {p.video
          ? <video className="pf-video" src={p.video} poster={p.video.replace('.mp4', '.jpg')} controls preload="none" playsInline aria-label={`${p.title} film`} />
          : <Chips items={p.tech} />}
      </div>
      {open && <ul className="pf-list">{p.details.map((x) => <li key={x}>{x}</li>)}</ul>}
    </article>
  )
}

export default function PortfolioPage() {
  const { hash } = useLocation()
  const [active, setActive] = useState('about')
  const [filter, setFilter] = useState('All')

  // Deep links like /portfolio#projects (old routes redirect here).
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [hash])

  // Scroll-spy for the top bar.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    SECTIONS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  const projects = filter === 'All' ? d.projects : d.projects.filter((p) => p.tags.includes(filter))
  const deg = d.education.degree
  const L = d.personal.links

  const channels = [
    ['email', d.contact.email, `mailto:${d.contact.email}`],
    ['linkedin', 'prathamesh-fuke', L.linkedin],
    ['github', 'prathameshfuke', L.github],
    ['codeforces', 'shuracodes', L.codeforces],
    ['google cloud', '47 skill badges', L.gcp],
    ['cv', 'download pdf', d.cvLink]
  ]

  return (
    <div className="pf">
      <div className="pf-sky" aria-hidden />
      <main className="pf-col">
        <nav className="pf-bar" aria-label="Sections">
          <Link to="/" className="pf-back"><ArrowLeft size={12} /> orbit</Link>
          <div className="pf-nav">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? 'on' : ''}>{label.toLowerCase()}</a>
            ))}
          </div>
        </nav>

        <header className="pf-hero">
          <figure className="pf-banner">
            <figcaption>Carina Nebula by JWST NIRCam, 7,600 ly</figcaption>
          </figure>
          <div className="pf-head">
            <img className="pf-avatar" src="https://avatars.githubusercontent.com/u/134787772?v=4" alt="Prathamesh Fuke" width="92" height="92" />
            <div className="pf-id">
              <h1 className="pf-name">{d.name}</h1>
              <p className="pf-role">{d.role}</p>
              <div className="pf-meta">
                <span><MapPin size={11} /> Pune, 18.52° N 73.85° E</span>
                <span><GraduationCap size={12} /> MMCOE, class of 2027</span>
                <span><i className="pf-dot" /> signal open</span>
              </div>
            </div>
            <div className="pf-links">
              <a className="pf-btn hi" href={d.cvLink} target="_blank" rel="noopener noreferrer"><FileText size={13} /> View CV</a>
              <a className="pf-btn" href={`mailto:${d.personal.email}`}><Mail size={13} /> Email</a>
              <a className="pf-btn" href={L.github} target="_blank" rel="noopener noreferrer"><Github size={13} /> GitHub</a>
              <a className="pf-btn" href={L.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={13} /> LinkedIn</a>
            </div>
          </div>
        </header>

        <Section i={0}>
          <div className="pf-about">
            <div className="pf-body">
              <p>{d.personal.oneLiner}</p>
              <p>{d.personal.bio}</p>
            </div>
            <div className="pf-stats">
              <div><b>95%</b><small>review time cut, prod RAG</small></div>
              <div><b>{upstream.length}</b><small>upstream libraries</small></div>
              <div><b>{deg.cgpa}</b><small>CGPA, rank 1</small></div>
              <div><b>01</b><small>patent filed</small></div>
            </div>
          </div>
        </Section>

        <Section i={1} aside={`${d.experience.length} missions`}>
          <Trajectory>{d.experience.map((e) => <ExperienceStop key={e.company + e.role} e={e} />)}</Trajectory>
        </Section>

        <Section
          i={2}
          aside={<a className="pf-ico" href={L.github} target="_blank" rel="noopener noreferrer"><GitMerge size={12} />&nbsp;{upstream.length} libraries</a>}
        >
          <div className="pf-rows">{d.openSource.map((o) => <OpenSourceRow key={o.title} o={o} />)}</div>
          {d.openSourceInReview?.length > 0 && (
            <div className="pf-review">
              <div className="pf-review-top"><h3>In review</h3><span>{d.openSourceInReview.length} open</span></div>
              <div className="pf-prs">
                {d.openSourceInReview.map((p) => (
                  <a key={p.url} className="pf-pr" href={p.url} target="_blank" rel="noopener noreferrer">
                    <GitPullRequest size={13} className="open" />
                    <span>{p.title}</span>
                    <span className="num">{p.repo.split('/')[1]}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </Section>

        <Section
          i={3}
          aside={
            <div className="pf-seg" role="group" aria-label="Filter projects">
              {FILTERS.map((f) => (
                <button key={f} className={filter === f ? 'on' : ''} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>
          }
        >
          <div className="pf-rows">{projects.map((p) => <ProjectRow key={p.title} p={p} />)}</div>
        </Section>

        <Section i={4}>
          <div className="pf-rows">
            {Object.entries(d.skills).map(([k, v]) => (
              <div key={k} className="pf-kv"><h3>{SKILL_LABELS[k] ?? k}</h3><Chips items={v} /></div>
            ))}
          </div>
        </Section>

        <Section i={5}>
          <div className="pf-rows">
            <article className="pf-edu">
              <div className="pf-gpa">
                <b>{deg.cgpa}</b>
                <small>CGPA / 10</small>
                <span className="pf-badge">rank 1, two years</span>
              </div>
              <div className="pf-main">
                <h3>{deg.name}</h3>
                <p className="pf-tagline">{deg.year}</p>
                <p className="pf-sub">{deg.university}, {deg.affiliation}</p>
                <p className="pf-sub">{deg.highlight}</p>
              </div>
              <div className="pf-sgpa" role="group" aria-label="SGPA by semester">
                {deg.semesters.map((s) => (
                  <div key={s.sem} title={`Sem ${s.sem}: ${s.sgpa}`}>
                    <small>{s.sgpa}</small>
                    <i style={{ height: `${((s.sgpa - 8) / 2) * 72 + 8}px` }} />
                    <small>{s.sem}</small>
                  </div>
                ))}
              </div>
            </article>
            {d.education.secondary.map((s) => (
              <article key={s.name} className="pf-rec">
                <span>{s.year}</span>
                <h3>{s.name}</h3>
                <p className="pf-sub">{s.institution}, {s.score}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section i={6} aside={`${certs.length} certifications`}>
          <div className="pf-rows">
            {honors.map((a) => (
              <article key={a.title} className="pf-rec">
                <span>{a.year}</span>
                <h3>{a.title}</h3>
                <p className="pf-sub">{a.description}</p>
              </article>
            ))}
            <div className="pf-certs">
              {certs.map((c) => {
                const inner = <><BadgeCheck size={14} /><span>{c.title}</span><span className="num">{c.year}</span></>
                return c.verifyLink
                  ? <a key={c.title} className="pf-pr" href={c.verifyLink} target="_blank" rel="noopener noreferrer">{inner}</a>
                  : <div key={c.title} className="pf-pr">{inner}</div>
              })}
            </div>
            <div className="pf-kv"><h3>Interests</h3><Chips items={d.interests} /></div>
          </div>
        </Section>

        <Section i={7} aside={d.contact.availability}>
          <div className="pf-channels">
            {channels.map(([k, v, href]) => (
              <a key={k} className="pf-tx" href={href} target={href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer">
                <span className="k">{k}</span>
                <span className="v">{v}</span>
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
          <footer className="pf-footer">
            Imagery from the NASA Image and Video Library: <a href="https://images.nasa.gov/details/carina_nebula" target="_blank" rel="noopener noreferrer">Cosmic Cliffs</a> (NASA, ESA, CSA, STScI) and <a href="https://images.nasa.gov/details/PIA26702" target="_blank" rel="noopener noreferrer">Webb dark matter map</a> (2026).
            <br />
            <Link to="/">Back to the black hole</Link>
          </footer>
        </Section>
      </main>
    </div>
  )
}
