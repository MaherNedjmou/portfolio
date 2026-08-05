import { useTranslation } from 'react-i18next';
import '../styles/footer.css'; 

const Footer = () => {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-copyright">
        <p>{t('footer.copyright', { year: currentYear })}</p>
      </div>
    </footer>
  );
};

export default Footer;