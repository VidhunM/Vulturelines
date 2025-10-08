import React, { useState, useEffect } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseDown = () => {
      setIsClicking(true);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    // Add event listeners for mouse
    document.addEventListener('mousemove', updateCursor);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);

    // Add event listeners for touch devices
    const handleTouchStart = (e) => {
      const touch = e.touches[0];
      setPosition({ x: touch.clientX, y: touch.clientY });
      setIsVisible(true);
      setIsClicking(true);
    };

    const handleTouchMove = (e) => {
      const touch = e.touches[0];
      setPosition({ x: touch.clientX, y: touch.clientY });
      setIsVisible(true);
    };

    const handleTouchEnd = () => {
      setIsClicking(false);
      // Keep cursor visible for a moment after touch
      setTimeout(() => setIsVisible(false), 1000);
    };

    document.addEventListener('touchstart', handleTouchStart);
    document.addEventListener('touchmove', handleTouchMove);
    document.addEventListener('touchend', handleTouchEnd);

    // Handle scroll events
    const handleScroll = (e) => {
      const target = e.target;
      const isScrollable = target.closest('.projects-scroll-container') || 
                          target.closest('.scrollable');
      
      if (isScrollable) {
        setIsVisible(false);
      }
    };

    document.addEventListener('scroll', handleScroll, true);

    // Handle hover states for interactive elements
    const handleElementHover = (e) => {
      const target = e.target;
      const isInteractive = target.tagName === 'BUTTON' || 
                           target.tagName === 'A' || 
                           target.classList.contains('hero__cta') ||
                           target.classList.contains('contact__submit') ||
                           target.classList.contains('form__group') ||
                           target.type === 'submit' ||
                           target.type === 'button';
      
      // Don't show custom cursor on scrollable containers
      const isScrollable = target.closest('.projects-scroll-container') || 
                          target.closest('.scrollable');
      
      setIsHovering(isInteractive && !isScrollable);
    };

    document.addEventListener('mouseover', handleElementHover);

    return () => {
      document.removeEventListener('mousemove', updateCursor);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('scroll', handleScroll, true);
      document.removeEventListener('mouseover', handleElementHover);
    };
  }, []);

  return (
    <div
      className={`custom-cursor ${isVisible ? 'visible' : ''} ${isClicking ? 'clicking' : ''} ${isHovering ? 'hovering' : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    />
  );
};

export default CustomCursor;
