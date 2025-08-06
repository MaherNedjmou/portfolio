import '../styles/Footer.css'; 

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      
        <div className="footer-copyright">
          <p>&copy; {currentYear} - Made with ❤️ Using React & Vanilla CSS</p>
        </div>
      
    </footer>
  );
};

export default Footer;