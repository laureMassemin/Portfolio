import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './styles/global.css'

export default function App() {
  return (
    <div className="wrap">
      <Nav />
      <Hero />
      <Marquee />
      <Projects />
      <Timeline />
      <Skills />
      <Contact />
      <Footer />
    </div>
  )
}
