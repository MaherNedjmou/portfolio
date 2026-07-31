import { useEffect } from 'react'
import gsap from 'gsap'
import logo from '../assets/logo.png'
import loadingSVG from '../assets/loading.svg'

import '../styles/loading.css'

interface LoadingScreenProps {
  onComplete: () => void
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {

  useEffect(() => {
    const timeline = gsap.timeline()

    timeline
      .set('.loading-logo', { scale: 0, opacity: 0 })
      .set('.loading-svg', { opacity: 0 })
      .to('.loading-logo', {
        scale: 1,
        opacity: 1,
        duration: 0.8,
        ease: 'back.out(1.7)'
      })
      .to('.loading-svg', {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
      }, '-=0.2')
      .to('.loading-screen', {
        opacity: 0,
        duration: 1,
        ease: 'power2.inOut',
        onComplete: () => {
          setTimeout(onComplete, 200)
        }
      }, '+=1.5')

  }, [onComplete])

  return (
    <div className="loading-screen">
      <div className="loading-container">
        <div className="loading-logo">
          <img src={logo} alt="Logo" />
        </div>
        <div className="loading-svg">
          <img src={loadingSVG} alt="Loading" />
        </div>
      </div>
    </div>
  )
}

export default LoadingScreen