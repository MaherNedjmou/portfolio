import { useEffect, useRef, useState } from 'react'
import '../styles/services.css'
import { FaLaptopCode } from "react-icons/fa6";
import { MdAnalytics } from "react-icons/md";
import { RiRobot2Fill } from "react-icons/ri";
import { PiChalkboardTeacherFill } from "react-icons/pi";

const services = [
    {
        title: 'Web Development',
        description:
            'I build modern, scalable web applications. From responsive user interfaces to secure backend APIs, I deliver complete solutions tailored to your business needs.',
        icon: <FaLaptopCode />
    },
    {
        title: 'Data Analysis',
        description:
            'I transform raw data into meaningful insights, helping businesses and researchers make informed decisions.',
        icon: <MdAnalytics />
    },
    {
        title: 'AI  Solutions',
        description:
            'I develop AI-powered applications to automate workflows, extract insights, and solve real-world problems.',
        icon: <RiRobot2Fill />
    },
    {
        title: 'Technical Training',
        description:
            'I teach programming, web development, Python, and modern frameworks through practical, project-based sessions that help students build real-world skills.',
        icon: <PiChalkboardTeacherFill />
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
                    <h2 className="services-title">
                        My Services
                    </h2>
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