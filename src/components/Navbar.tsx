import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 px-4 md:px-6 ${
        scrolled ? 'pt-3' : 'pt-5'
      }`}
    >
      <div className="nav-glass max-w-6xl mx-auto rounded-2xl grid grid-cols-[auto_1fr_auto] items-center gap-4 px-6 py-3">
        {/* Logo */}
        <span className="font-display text-2xl text-white select-none justify-self-start">SN</span>

        {/* Center links */}
        <div className="hidden md:flex gap-8 text-xs tracking-widest justify-self-center">
          {['About', 'Projects', 'Skills', 'Contact'].map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-white/85 hover:text-white transition-colors duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Get in touch button */}
        <a
          href="#contact"
          className="justify-self-end px-5 py-2.5 rounded-xl text-xs tracking-widest text-white transition-all duration-300 hover:scale-105"
          style={{ background: '#1B22A6' }}
        >
          Get in touch
        </a>
      </div>
    </nav>
  )
}
