import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next'
import { IoMenuOutline, IoCloseOutline } from "react-icons/io5";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io";
import { IoMdMail } from "react-icons/io";
import { MdLanguage } from "react-icons/md";

import '../styles/navbar.css';


interface NavbarProps {
  onNavigate?: (section: string) => void;
  logo?: string;
}

const languages = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'ar', label: 'العربية' },
];

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const { t, i18n } = useTranslation()
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(i18n.language || 'en');

  useEffect(() => {
    setCurrentLang(i18n.language || 'en')
  }, [i18n.language])

  const menuItems = [
    { id: 'home', label: t('navbar.home') },
    { id: 'about', label: t('navbar.about') },
    { id: 'services', label: t('navbar.services') },
    { id: 'projects', label: t('navbar.projects') },
    { id: 'skills', label: t('navbar.skills') },
    { id: 'contact', label: t('navbar.contact') },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    setIsLangOpen(false);
  };

  const handleItemClick = (item: string) => {
    if (onNavigate) {
      onNavigate(item);
    }
    setIsMenuOpen(false);
  };

  const handleLangSelect = (code: string) => {
    setCurrentLang(code);
    setIsLangOpen(false);
    i18n.changeLanguage(code)
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <button onClick={toggleMenu} className="navbar-toggle" aria-label="Toggle Menu">
          {isMenuOpen ? <IoCloseOutline size={26} /> : <IoMenuOutline size={26} />}
        </button>
      </nav>

      {/* Menu Overlay */}
      <div className={`menu-overlay ${isMenuOpen ? 'menu-overlay--open' : ''}`}>
        <div className={`menu-panel ${isMenuOpen ? 'menu-panel--open' : ''}`}>
          <div className="menu-content">
            <div className="menu-items">
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  className="menu-item"
                  onClick={() => handleItemClick(item.id)}
                >
                  {item.label}
                </div>
              ))}
            </div>

            <div className="menu-footer">
              <div className="menu-socials">
                <a
                  href="https://github.com/MaherNedjmou"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu-social-icon"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.linkedin.com/in/mahernedjmou"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu-social-icon"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="https://wa.me/+213798732861"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="menu-social-icon"
                  aria-label="WhatsApp"
                >
                  <IoLogoWhatsapp />
                </a>
                <a
                  href="mailto:mahernedjmou@gmail.com"
                  className="menu-social-icon"
                  aria-label="Email"
                >
                  <IoMdMail />
                </a>
              </div>

              <div className="menu-lang">
                <button
                  className="menu-lang-toggle"
                  onClick={() => setIsLangOpen(!isLangOpen)}
                >
                  <MdLanguage />
                  <span>{currentLang.toUpperCase()}</span>
                </button>

                <div className={`menu-lang-dropdown ${isLangOpen ? 'menu-lang-dropdown--open' : ''}`}>
                  {languages.map((lang) => (
                    <div
                      key={lang.code}
                      className={`menu-lang-option ${currentLang === lang.code ? 'menu-lang-option--active' : ''}`}
                      onClick={() => handleLangSelect(lang.code)}
                    >
                      {lang.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  );
};

export default Navbar;