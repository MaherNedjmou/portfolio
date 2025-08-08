import { useEffect, useState } from 'react'
import gsap from 'gsap'
import logo from '../assets/logo.png'
import '../styles/loading.css'

interface LoadingScreenProps {
  onComplete: () => void
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [loadingText, setLoadingText] = useState('Loading Portfolio...')

  useEffect(() => {
    const timeline = gsap.timeline()
    
    // Loading text sequence
    const textSequence = [
      'Loading Portfolio...',
      'Almost Ready...',
      'Welcome!'
    ]
    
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
        ease: 'power2.inOut',
        onUpdate: function() {
          const progress = this.progress()
          
          // Change text based on progress
          if (progress < 0.3) setLoadingText(textSequence[0])
          else if (progress < 0.6) setLoadingText(textSequence[1])
          else setLoadingText(textSequence[2])
        }
      }, '-=0.3')
      .to('.loading-screen', { 
        opacity: 0, 
        duration: 1, 
        ease: 'power2.inOut',
        onComplete: () => {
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
        <p className="loading-text">{loadingText}</p>
      </div>
    </div>
  )
}

export default LoadingScreen