import { useEffect, useRef, useState } from 'react'
import '../styles/services.css'

const services = [
    {
        title: 'Web Development',
        description: 'I design and build responsive websites tailored to your needs, ensuring functionality, user-friendly navigation, and engaging interfaces that support your brand’s identity.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="4" width="20" height="13" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M8 21h8M12 17v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
        )
    },
    {
        title: 'Full-Stack Applications',
        description: 'From frontend design to backend logic, I develop complete applications, seamlessly integrating databases, APIs, and user interfaces for a smooth digital experience.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        )
    },
    {
        title: 'Backend Development',
        description: 'I create secure, scalable backend systems, managing databases, authentication, and APIs to ensure efficient data handling and reliable application performance.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="4" width="18" height="6" rx="1.5" stroke="currentColor" strokeWidth="2"/>
                <rect x="3" y="14" width="18" height="6" rx="1.5" stroke="currentColor" strokeWidth="2"/>
                <circle cx="7" cy="7" r="1" fill="currentColor"/>
                <circle cx="7" cy="17" r="1" fill="currentColor"/>
            </svg>
        )
    },
    {
        title: 'E-commerce Solutions',
        description: 'I build tailored e-commerce platforms with secure payment systems, product management, and optimized performance to support business growth and customer satisfaction.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <circle cx="9" cy="20" r="1.5" fill="currentColor"/>
                <circle cx="18" cy="20" r="1.5" fill="currentColor"/>
                <path d="M2 3h2l2.4 12.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        )
    },
    {
        title: 'Data Analysis',
        description: 'I collect, clean, and analyze data to uncover valuable insights, create visual reports, and support decision-making through evidence-based recommendations.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M4 20V10M12 20V4M20 20v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        )
    },
    {
        title: 'Maintenance & Optimization',
        description: 'I ensure continuous performance by monitoring, updating, and optimizing applications, preventing issues, and improving speed, security, and reliability over time.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
        )
    },
    {
        title: 'Automation & Scripting',
        description: 'I develop automation tools and scripts to streamline workflows, reduce repetitive tasks, and enhance productivity with efficient, custom-built solutions.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="8" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="2"/>
                <path d="M12 8V4M9 4h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                <circle cx="9" cy="14" r="1.2" fill="currentColor"/>
                <circle cx="15" cy="14" r="1.2" fill="currentColor"/>
            </svg>
        )
    },
    {
        title: 'Teaching',
        description: 'I provide personalized coaching and training programs, simplifying complex concepts and helping learners gain practical skills in programming, data, and technology.',
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="2"/>
                <path d="M2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 8a3 3 0 1 1 0 6M22 20c0-2.8-2-5.1-4.6-5.8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
        )
    },
]

const Services = () => {
    const headerRef = useRef(null)
    const gridRef = useRef(null)
    const [headerVisible, setHeaderVisible] = useState(false)
    const [gridVisible, setGridVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        if (entry.target === headerRef.current) setHeaderVisible(true)
                        if (entry.target === gridRef.current) setGridVisible(true)
                    }
                })
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        )

        if (headerRef.current) observer.observe(headerRef.current)
        if (gridRef.current) observer.observe(gridRef.current)

        return () => observer.disconnect()
    }, [])

    return (
        <section className="services-section">
            <div className="services-container">
                <div
                    ref={headerRef}
                    className={`services-header ${headerVisible ? 'services-header-animate' : ''}`}
                >
                    <h1 className="services-title">
                        My Services
                    </h1>
                    <p className="services-subtitle">WHAT I DO</p>
                </div>

                <div
                    ref={gridRef}
                    className={`services-grid ${gridVisible ? 'services-grid-animate' : ''}`}
                >
                    {services.map((service, i) => (
                        <div
                            className="service-card"
                            key={service.title}
                            style={{ transitionDelay: `${i * 0.08}s` }}
                        >
                            <div className="service-icon">
                                {service.icon}
                            </div>
                            <h4 className="service-title">{service.title}</h4>
                            <p className="service-description">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Services