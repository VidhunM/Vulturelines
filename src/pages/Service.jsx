import React from 'react';
import { Object } from '../components/Object';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './Body.css';
import { services } from './servicesData';

const Service = () => {
  const navigate = useNavigate();
  return (
    <div className="sidebar hero--left">
      <div className="hero__title">
        <motion.h1
          className="hero__line accent"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          Our
        </motion.h1>
        <motion.h1
          className="hero__line"
          initial={{ y: 22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          Services
        </motion.h1>
      </div>

      <motion.div
        className="hero__panel hero__panel--solid service__panel"
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="projects__snap js-scroll-exempt" role="region" aria-label="Services list">
          {services.map((s) => (
            <section className="project__section" key={s.title} onClick={() => navigate(`/service/${s.slug}`)} style={{cursor: 'pointer'}}>
              <motion.h3
                className="project__title"
                initial={{ y: 10, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: false, amount: 0.6 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                {s.title}
              </motion.h3>
              <motion.div
                className="project__media"
                initial={{ y: 16, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <img src={s.image} alt={s.title} />
              </motion.div>
              <motion.p
                className="project__excerpt"
                initial={{ y: 10, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: false, amount: 0.5 }}
                transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {s.excerpt}
              </motion.p>
            </section>
          ))}
        </div>
      </motion.div>

      <Object />
    </div>
  );
};

export default Service;



