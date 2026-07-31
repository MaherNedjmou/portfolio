import { useEffect, useRef, useState } from 'react'
import '../styles/about.css'
import { FaFileDownload } from "react-icons/fa";

const stats = [
    { value: 4, suffix: '+', label: 'Years Experience' },
    { value: 10, suffix: '+', label: 'Projects' },
    { value: 15, suffix: '+', label: 'Satisfied Clients' },
]

const About = () => {
    const sectionRef = useRef(null)
    const contentRef = useRef(null)
    const statsRef = useRef(null)
    const [counts, setCounts] = useState(stats.map(() => 0))
    const hasAnimated = useRef(false)

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in')

                        if (entry.target === statsRef.current && !hasAnimated.current) {
                            hasAnimated.current = true
                            animateCounts()
                        }
                    }
                })
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        )

        const elements = [contentRef.current, statsRef.current]
        elements.forEach((el) => {
            if (el) observer.observe(el)
        })

        return () => {
            elements.forEach((el) => {
                if (el) observer.unobserve(el)
            })
        }
    }, [])

    const animateCounts = () => {
        const duration = 1500
        const startTime = performance.now()

        const tick = (now : number) => {
            const progress = Math.min((now - startTime) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)

            setCounts(stats.map((stat) => Math.round(stat.value * eased)))

            if (progress < 1) {
                requestAnimationFrame(tick)
            }
        }

        requestAnimationFrame(tick)
    }

    return (
        <section className="about-section" ref={sectionRef}>
            <div className="about-radius">
                <div className='about-container'>
                    <div className="about-content" ref={contentRef}>
                        <h3 className="about-subtitle">HELLO</h3>
                        <h1 className="about-title">I'M MAHER</h1>
                        <p className="about-description">
                            A full-stack web developer with a strong frontend orientation.
                            I’m also a Data Scientist & AI engineer.
                            I love building clean and interactive web apps, and when I’m not doing that, I’m probably training AI models.
                            So yeah … that’s me.
                        </p>

                        <div className="about-stats" ref={statsRef}>
                            {stats.map((stat, i) => (
                                <div className="stat-item" key={stat.label}>
                                    <span className="stat-number">{counts[i]}{stat.suffix}</span>
                                    <span className="stat-label">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                        <p className="about-quote">
                            "I build things that work, and work well."
                        </p>

                        <a
                            href="/cv.pdf"
                            download
                            className="about-cv-btn"
                        >
                            Download CV
                            <FaFileDownload />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About