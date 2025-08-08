import { useState, useEffect } from 'react';
import '../styles/scrollProgress.css'; // Ensure you have this CSS file for styling

const ScrollProgress: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollTop = window.pageYOffset;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = (scrollTop / documentHeight) * 100;
      
      setScrollProgress(Math.min(scrolled, 100));
    };

    const handleScroll = () => {
      requestAnimationFrame(updateScrollProgress);
    };

    window.addEventListener('scroll', handleScroll);
    
    // Calculate initial progress
    updateScrollProgress();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="scroll-progress-wrapper">
      <div 
        className="scroll-progress-fill"
        style={{ transform: `translateX(${scrollProgress - 100}%)` }}
      />
    </div>
  );
};

export default ScrollProgress;