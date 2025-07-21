import { useEffect } from 'react'
import gsap from 'gsap'
import logo from '../assets/logo.png'
import '../styles/loading.css'

interface LoadingScreenProps {
  onComplete: () => void
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  useEffect(() => {
    const timeline = gsap.timeline()
    
    // Animate logo appearance
    timeline
      .set('.loading-logo', { scale: 0, opacity: 0 })
      .set('.loading-progress', { width: '0%' })
      .to('.loading-logo', { 
        scale: 1, 
        opacity: 1, 
        duration: 0.8, 
        ease: 'back.out(1.7)' 
      })
      .to('.loading-progress', { 
        width: '100%', 
        duration: 2, 
        ease: 'power2.inOut' 
      }, '-=0.3')
      .to('.loading-screen', { 
        opacity: 0, 
        duration: 1, 
        ease: 'power2.inOut',
        onComplete: () => {
          // Add a small delay before calling onComplete for smoother transition
          setTimeout(onComplete, 200)
        }
      }, '+=0.3')
      
  }, [onComplete])

  return (
    <div className="loading-screen">
      <div className="loading-container">
        <div className="loading-logo">
          <img src={logo} alt="Logo" />
        </div>
        <div className="loading-bar">
          <div className="loading-progress"></div>
        </div>
        <p className="loading-text">Loading Portfolio...</p>
      </div>
    </div>
  )
}

export default LoadingScreen
