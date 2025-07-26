import { useState, useEffect } from 'react';

const MouseSpotlight = () => {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    let moveTimeout: ReturnType<typeof setTimeout> | undefined;

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
      setIsMoving(true);

      clearTimeout(moveTimeout);
      moveTimeout = setTimeout(() => {
        setIsMoving(false);
      }, 150);
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(moveTimeout);
    };
  }, []);

  const lightStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, 
                 rgba(198, 208, 212, ${isMoving ? '0.4' : '0.25'}) 0%, 
                 rgba(70, 111, 119, ${isMoving ? '0.2' : '0.15'}) 50px,
                 rgba(183, 163, 131, ${isMoving ? '0.1' : '0.08'}) 120px,
                 rgba(101, 110, 69, ${isMoving ? '0.05' : '0.03'}) 190px,
                 transparent 300px)`,
    pointerEvents: 'none',
    zIndex: 9999,
    transition: 'all 0.1s ease-out',
    filter: `blur(${isMoving ? '18px' : '12px'})`,
    mixBlendMode: 'screen'
  };

  return (
    <div>
      <div style={lightStyle}></div>
    </div>
  );
};

export default MouseSpotlight;