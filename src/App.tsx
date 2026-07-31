import { useState } from 'react'
import gsap from 'gsap'
import scrollTrigger from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import './App.css'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'

gsap.registerPlugin(scrollTrigger);

const lenis = new Lenis();
lenis.on('scroll', scrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

function App() {
  const [isLoading, setIsLoading] = useState(true)
  
  const handleLoadingComplete = () => {
    setIsLoading(false)
  }
  
  const handleNavigation = (section: string) => {
    console.log(`Navigate to: ${section}`);
    
    const sectionId = section.toLowerCase();
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <>
      {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      
      <ScrollProgress />
      <Navbar onNavigate={handleNavigation} />

      <div id="home">
        <Hero />
      </div>

      <div id="about">
        <About />
      </div>

      <div id="services">
        <Services />
      </div>

      <div id="projects">
        <Projects />
      </div>

      <div id="skills">
        <Skills />
      </div>

      <div id="contact">
        <Contact />
      </div>

      <Footer />


    </>
  )
}

export default App