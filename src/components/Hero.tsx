export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden px-8 md:px-16">
      {/* Floating bokeh blobs */}
      <div
        className="animate-float absolute top-20 right-16 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'rgba(255,191,236,0.35)' }}
      />
      <div
        className="animate-float-2 absolute bottom-40 right-1/3 w-56 h-56 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'rgba(158,179,255,0.28)' }}
      />
      <div
        className="animate-float-3 absolute top-1/2 left-1/2 w-48 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'rgba(69,106,255,0.22)' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center">
        <p
          className="animate-fade-up delay-100 text-xs tracking-[0.35em] text-white uppercase mb-4"
          style={{ textShadow: '0 1px 10px rgba(14,18,110,0.6)' }}
        >
          Full Stack Developer · UI/UX Designer
        </p>

        <h1 className="animate-fade-up delay-200 font-display text-[88px] md:text-[128px] text-white leading-none mb-6">
          Sarah<br />Alnasser
        </h1>

        <p className="animate-fade-up delay-300 text-[#DEEDFF] text-lg md:text-xl max-w-md mb-12 leading-relaxed">
          Designing with purpose,<br />building with precision.
        </p>

        <div className="animate-fade-up delay-400 flex gap-4 flex-wrap justify-center">
          <a
            href="#projects"
            className="inline-block px-8 py-3 rounded-full text-sm tracking-widest transition-all duration-300 hover:scale-105"
            style={{ background: '#456AFF', color: '#FFFCDE' }}
          >
            SEE MY WORK ↓
          </a>
          <a
            href="#contact"
            className="inline-block px-8 py-3 rounded-full border text-sm tracking-widest transition-all duration-300 hover:bg-white/10"
            style={{ borderColor: '#9EB3FF', color: '#9EB3FF' }}
          >
            GET IN TOUCH
          </a>
        </div>
      </div>
    </section>
  )
}
