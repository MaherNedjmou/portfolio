import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import '../styles/services.css'
import { FaLaptopCode } from "react-icons/fa6";
import { MdAnalytics } from "react-icons/md";
import { RiRobot2Fill } from "react-icons/ri";
import { PiChalkboardTeacherFill } from "react-icons/pi";

const Services = () => {
  const { t } = useTranslation()
  const services = [
    {
      title: t('services.webDevelopment.title'),
      description: t('services.webDevelopment.description'),
      icon: <FaLaptopCode />
    },
    {
      title: t('services.dataAnalysis.title'),
      description: t('services.dataAnalysis.description'),
      icon: <MdAnalytics />
    },
    {
      title: t('services.aiSolutions.title'),
      description: t('services.aiSolutions.description'),
      icon: <RiRobot2Fill />
    },
    {
      title: t('services.technicalTraining.title'),
      description: t('services.technicalTraining.description'),
      icon: <PiChalkboardTeacherFill />
    },
  ]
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
                    <h2 className="services-title">
                        {t('services.headerTitle')}
                    </h2>
                    <p className="services-subtitle">{t('services.headerSubtitle')}</p>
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