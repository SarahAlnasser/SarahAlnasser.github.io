const EMAIL = 'sarahalnasser04@gmail.com'
const LINKEDIN_URL = 'https://www.linkedin.com/in/sarah-alnasser-b6518235a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app'
const GITHUB_URL = 'https://github.com/SarahAlnasser'

const socials = [
  {
    label: 'Email',
    value: EMAIL,
    href: `mailto:${EMAIL}`,
    // simple envelope
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    value: '/in/sarahalnasser',
    href: LINKEDIN_URL,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8.34 17.34V10.5H6.06v6.84zM7.2 9.56a1.32 1.32 0 1 0 0-2.64 1.32 1.32 0 0 0 0 2.64M18 17.34v-3.75c0-2-.43-3.54-2.77-3.54a2.43 2.43 0 0 0-2.19 1.2h-.03V10.5h-2.18v6.84h2.27v-3.39c0-.9.17-1.76 1.28-1.76s1.1 1.02 1.1 1.82v3.33z" />
      </svg>
    ),
  },
  {
    label: 'GitHub',
    value: '/sarahalnasser',
    href: GITHUB_URL,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.9.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.26-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.39.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.16.57.67.48A10 10 0 0 0 12 2" />
      </svg>
    ),
  },
]

export default function Contact() {
  return (
    <section id="contact" className="py-40 px-8 md:px-16 relative overflow-hidden">
      {/* Blobs */}
      <div
        className="animate-float absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'rgba(255,191,236,0.2)' }}
      />
      <div
        className="animate-float-2 absolute bottom-0 left-0 w-72 h-72 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'rgba(158,179,255,0.18)' }}
      />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <p className="text-xs tracking-[0.3em] text-[#FFBFEC] uppercase mb-4">— Get in touch</p>

        <h2 className="font-display text-6xl md:text-7xl text-white mb-6 leading-tight">
          Let's build<br />something beautiful.
        </h2>

        <p className="text-[#DEEDFF] text-sm leading-relaxed mb-14 max-w-sm mx-auto">
          Whether it's a product idea, a collaboration, or just a hello —
          my inbox is always open.
        </p>

        {/* Social cards */}
        <div className="grid sm:grid-cols-3 gap-4 max-w-xl mx-auto">
          {socials.map(({ label, value, href, icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
              className="glass rounded-2xl p-6 flex flex-col items-center gap-3 transition-all duration-300 hover:-translate-y-1 hover:bg-white/10 group"
            >
              <span className="text-[#9EB3FF] group-hover:text-[#FFBFEC] transition-colors duration-300">
                {icon}
              </span>
              <span className="text-sm text-white font-medium tracking-wide">{label}</span>
              <span className="text-[10px] text-[#DEEDFF]/60 tracking-wider break-all">{value}</span>
            </a>
          ))}
        </div>

        <p className="mt-28 text-[11px] text-white/70 tracking-[0.25em]">
          © 2026 SARAH ALNASSER · BUILT WITH REACT &amp; TAILWIND
        </p>
      </div>
    </section>
  )
}
