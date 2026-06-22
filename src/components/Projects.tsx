import { useState } from 'react'

type ProjectLink = { label: string; url: string }

type Project = {
  name: string
  year: string
  type: string
  description: string
  details: string
  tech: string[]
  accentColor: string
  icon: string // path in /public/projects/
  link?: ProjectLink // external link (App Store, TestFlight, etc.)
}

const projects: Project[] = [
  {
    name: 'TraceMate',
    year: '2026',
    type: 'Graduation Project',
    description:
      'Assistive handwriting tracing device for students with Down syndrome.',
    details:
      'An assistive handwriting tracing device for students with Down syndrome, paired with a monitoring website for parents and specialists. Built on Raspberry Pi with a tolerance-based accuracy model, voice instructions, and a REST API backend feeding a React.js dashboard.',
    tech: ['Raspberry Pi', 'React.js', 'REST API', 'Python'],
    accentColor: '#FFBFEC',
    icon: '/projects/tracemate.png',
    // no public link yet
  },
  {
    name: 'Jisr',
    year: '2026',
    type: 'iOS App',
    description:
      'Social app connecting students through shared hobbies.',
    details:
      'An iOS social app connecting students through shared hobbies, featuring private rooms, photo capture, and a city-building gamification mechanic that encourages real-world meetups.',
    tech: ['Swift', 'SwiftUI', 'Xcode'],
    accentColor: '#9EB3FF',
    icon: '/projects/jisr.png',
    link: { label: 'Try on TestFlight', url: 'https://testflight.apple.com/join/FXQNwjYa' },
  },
  {
    name: 'Papricka',
    year: '2026',
    type: 'iOS App',
    description:
      'Sourdough starter tracking app with visual jar animations.',
    details:
      'An iOS sourdough starter tracking app with visual jar animations and fermentation stage monitoring — designed with care for every small detail of the baking journey.',
    tech: ['Swift', 'SwiftUI', 'Xcode'],
    accentColor: '#FFFCDE',
    icon: '/projects/papricka.png',
    link: { label: 'View on App Store', url: 'https://apps.apple.com/sa/app/papricka/id6759051566' },
  },
]

const LABEL_NAVY = '#1B22A6'

/* Center label: app icon image, with graceful fallback to initials */
function CenterLabel({ project }: { project: Project }) {
  const [imgOk, setImgOk] = useState(true)
  if (project.icon && imgOk) {
    return (
      <img
        src={project.icon}
        alt={`${project.name} icon`}
        onError={() => setImgOk(false)}
      />
    )
  }
  const initials = project.name.slice(0, 2).toUpperCase()
  return (
    <div>
      <p className="font-mono font-bold text-sm leading-tight" style={{ color: project.accentColor }}>
        {initials}
      </p>
      <p className="text-[9px] text-[#DEEDFF]/60 mt-1 tracking-wider">{project.year}</p>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="projects" className="py-6 px-4 md:px-8">
      <div className="liquid-glass-sky rounded-3xl px-8 md:px-16 py-14">
        <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: LABEL_NAVY, opacity: 0.8 }}>
          — What I've built
        </p>
        <h2 className="font-display text-6xl text-white mb-14">Projects</h2>

        {/* CD row */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-12">
          {projects.map((project, i) => {
            const isActive = active === i
            const dimmed = active !== null && !isActive
            return (
              <div key={project.name} className="flex flex-col items-center gap-5 w-[240px]">
                <button
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(isActive ? null : i)}
                  className="cd-disc-wrap"
                  style={{ opacity: dimmed ? 0.5 : 1 }}
                >
                  <div className={`cd-disc ${isActive ? 'spinning' : ''}`}>
                    <div className="cd-center">
                      <CenterLabel project={project} />
                    </div>
                    <div className="cd-hole" />
                  </div>
                </button>

                {/* Label below CD */}
                <div className="text-center">
                  <p className="font-display text-2xl text-white">{project.name}</p>
                  <p
                    className="text-[10px] tracking-widest mt-1 uppercase font-medium"
                    style={{ color: LABEL_NAVY }}
                  >
                    {project.type} · {project.year}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Details panel — appears when a CD is playing */}
        {active !== null && (
          <div
            key={active}
            className="detail-panel mt-14 mx-auto max-w-2xl rounded-2xl p-8 md:p-10"
            style={{
              background: 'rgba(14,18,110,0.55)',
              border: '1px solid rgba(255,255,255,0.18)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
            }}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p
                  className="text-[10px] tracking-[0.25em] uppercase mb-2"
                  style={{ color: projects[active].accentColor }}
                >
                  {projects[active].type} · {projects[active].year}
                </p>
                <h3 className="font-display text-4xl text-white">{projects[active].name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close details"
                className="text-white/60 hover:text-white transition-colors text-xl leading-none mt-1"
              >
                ✕
              </button>
            </div>

            <p className="text-[#DEEDFF] text-sm leading-relaxed mb-6">
              {projects[active].details}
            </p>

            <div className="flex flex-wrap gap-2">
              {projects[active].tech.map((t) => (
                <span
                  key={t}
                  className="skill-tag text-[10px]"
                  style={{
                    color: projects[active].accentColor,
                    borderColor: `${projects[active].accentColor}77`,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* External link button */}
            {projects[active].link && (
              <a
                href={projects[active].link!.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-full text-xs tracking-widest font-medium transition-all duration-300 hover:scale-105"
                style={{ background: projects[active].accentColor, color: '#0e1260' }}
              >
                {projects[active].link!.label.toUpperCase()}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}

        <p className="mt-12 text-center text-xs text-white/70 tracking-widest">
          {active !== null ? 'CLICK THE CD AGAIN TO STOP' : 'CLICK A CD TO PLAY IT ▸'}
        </p>
      </div>
    </section>
  )
}
