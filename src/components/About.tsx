import maherAbout from '../assets/maher_about.png'
import reactIcon from '../assets/reactjs_icon.png'
import nodeIcon from '../assets/nodejs_icon.png'
import pythonIcon from '../assets/python_icon.png'
import groovedBg from '../assets/grooves_bg.png'
import '../styles/about.css'

const About = () => {
    return (
        <section className="about-section">
            <div className="about-container">
                <div className="about-content">
                    <h3 className="about-subtitle">HELLO</h3>
                    <h1 className="about-title">I'M MAHER</h1>
                    <p className="about-description">
                        Passionate Web Developer & AI/ML Engineer dedicated to crafting 
                        exceptional digital experiences. With a keen eye for 
                        detail and a user-centric approach, I transform ideas into 
                        intuitive and visually stunning solutions.
                    </p>
                    
                    <div className="about-stats">
                        <div className="stat-item">
                            <div className="stat-icon">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M16.667 7.5L8.33366 15.8333L3.33366 10.8333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <span className="stat-number">3+</span>
                            <span className="stat-label">Years Experience</span>
                        </div>
                        
                        <div className="stat-item">
                            <div className="stat-icon">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M16.667 7.5L8.33366 15.8333L3.33366 10.8333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <span className="stat-number">25+</span>
                            <span className="stat-label">Completed Project</span>
                        </div>
                        
                        <div className="stat-item">
                            <div className="stat-icon">
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M16.667 7.5L8.33366 15.8333L3.33366 10.8333" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                            <span className="stat-number">15+</span>
                            <span className="stat-label">Happy Client</span>
                        </div>
                    </div>
                </div>
                
                <div className="about-image">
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
        </section>
    )
}

export default About
