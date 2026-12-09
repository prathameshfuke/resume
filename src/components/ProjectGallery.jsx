import ProjectLogo from './ProjectLogo'

// Infinite gallery: two rows of project cards looping in opposite directions. Each row holds its list twice and
// slides by half its width, so the loop never shows a seam. Hover or focus pauses it; click opens the dossier.

// Cards lean toward the pointer in 3D; the transform is reset when the pointer leaves.
function tilt(e) {
  const el = e.currentTarget
  const b = el.getBoundingClientRect()
  const x = (e.clientX - b.left) / b.width - 0.5
  const y = (e.clientY - b.top) / b.height - 0.5
  el.style.transform = `perspective(700px) rotateX(${(-y * 12).toFixed(2)}deg) rotateY(${(x * 14).toFixed(2)}deg) translateZ(14px)`
}
const untilt = (e) => { e.currentTarget.style.transform = '' }

function Row({ projects, onOpen, reverse, seconds }) {
  // Short lists (after filtering) are repeated so a row is always wider than the screen.
  const reps = Math.max(2, Math.ceil(8 / projects.length))
  const half = Array.from({ length: reps }, () => projects).flat()
  const track = [...half, ...half]
  return (
    <div className="gallery-row overflow-hidden py-2" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)' }}>
      <div
        className="gallery-track flex w-max gap-4"
        style={{ animationDuration: `${seconds}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
      >
        {track.map((p, i) => (
          <button
            key={`${p.title}-${i}`}
            onClick={() => onOpen(p)}
            onPointerMove={tilt}
            onPointerLeave={untilt}
            aria-hidden={i >= half.length}
            tabIndex={i >= half.length ? -1 : 0}
            className="w-[300px] shrink-0 text-left p-5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-orange-300/50 hover:bg-white/[0.06] transition-[transform,border-color,background-color] duration-200 ease-out will-change-transform cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <ProjectLogo project={p} size={52} />
              <div className="min-w-0">
                <div className="font-mono text-[11px] text-orange-300/80">{p.year}</div>
                <div className="font-heading text-lg font-bold text-white truncate">{p.title}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-neutral-300 line-clamp-2 min-h-[2.5rem]">{p.subtitle}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(p.tags || []).slice(0, 3).map((t) => (
                <span key={t} className="px-2 py-0.5 rounded text-[11px] font-mono bg-white/[0.05] text-neutral-300 border border-white/10">{t}</span>
              ))}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default function ProjectGallery({ projects, onOpen }) {
  if (!projects.length) return null
  // Second row starts from a different card so the two rows never line up.
  const shifted = [...projects.slice(Math.ceil(projects.length / 2)), ...projects.slice(0, Math.ceil(projects.length / 2))]
  return (
    <div className="flex flex-col gap-2" aria-label="Project gallery">
      <Row projects={projects} onOpen={onOpen} seconds={Math.max(40, projects.length * 7)} />
      <Row projects={shifted} onOpen={onOpen} reverse seconds={Math.max(46, projects.length * 8)} />
    </div>
  )
}
