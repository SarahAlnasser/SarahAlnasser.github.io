const details = [
  { label: 'Based in', value: 'Riyadh, Saudi Arabia' },
  { label: 'Education', value: 'IMAMU · Apple Dev Academy' },
  { label: 'Focus', value: 'iOS · Web · AI/ML' },
  { label: 'Languages', value: 'Arabic · English' },
]

// Y2K-style die-cut stickers — scattered across the board.
// bg = sticker fill, color = text. Light fills use navy text; bold fills use white.
const stickers = [
  { label: 'Swift', bg: '#FFBFEC', color: '#1B22A6', rot: '-8deg', top: '4%', left: '6%' },
  { label: 'Figma', bg: '#9EB3FF', color: '#1B22A6', rot: '7deg', top: '2%', left: '54%' },
  { label: 'SwiftUI', bg: '#FFFCDE', color: '#1B22A6', rot: '-3deg', top: '24%', left: '30%' },
  { label: 'Xcode', bg: '#456AFF', color: '#FFFFFF', rot: '9deg', top: '28%', left: '68%' },
  { label: 'UI/UX', bg: '#1B22A6', color: '#FFFFFF', rot: '5deg', top: '48%', left: '8%' },
  { label: 'Procreate', bg: '#FFBFEC', color: '#1B22A6', rot: '-7deg', top: '50%', left: '44%' },
  { label: 'Blender', bg: '#9EB3FF', color: '#1B22A6', rot: '4deg', top: '72%', left: '20%' },
  { label: 'Git', bg: '#FFFCDE', color: '#1B22A6', rot: '-5deg', top: '74%', left: '58%' },
]

const sparkles = [
  { char: '✦', color: '#FFBFEC', size: '22px', top: '16%', left: '44%', delay: '0s' },
  { char: '★', color: '#FFFCDE', size: '16px', top: '42%', left: '74%', delay: '0.8s' },
  { char: '✦', color: '#9EB3FF', size: '18px', top: '64%', left: '6%', delay: '1.2s' },
  { char: '★', color: '#FFBFEC', size: '14px', top: '66%', left: '80%', delay: '0.4s' },
]

export default function About() {
  return (
    <section id="about" className="py-6 px-4 md:px-8">
      <div className="liquid-glass-blue rounded-3xl px-8 md:px-16 py-14">
        <div className="grid md:grid-cols-2 gap-20 items-center">

          {/* Left — designer sticker board */}
          <div className="relative h-96 w-full">
            {sparkles.map(({ char, color, size, top, left, delay }, i) => (
              <span
                key={`sp-${i}`}
                className="sparkle"
                style={{ color, fontSize: size, top, left, animationDelay: delay }}
              >
                {char}
              </span>
            ))}
            {stickers.map(({ label, bg, color, rot, top, left }) => (
              <span
                key={label}
                className="sticker"
                style={{ background: bg, color, top, left, ['--rot' as string]: rot }}
              >
                {label}
              </span>
            ))}
          </div>

          {/* Right — text */}
          <div>
            <p className="text-xs tracking-[0.3em] text-[#FFBFEC] uppercase mb-4">— About me</p>
            <h2 className="font-display text-6xl text-white mb-8">Hi, I'm Sarah.</h2>

            <div className="space-y-4 text-[#DEEDFF] text-sm leading-relaxed">
              <p>
                I'm a developer and designer based in Riyadh who loves building things
                people actually enjoy using. My background is in iOS development — I'm an
                Apple Developer Academy graduate — but I move comfortably between Swift,
                the web, and a Figma canvas.
              </p>
              <p>
                I care most about the details that make an app feel thoughtful: a smooth
                animation, a layout that just makes sense, a feature that genuinely helps
                someone. Right now I'm studying IT at IMAMU and diving deeper into AI and
                machine learning to build smarter products.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6">
              {details.map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[10px] text-[#9EB3FF] tracking-[0.2em] uppercase mb-1">{label}</p>
                  <p className="text-sm text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
