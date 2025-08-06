import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../assets/logo.png'; 
import '../styles/navbar.css';

interface MenuItem {
  title: string;
  description: string;
}

interface NavbarProps {
  onNavigate?: (section: string) => void;
  logo?: string; 
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);

  const menuItems: MenuItem[] = [
    {
      title: 'About Me',
      description: 'Learn about my background, experience, and passion for development'
    },
    {
      title: 'My Projects',
      description: 'Explore my portfolio of web applications and software solutions'
    },
    {
      title: 'My Skills',
      description: 'Technical expertise and programming languages I work with'
    },
    {
      title: 'Contact Me',
      description: 'Get in touch for collaborations and opportunities'
    }
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleItemClick = (item: MenuItem) => {
    if (onNavigate) {
      onNavigate(item.title);
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <button onClick={toggleMenu} className="navbar-toggle">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Menu Overlay */}
      <div className={`menu-overlay ${isMenuOpen ? 'menu-overlay--open' : ''}`}>
        {/* Dark overlay background */}
        <div className="menu-backdrop" onClick={toggleMenu}></div>
       
        {/* Left side - Dynamic content (desktop only) */}
          <div className="menu-dynamic-content">
            {/* Default Panel - Always rendered */}
            <div className={`menu-default-panel ${hoveredItem ? 'hide' : ''}`}>
                <div className="menu-default-content">
                  <img src={logo} alt="Logo" className="menu-default-logo" />
                </div>
            </div>
          
          {/* Dynamic Text - Always rendered */}
          <div className={`menu-dynamic-text ${hoveredItem ? 'show' : ''}`}>
            {hoveredItem && (
              <>
                  <h2 className="menu-dynamic-title">
                  {hoveredItem.title.toUpperCase()}
                  </h2>
                  <p className="menu-dynamic-description">
                  {hoveredItem.description}
                  </p>
              </>
            )}
          </div>
        </div>
       
        {/* Menu panel */}
        <div className={`menu-panel ${isMenuOpen ? 'menu-panel--open' : ''}`}>
          {/* Menu items */}
          <div className="menu-content">
            <div className="menu-items">
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  className="menu-item"
                  onMouseEnter={() => setHoveredItem(item)}
                  onMouseLeave={() => setHoveredItem(null)}
                  onClick={() => handleItemClick(item)}
                >
                  {item.title.toUpperCase()}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;