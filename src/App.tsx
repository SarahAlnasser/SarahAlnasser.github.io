import bgImage from './assets/bg.jpg'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

function App() {
  return (
    <div className="relative">
      {/* Fixed background image — stays in place as user scrolls */}
      <img
        src={bgImage}
        aria-hidden="true"
        className="fixed inset-0 -z-10 w-screen h-screen object-cover"
      />

      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </div>
  )
}

export default App
