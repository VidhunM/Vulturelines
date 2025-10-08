import React from 'react';
import { Object } from '../components/Object';
import { motion } from 'framer-motion';
import './Body.css';

const About = () => {
  return (
    <div className="sidebar hero--left">
      <div className="hero__title">
        <motion.h1
          className="hero__line accent"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          About
        </motion.h1>
        <motion.h1
          className="hero__line"
          initial={{ y: 22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          Us
        </motion.h1>
      </div>

      <motion.div
        className="hero__panel"
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <p>
          We’re a team passionate about performant, beautiful software with measurable business impact.
        </p>
      </motion.div>

      <Object />
    </div>
  );
};

export default About;



