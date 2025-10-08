import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './ExcellencePage.css';

const ExcellencePage = () => {
  const navigate = useNavigate();
  const [showGreenScreen, setShowGreenScreen] = useState(false);
  const [navigationPath, setNavigationPath] = useState('');

  const handleButtonClick = (path) => {
    setNavigationPath(path);
    setShowGreenScreen(true);
    
    // Navigate after green screen animation
    setTimeout(() => {
      navigate(path);
    }, 1000);
  };

  return (
    <div className="excellence-page">
      {/* Green header line */}
      <div className="excellence-header-line"></div>
      
      <div className="excellence-content">
        {/* Left Column */}
        <div className="excellence-left">
          <motion.h1 
            className="excellence-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="excellence-title-line1">2 Years of</span>
            <span className="excellence-title-line2">Excellence.</span>
          </motion.h1>
          
          <div className="excellence-logo-section">
            <motion.div 
              className="excellence-circular-logo"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            >
              <div className="circular-logo-content">
                <div className="circular-logo-number">2</div>
                <div className="circular-logo-text">YEARS</div>
                <div className="circular-logo-outer">CELEBRATING TWO YEARS</div>
              </div>
            </motion.div>
            
            <motion.div 
              className="excellence-company-logo"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
            >
              <div className="company-logo">
                <div className="company-logo-icon">
                  <div className="logo-n-shape">
                    <div className="logo-n-top"></div>
                    <div className="logo-n-bottom"></div>
                  </div>
                </div>
                <div className="company-logo-text">
                  <div className="logo-separator"></div>
                  <div className="logo-text-content">
                    <span className="logo-text-prefix">Proud to be</span>
                    <span className="logo-text-main">Indian</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Right Column */}
        <div className="excellence-right">
          <motion.div 
            className="excellence-green-dot"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
          ></motion.div>
          
          <motion.h2 
            className="excellence-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            Experience Excellence with Vulturelines
          </motion.h2>
          
          <motion.p 
            className="excellence-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          >
           If you mind thinks about mobile/website development, then we have created a niche for ourselves. We started in 2021 with just 3 employees and now have expanded ourselves to 20+ which shows about the growth and the quality of work that we did over the years.
          </motion.p>
          
          <div className="excellence-buttons">
            <motion.button 
              className="excellence-btn excellence-btn--our-people"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleButtonClick('/about')}
            >
              Our People
              <div className="btn-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </motion.button>
            
            <motion.button 
              className="excellence-btn excellence-btn--join-team"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleButtonClick('/contact')}
            >
              Join The Team
              <div className="btn-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Full Green Screen Overlay */}
      {showGreenScreen && (
        <motion.div
          className="green-screen-overlay"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            backgroundColor: '#2af598',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            style={{
              color: 'white',
              fontSize: '24px',
              fontWeight: 'bold',
              textAlign: 'center'
            }}
          >
            {navigationPath === '/about' ? 'Our People' : 'Join The Team'}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default ExcellencePage;

