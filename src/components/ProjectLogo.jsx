import { monogram } from '../utils/projectLogo'

// Real logo on a light tile (most logos are drawn for white), or an initials badge when a project has none.
export default function ProjectLogo({ project, size = 44, className = '' }) {
  const box = { width: size, height: size }
  if (project.logo) {
    return (
      <span className={`shrink-0 grid place-items-center rounded-xl overflow-hidden ${project.logoFull ? '' : 'bg-[#f3ede2]'} ${className}`} style={box}>
        <img src={project.logo} alt={`${project.title} logo`} loading="lazy" className={project.logoFull ? 'w-full h-full' : 'w-[82%] h-[82%] object-contain'} />
      </span>
    )
  }
  const m = monogram(project.title)
  return (
    <span
      aria-hidden="true"
      className={`shrink-0 grid place-items-center rounded-xl font-heading font-extrabold ${className}`}
      style={{ ...box, fontSize: size * 0.4, color: m.light, background: `linear-gradient(135deg, ${m.dark}, #0a0807)`, border: `1px solid ${m.light}44` }}
    >
      {m.letters}
    </span>
  )
}
