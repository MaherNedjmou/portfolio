import { useState } from 'react'
import './App.css'
import MouseSpotlight from './components/MouseSpotlight'
import LoadingScreen from './components/LoadingScreen'
import Hero from './components/Hero'
import About from './components/About' 
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  return (
    <>
      {/* {isLoading && <LoadingScreen onComplete={handleLoadingComplete} />}
      {!isLoading && <Hero />}
      {!isLoading && <About />} */}
      {/* <MouseSpotlight /> */}
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </>
  )
}

export default App
