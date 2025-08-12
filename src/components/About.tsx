import { useEffect, useRef } from 'react'
import maherAbout from '../assets/maher_about.png'
import reactIcon from '../assets/reactjs_icon.png'
import nodeIcon from '../assets/nodejs_icon.png'
import pythonIcon from '../assets/python_icon.png'
import groovedBg from '../assets/grooves.png'
import '../styles/about.css'

const About = () => {
    const sectionRef = useRef(null)
    const contentRef = useRef(null)
    const imageRef = useRef(null)
    const statsRef = useRef(null)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in')
                    }
                })
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        )

        const elements = [contentRef.current, imageRef.current, statsRef.current]
        elements.forEach((el) => {
            if (el) observer.observe(el)
        })

        return () => {
            elements.forEach((el) => {
                if (el) observer.unobserve(el)
            })
        }
    }, [])

    return (
        <section className="about-section" ref={sectionRef}>
            <div className="about-radius">
                <div className='about-container'>
                    <div className="about-content" ref={contentRef}>
                    <h3 className="about-subtitle">HELLO</h3>
                    <h1 className="about-title">I'M <span>MAHER</span></h1>
                    <p className="about-description">
                        A passionate data scientist & web developer with a strong focus on front-end development. 
                        My expertise lies in <span className="title-highlight">MERN</span> stack , and I have a keen eye for UI/UX design. 
                        I am currently pursuing a Master's degree in Data Science & AI at University 2 of Constantine - Algeria .
                    </p>
                    
                    <div className="about-stats" ref={statsRef}>
                        <div className="stat-item">
                            <div className="stat-icon">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M16.667 7.5L8.33366 15.8333L3.33366 10.8333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <span className="stat-number">2+</span>
                            <span className="stat-label">Years Experience</span>
                        </div>
                        
                        <div className="stat-item">
                            <div className="stat-icon">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M16.667 7.5L8.33366 15.8333L3.33366 10.8333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <span className="stat-number">10+</span>
                            <span className="stat-label">Completed Project</span>
                        </div>
                        
                        <div className="stat-item">
                            <div className="stat-icon">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M16.667 7.5L8.33366 15.8333L3.33366 10.8333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <span className="stat-number">5+</span>
                            <span className="stat-label">Languages</span>
                        </div>
                    </div>
                </div>
                
                <div className="about-image" ref={imageRef}>
                    {/* Blob background */}
                    <div className="blob-background" style={{backgroundImage: `url(${groovedBg})`}}></div>
                    
                    <img src={maherAbout} alt="Maher" />
                    
                    {/* Floating tech icons */}
                    <div className="floating-icon icon-1">
                        <img src={reactIcon} alt="React" />
                    </div>
                    <div className="floating-icon icon-2">
                        <img src={nodeIcon} alt="Node.js" />
                    </div>
                    <div className="floating-icon icon-3">
                        <img src={pythonIcon} alt="Python" />
                    </div>
                </div>
                </div>
            </div>
        </section>
    )
}

export default About