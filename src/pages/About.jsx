import React from 'react';
import { Object } from '../components/Object';
import { motion } from 'framer-motion';
import './Body.css';
import './About.css';
import aboutImage from '../assets/about.jpg';

const About = () => {
  return (
    <div className="about-container">
      {/* Left Column - Text Content */}
      <div className="about-content">
        <motion.div
          className="about-text"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about-heading">
            <motion.h1
              className="about-main-title"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              What Impossible?
            </motion.h1>
            <motion.h2
              className="about-brand-title"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              VULTURELINES
            </motion.h2>
            <div className="title-underline"></div>
          </div>

          <motion.h3
            className="about-section-title"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            Tech Team
          </motion.h3>
          <div className="section-underline"></div>

          <motion.p
            className="about-paragraph"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            Behind every project is a group of creative minds with unique expertise and perspective. We're a close-knit group of 10+ creatives across Europe that scales when needed. Different cities, different views—united by one obsession: designing from culture.
          </motion.p>

          <motion.p
            className="about-paragraph"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            We show up for our clients and each other. Creativity and big ideas thrive alongside personal connections built on support and collaboration. Our mix fuels the work—and we're as proud of our dynamic as the output.
          </motion.p>
        </motion.div>
      </div>

      {/* Right Column - Team Image */}
      <motion.div
        className="about-image-container"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="about-image">
          <img 
            src={aboutImage} 
            alt="Vulturelines Team" 
            className="team-photo"
          />
        </div>
      </motion.div>

      <Object />
    </div>
  );
};

export default About;



