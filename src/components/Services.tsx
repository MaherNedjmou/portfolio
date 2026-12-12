import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import '../styles/services.css'
import { FaLaptopCode } from "react-icons/fa6";
import { MdAnalytics } from "react-icons/md";
import { RiRobot2Fill } from "react-icons/ri";
import { PiChalkboardTeacherFill } from "react-icons/pi";

gsap.registerPlugin(ScrollTrigger)

const CARD_ROTATIONS = [-3, 2, -2, 3]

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

  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)

  // Header fade-in (unchanged behaviour)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setHeaderVisible(true)
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )
    if (headerRef.current) observer.observe(headerRef.current)
    return () => observer.disconnect()
  }, [])

  // GSAP card stacking
  useLayoutEffect(() => {
    if (!sectionRef.current) return

    const mm = gsap.matchMedia(sectionRef)

    mm.add(
      {
        desktop: '(min-width: 1025px) and (prefers-reduced-motion: no-preference)',
        compact: '(max-width: 1024px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { desktop } = context.conditions as { desktop: boolean }
        const cards = gsap.utils.toArray<HTMLElement>('.service-card')

        if (desktop) {
          // Pinned section: cards stack right -> left, one after another
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: () => `+=${window.innerHeight * 2.5}`,
              pin: true,
              scrub: 0.6,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })

          cards.forEach((card, i) => {
            tl.fromTo(
              card,
              { x: () => window.innerWidth, rotation: 12 },
              { x: 0, rotation: CARD_ROTATIONS[i], ease: 'power3.out', duration: 1 },
              i * 0.7
            )
          })

          tl.to({}, { duration: 0.4 }) // short hold at the end
        } else {
          // Tablet / mobile: each card slides in from the right as it scrolls into view
          cards.forEach((card) => {
            gsap.from(card, {
              x: () => window.innerWidth * 0.6,
              rotation: 6,
              opacity: 0,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                end: 'top 55%',
                scrub: true,
                invalidateOnRefresh: true,
              },
            })
          })
        }
      }
    )

    return () => mm.revert()
  }, [])

  return (
    <section className="services-section" ref={sectionRef}>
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

        <div className="services-grid">
          {services.map((service, i) => (
            <div
              className="service-card"
              key={service.title}
              style={{ zIndex: i + 1 }}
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