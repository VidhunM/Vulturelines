import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './ScrollRouter.css';

const ROUTES = ['/', '/excellence', '/service', '/projects', '/about', '/contact', '/footer'];
const SCROLL_COOLDOWN_MS = 900;

const clampIndex = (index) => {
  if (index < 0) return 0;
  if (index >= ROUTES.length) return ROUTES.length - 1;
  return index;
};

export const ScrollRouter = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const lastScrollTimeRef = useRef(0);
  const touchStartYRef = useRef(0);
  const [dots, setDots] = useState([]);

  // Function to create green dots on click
  const createGreenDot = (x, y) => {
    const newDot = {
      id: Date.now() + Math.random(),
      x: x,
      y: y,
      timestamp: Date.now()
    };
    setDots(prev => [...prev, newDot]);
    
    // Remove dot after 2 seconds
    setTimeout(() => {
      setDots(prev => prev.filter(dot => dot.id !== newDot.id));
    }, 2000);
  };

  useEffect(() => {
    const onWheel = (e) => {
      // Ignore scroll events inside elements marked as scroll-exempt
      if (e.target && (e.target.closest && e.target.closest('.js-scroll-exempt'))) {
        return;
      }
      const now = Date.now();
      if (now - lastScrollTimeRef.current < SCROLL_COOLDOWN_MS) return;
      lastScrollTimeRef.current = now;
      const currentIndex = ROUTES.indexOf(location.pathname);
      if (currentIndex === -1) return;
      const nextIndex = clampIndex(currentIndex + (e.deltaY > 0 ? 1 : -1));
      if (nextIndex !== currentIndex) navigate(ROUTES[nextIndex]);
    };

    const onTouchStart = (e) => {
      if (e.touches && e.touches.length > 0) {
        touchStartYRef.current = e.touches[0].clientY;
      }
    };

    const onTouchEnd = (e) => {
      if (e.target && (e.target.closest && e.target.closest('.js-scroll-exempt'))) {
        return;
      }
      const now = Date.now();
      if (now - lastScrollTimeRef.current < SCROLL_COOLDOWN_MS) return;
      const touchEndY = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY : 0;
      const deltaY = touchStartYRef.current - touchEndY;
      if (Math.abs(deltaY) < 40) return;
      lastScrollTimeRef.current = now;
      const currentIndex = ROUTES.indexOf(location.pathname);
      if (currentIndex === -1) return;
      const nextIndex = clampIndex(currentIndex + (deltaY > 0 ? 1 : -1));
      if (nextIndex !== currentIndex) navigate(ROUTES[nextIndex]);
    };

    const onClick = (e) => {
      createGreenDot(e.clientX, e.clientY);
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('click', onClick);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('click', onClick);
    };
  }, [location.pathname, navigate]);

  return (
    <>
      {children}
      {/* Green dots overlay */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 9999
      }}>
        {dots.map(dot => (
          <div
            key={dot.id}
            style={{
              position: 'absolute',
              left: dot.x - 4,
              top: dot.y - 4,
              width: '8px',
              height: '8px',
              backgroundColor: '#2af598',
              borderRadius: '50%',
              boxShadow: '0 0 10px #2af598, 0 0 20px #2af598',
              animation: 'pulse 2s ease-out forwards'
            }}
          />
        ))}
      </div>
    </>
  );
};

export default ScrollRouter;


