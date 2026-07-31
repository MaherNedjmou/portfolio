import { useState, useRef, useEffect } from 'react';
import { FaLinkedinIn } from "react-icons/fa6";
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

  // Intersection Observer for animation trigger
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
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setSubmitStatus('success');
    setFormData({ name: '', email: '', message: '' });
    
    // Reset status after 3 seconds
    setTimeout(() => setSubmitStatus('idle'), 3000);
  };

  const contactMethods = [
    {
      icon: FaLinkedinIn,
      label: 'LINKEDIN',
      value: 'Maher Nedjmou',
      href: 'https://linkedin.com',
      color: 'linkedin-color'
    },
    {
      icon: IoMdMail,
      label: 'EMAIL',
      value: 'mahernedjmou@gmail.com',
      href: 'mailto:hello@example.com',
      color: 'mail-color'
    },
    {
      icon: MdMyLocation,
      label: 'LOCATION',
      value: 'Constantine, Algeria',
      href: 'https://maps.google.com',
      color: 'location-color'
    }
  ];

  return (
    <div className="contact-container" ref={containerRef}>
      {/* Animated Background Elements */}
      <div className="background-elements">
        <div className="bg-element bg-element-1"></div>
        <div className="bg-element bg-element-2"></div>
      </div>

      <div className="contact-content">
        {/* Header Section */}
        <header className="header-section">
          <p className="header-description">
            Have an idea you want to make it alive ?
          </p>
          <div className="title-container">
            <h2 className="contact-title">Better Call Maher</h2>
          </div>
        </header>

        <div className="content-grid">
          {/* Left Column - Contact Info */}
          <div className={`contact-info-section ${isInView ? 'animate-slide-in-left' : 'slide-out-left'}`}>
            {/* Profile Section */}
            <div className="profile-section">
              <div className="profile-picture-container">
                <div className="profile-picture">
                    <img className="profile-picture-inner" src={contact_img} alt="Profile Picture" />
                </div>
              </div>
            </div>

            {/* Contact Methods */}
            <div className="contact-methods">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.href}
                  className="contact-method-item"
                >
                  <div className={`contact-method-icon ${method.color}`}>
                    <method.icon size={24} />
                  </div>
                  <div className="contact-method-info">
                    <p className="contact-method-label">
                      {method.label}
                    </p>
                    <p className="contact-method-value">
                      {method.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

          </div>

          {/* Right Column - Contact Form */}
          <div className={`form-section ${isInView ? 'animate-slide-in-right' : 'slide-out-right'}`}>
            <div className="form-header">
              <h2 className="form-title">Send a Message</h2>
            </div>

            <div ref={formRef} className="contact-form">
              {/* Name Input */}
              <div className="input-group">
                <FaUser size={20} className="input-icon" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  className="form-input"
                  required
                />
              </div>

              {/* Email Input */}
              <div className="input-group">
                <IoMdMail size={20} className="input-icon" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your.email@example.com"
                  className="form-input"
                  required
                />
              </div>

              {/* Message Textarea */}
              <div className="input-group">
                <FaMessage size={20} className="textarea-icon" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project..."
                  rows={6}
                  className="form-textarea"
                  required
                />
              </div>

              {/* Submit Button */}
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
                    <span>Sending...</span>
                  </>
                ) : submitStatus === 'success' ? (
                  <>
                    <div className="success-indicator">
                      <div className="success-dot"></div>
                    </div>
                    <span>Message Sent!</span>
                  </>
                ) : (
                  <>
                    <IoSend size={20} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>

            {/* Success Message */}
            {submitStatus === 'success' && (
              <div className="success-message">
                Thanks for reaching out! I'll get back to you soon.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;