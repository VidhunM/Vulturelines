import React, { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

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

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [location.pathname, navigate]);

  return children;
};

export default ScrollRouter;


