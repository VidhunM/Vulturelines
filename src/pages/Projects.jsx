import React from 'react';
import { Object } from '../components/Object';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Body.css';

const projects = [
  {
    slug: 'shipment-tracking',
    title: 'Live Shipment Tracking and Monitoring',
    excerpt:
      "Get a glimpse into every second of your freight's journey with 360-degree observation powered by smart AVL/IoT telemetry.",
    image: '/Vultureline_img.png',
  },
  {
    slug: 'driver-compliance',
    title: 'Driver Compliance & Safety',
    excerpt: 'Real-time safety scorecards and automated policy enforcement with actionable coaching insights.',
    image: '/Vultureline_img.png',
  },
  {
    slug: 'marketplace',
    title: 'Digital Freight Marketplace',
    excerpt: 'Seamless tendering and pricing with automated matching to trusted carriers and lanes.',
    image: '/Vultureline_img.png',
  },
];

const Projects = () => {
  return (
    <div className="sidebar hero--right">
      <div className="hero__title">
        <motion.h1
          className="hero__line accent"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          PROJECTS
        </motion.h1>
        <motion.h1
          className="hero__line"
          initial={{ y: 22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          
        </motion.h1>
      </div>

      <motion.div
        className="hero__panel hero__panel--solid"
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="projects__snap js-scroll-exempt" role="region" aria-label="Projects list">
          {projects.map((p, i) => (
            <motion.section 
              className="project__section" 
              key={p.slug}
              initial={{ x: 200, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ 
                duration: 1.0, 
                delay: i * 0.4,
                ease: [0.25, 0.46, 0.45, 0.94] 
              }}
            >
              <h3 className="project__title">
                {p.title}
              </h3>
              <div className="project__media">
                <img src={p.image} alt={p.title} />
              </div>
              <p className="project__excerpt">
                {p.excerpt}
              </p>
              <div className="project__actions">
                <Link className="project__more btn" to={`/projects/${p.slug}`}>Read More</Link>
              </div>
            </motion.section>
          ))}
        </div>
      </motion.div>

      <Object />
    </div>
  );
};

export default Projects;



