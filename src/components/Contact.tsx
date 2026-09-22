import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FaLinkedin, FaGithub } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io";
import { IoMdMail } from "react-icons/io";
import { MdMyLocation } from "react-icons/md";
import contact_img from '../assets/contact_pfp.avif';
import '../styles/contact.css';

const Contact = () => {
  const { t } = useTranslation()
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      {
        threshold: 0.3,
        rootMargin: '50px 0px -50px 0px'
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/MaherNedjmou', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/mahernedjmou', label: 'LinkedIn' },
    { icon: IoLogoWhatsapp, href: 'https://wa.me/+213798732861', label: 'WhatsApp' },
    { icon: IoMdMail, href: 'mailto:mahernedjmou@gmail.com', label: 'Email' },
  ];

  return (
    <div className="contact-container" ref={containerRef}>
      <div className="background-elements">
        <div className="bg-element bg-element-1"></div>
        <div className="bg-element bg-element-2"></div>
      </div>

      <div className="contact-content">
        <header className="header-section">
          <p className="header-description">
            {t('contact.question')}
          </p>
          <div className="title-container">
            <h2 className="contact-title">{t('contact.title')}</h2>
          </div>
        </header>

        <div className="content-grid">
          <div className={`contact-info-section ${isInView ? 'animate-contact-in' : 'contact-hidden'}`}>
            <div className="profile-section">
              <div className="profile-picture-container">
                <div className="profile-picture">
                  <img className="profile-picture-inner" src={contact_img} alt="Profile Picture" />
                </div>
              </div>

              <div className="profile-location">
                <MdMyLocation size={18} />
                <span>{t('contact.location')}</span>
              </div>

              <div className="profile-socials">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="profile-social-icon"
                    aria-label={social.label}
                  >
                    <social.icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;