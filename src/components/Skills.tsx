const NAVY = '#1B22A6'

type Skill = { name: string; level: number }
type Category = { name: string; icon: string; accent: string; skills: Skill[] }

const categories: Category[] = [
  {
    name: 'iOS & Apple',
    icon: '',
    accent: '#456AFF',
    skills: [
      { name: 'Swift', level: 4 },
      { name: 'SwiftUI', level: 4 },
      { name: 'Xcode', level: 5 },
      { name: 'UIKit', level: 3 },
      { name: 'Combine / Async-Await', level: 3 },
      { name: 'SceneKit', level: 3 },
      { name: 'RealityKit', level: 3 },
    ],
  },
  {
    name: 'Web Development',
    icon: '',
    accent: '#1B22A6',
    skills: [
      { name: 'HTML', level: 5 },
      { name: 'CSS', level: 5 },
      { name: 'JavaScript', level: 4 },
      { name: 'TypeScript', level: 3 },
      { name: 'React.js', level: 3 },
      { name: 'SQL', level: 3 },
      { name: 'Git', level: 3 },
    ],
  },
  {
    name: 'Design & Creative',
    icon: '',
    accent: '#C2398C',
    skills: [
      { name: 'Figma', level: 5 },
      { name: 'UI/UX Design', level: 4 },
      { name: 'Procreate', level: 4 },
      { name: 'Canva', level: 4 },
      { name: 'Sketch', level: 3 },
      { name: 'Blender', level: 3 },
    ],
  },
  {
    name: 'AI & Hardware',
    icon: '',
    accent: '#6B4FBF',
    skills: [
      { name: 'CoreML', level: 2 },
      { name: '3D Modeling', level: 3 },
      { name: 'Raspberry Pi', level: 3 },
      { name: 'Arduino', level: 3 },
    ],
  },
]

function Stars({ level, accent }: { level: number; accent: string }) {
  return (
    <span className="inline-flex gap-[3px]" aria-label={`${level} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill={accent}
          style={{ opacity: i <= level ? 1 : 0.18 }}
        >
          <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.8 5.8 21.5l1.6-7L2 9.8l7.1-.6z" />
        </svg>
      ))}
    </span>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-6 px-4 md:px-8">
      <div className="liquid-glass-pink rounded-3xl px-8 md:px-16 py-14">
        <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: NAVY, opacity: 0.7 }}>
          — What I bring to the table
        </p>
        <h2 className="font-display text-6xl mb-12" style={{ color: NAVY }}>
          Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {categories.map(({ name, accent, skills }) => (
            <div
              key={name}
              className="rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1"
              style={{
                background: 'rgba(255,255,255,0.28)',
                border: '1px solid rgba(255,255,255,0.5)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
                boxShadow: '0 6px 20px rgba(27,34,166,0.08)',
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ background: accent, boxShadow: `0 0 10px ${accent}88` }}
                />
                <h3 className="text-sm tracking-[0.12em] uppercase font-semibold" style={{ color: NAVY }}>
                  {name}
                </h3>
              </div>

              {/* Skill rows */}
              <div className="flex flex-col">
                {skills.map(({ name: skill, level }) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between py-2 px-2 -mx-2 rounded-lg transition-colors duration-200 hover:bg-white/25"
                  >
                    <span className="text-[13px]" style={{ color: NAVY }}>
                      {skill}
                    </span>
                    <Stars level={level} accent={accent} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="mt-12 flex items-center gap-6">
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, ${NAVY}40, transparent)` }} />
          <p className="text-[10px] tracking-[0.3em] whitespace-nowrap" style={{ color: NAVY, opacity: 0.6 }}>
            AND ALWAYS LEARNING
          </p>
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, transparent, ${NAVY}40, transparent)` }} />
        </div>
      </div>
    </section>
  )
}
