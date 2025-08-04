import { useState, useRef } from 'react';
import { Mail, Instagram, Linkedin, Send, User, MessageCircle } from 'lucide-react';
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
  const formRef = useRef<HTMLDivElement>(null);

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
      icon: Mail,
      label: 'EMAIL',
      value: 'hello@example.com',
      href: 'mailto:hello@example.com',
      color: 'mail-color'
    }, 
    {
      icon: Linkedin,
      label: 'LINKEDIN',
      value: 'Username',
      href: 'https://linkedin.com',
      color: 'linkedin-color'
    }
  ];

  const socialLinks = [
    {
      icon: Instagram,
      href: 'https://instagram.com',
      label: 'Instagram',
      color: 'hover:text-pink-400'
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com',
      label: 'LinkedIn',
      color: 'hover:text-blue-500'
    }
  ];

  return (
    <div className="contact-container">
      {/* Animated Background Elements */}
      <div className="background-elements">
        <div className="bg-element bg-element-1"></div>
        <div className="bg-element bg-element-2"></div>
      </div>

      <div className="contact-content">
        {/* Header Section */}
        <header className="header-section">
          <div className="title-container">
            <h2 className="contact-title">Contact Me</h2>
          </div>
          <p className="header-description">
            Let's collaborate and bring your ideas to life
          </p>
        </header>

        <div className="content-grid">
          {/* Left Column - Contact Info */}
          <div className="contact-info-section">
            {/* Profile Section */}
            <div className="profile-section">
              <div className="profile-picture-container">
                <div className="profile-picture">
                    <img className ="profile-picture-inner" src={contact_img} alt="Profile Picture" />
                </div>
                <div className="online-status"></div>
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

            {/* Social Links */}
            <div className="social-section">
              <h3 className="social-title">Follow Me</h3>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`social-link ${social.color}`}
                    aria-label={social.label}
                  >
                    <social.icon size={24} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="form-section">
            <div className="form-header">
              <h2 className="form-title">Send a Message</h2>
            </div>

            <div ref={formRef} className="contact-form">
              {/* Name Input */}
              <div className="input-group">
                <User size={20} className="input-icon" />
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
                <Mail size={20} className="input-icon" />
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
                <MessageCircle size={20} className="textarea-icon" />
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
                    <Send size={20} />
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