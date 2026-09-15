import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FaLinkedin, FaGithub } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io";
import { IoMdMail } from "react-icons/io";
import { MdMyLocation } from "react-icons/md";
import { FaUser } from "react-icons/fa6";
import { IoSend } from "react-icons/io5";
import { FaMessage } from "react-icons/fa6";
import contact_img from '../assets/contact_pfp.png';
import '../styles/contact.css';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const Contact = () => {
  const { t } = useTranslation()
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isInView, setIsInView] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
      return;
    }

    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitStatus('idle'), 3000);
  };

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
          {/* Left Column - Profile / Location / Socials */}
          <div className={`contact-info-section ${isInView ? 'animate-slide-in-left' : 'slide-out-left'}`}>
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

          {/* Right Column - Contact Form */}
          <div className={`form-section ${isInView ? 'animate-slide-in-right' : 'slide-out-right'}`}>
            <div className="form-header">
              <h2 className="form-title">{t('contact.sendMessage')}</h2>
            </div>

            <div ref={formRef} className="contact-form">
              <div className="input-group">
                <FaUser size={20} className="input-icon" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={t('contact.placeholder.name')}
                  className="form-input"
                  required
                />
              </div>

              <div className="input-group">
                <IoMdMail size={20} className="input-icon" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={t('contact.placeholder.email')}
                  className="form-input"
                  required
                />
              </div>

              <div className="input-group">
                <FaMessage size={20} className="textarea-icon" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={t('contact.placeholder.message')}
                  rows={6}
                  className="form-textarea"
                  required
                />
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`submit-button ${
                  submitStatus === 'success' ? 'success' : ''
                } ${isSubmitting ? 'loading' : ''}`}
              >
                {isSubmitting ? (
                  <>
                    <div className="loading-spinner"></div>
                    <span>{t('contact.sending')}</span>
                  </>
                ) : submitStatus === 'success' ? (
                  <>
                    <div className="success-indicator">
                      <div className="success-dot"></div>
                    </div>
                    <span>{t('contact.messageSent')}</span>
                  </>
                ) : (
                  <>
                    <IoSend size={20} />
                    <span>{t('contact.sendMessage')}</span>
                  </>
                )}
              </button>
            </div>

            {submitStatus === 'success' && (
              <div className="success-message">
                {t('contact.successMessage')}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;