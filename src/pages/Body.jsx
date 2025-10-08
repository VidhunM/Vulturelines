import React from 'react';
import { Object } from '../components/Object';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

import './Body.css';

const Body = () => {
  const navigate = useNavigate();

  const handleNavigateToExcellence = () => {
    navigate('/excellence');
  };

  return (
    <div className="body-container">
      {/* Original Body Section */}
    <div className="sidebar hero--left">
      <div className="hero__title">
        <motion.h1
          className="hero__line hero__line--center"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="text-flow--green">VULTURE</span> LINES
        </motion.h1>
      </div>

        <motion.div
          className="hero__panel hero__panel--solid"
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <p>
            With strategic design and Webflow development
          </p>
          <button 
            className="hero__cta" 
            aria-label="Navigate to Excellence Page"
            onClick={handleNavigateToExcellence}
          >
            ▼
          </button>
        </motion.div>


        <Object />
      </div>
    </div>
  );
};

export default Body;


