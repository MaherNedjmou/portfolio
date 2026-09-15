import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import '../styles/about.css'
import { FaFileDownload } from "react-icons/fa";
import cvEn from '../../cv/cv-en.pdf'
import cvFr from '../../cv/cv-fr.pdf'
import cvAr from '../../cv/cv-ar.pdf'

const cvByLanguage = {
    en: cvEn,
    fr: cvFr,
    ar: cvAr,
}

const About = () => {
    const { t, i18n } = useTranslation()
    const language = i18n.resolvedLanguage?.split('-')[0] ?? 'en'
    const cvUrl = cvByLanguage[language as keyof typeof cvByLanguage] ?? cvByLanguage.en
    const stats = [
        { value: 4, suffix: '+', label: t('about.stats.experience') },
        { value: 10, suffix: '+', label: t('about.stats.projects') },
        { value: 15, suffix: '+', label: t('about.stats.clients') },
    ]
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

        const tick = (now: number) => {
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
                        <h3 className="about-subtitle">{t('about.hello')}</h3>
                        <h1 className="about-title">{t('about.title')}</h1>
                        <p className="about-description">
                            {t('about.description')}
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
                            "{t('about.quote')}"
                        </p>

                        <a
                            href={cvUrl}
                            className="about-cv-btn"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {t('about.downloadCV')}
                            <FaFileDownload />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About