import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import '../styles/navbar.css';


interface NavbarProps {
  onNavigate?: (section: string) => void;
  logo?: string; 
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    'HOME',
    'ABOUT',
    'PROJECTS',
    'SKILLS',
    'CONTACT',
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleItemClick = (item: string) => {
    if (onNavigate) {
      onNavigate(item);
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
        <div className={`menu-panel ${isMenuOpen ? 'menu-panel--open' : ''}`}>
          <div className="menu-content">
            <div className="menu-items">
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  className="menu-item"
                  onClick={() => handleItemClick(item)}
                >
                  {item}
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