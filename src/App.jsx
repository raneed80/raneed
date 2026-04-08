import { ReactLenis } from '@studio-freight/react-lenis'
import CustomCursor from './components/ui/CustomCursor'
import BackgroundScene from './components/canvas/BackgroundScene'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Projects from './components/sections/Projects'
import Resume from './components/sections/Resume'
import Footer from './components/sections/Footer'

function App() {
  return (
    <>
      {/* Noise Grain Overlay for premium feel */}
      <div className="noise-overlay"></div>
      
      {/* Three.js Background fully spanning screen */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <BackgroundScene />
      </div>

      <CustomCursor />

      <ReactLenis root options={{ smoothTouch: false, duration: 1.5, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) }}>
        <main className="relative z-10 w-full overflow-hidden">
          <Hero />
          <About />
          <Projects />
          <Resume />
          <Footer />
        </main>
      </ReactLenis>
    </>
  )
}

export default App
