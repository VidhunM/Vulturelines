import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './IntroScreen.css';

const IntroScreen = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [showLogo, setShowLogo] = useState(false);

  useEffect(() => {
    // Show logo first, then green dot after a longer pause (debug)
    const logoTimer = setTimeout(() => {
      setShowLogo(true);
    }, 1000);

    // Auto-transition after a longer total time (debug)
    const mainTimer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => {
        onComplete();
      }, 1200); // Wait for fade out animation
    }, 9000);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(mainTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      className="intro-screen"
      initial={{ opacity: 1 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 1, ease: "easeInOut" }}
    >
      <div className="intro-content">
        <div className="logo-wrap">
          {/* VLT Logo appears first */}
          {showLogo && (
            <motion.img
              src="/Vultureline_img.png"
              alt="Vulturelines Logo"
              className="intro-logo"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1
              }}
              transition={{
                duration: 2.0,
                ease: [0.25, 0.46, 0.45, 0.94],
                delay: 0.4
              }}
            />
          )}

          {/* Ground shadow for the ball */}
          {showLogo && (
            <motion.div
              className="intro-shadow"
              initial={{ opacity: 0, scaleX: 0.4, scaleY: 0.4 }}
              animate={{
                opacity: [0, 0.65, 0.4, 0.55],
                scaleX: [0.4, 1.4, 0.7, 1],
                scaleY: [0.4, 0.5, 0.35, 0.45]
              }}
              transition={{
                duration: 3.0,
                times: [0, 0.6, 0.8, 1],
                ease: ['easeIn', 'easeOut', 'easeOut'],
                delay: 3.0
              }}
            />
          )}

          {/* Green dot drops from top after logo appears */}
          {showLogo && (
            <motion.div
              className="intro-dot"
              initial={{ opacity: 0, y: -260, scale: 2.6, scaleY: 1, scaleX: 1 }}
              animate={{
                opacity: [0, 1, 1, 1],
                y: [-260, 0, -18, 0],
                scale: [2.6, 1.1, 1],
                scaleY: [1, 0.7, 1.04, 1],
                scaleX: [1, 1.18, 0.98, 1]
              }}
              transition={{
                duration: 3.2,
                times: [0, 0.68, 0.86, 1],
                ease: ['easeIn', 'easeOut', 'easeOut'],
                delay: 3.0
              }}
            />
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default IntroScreen;
