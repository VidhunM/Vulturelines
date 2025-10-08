import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Body.css';

const detailBySlug = {
  'shipment-tracking': {
    title: 'Live Shipment Tracking and Monitoring',
    body:
      `Get a glimpse into every second of your freight's journey with 360-degree observation powered by smart AVL/IoT telemetry. Objective onboard sensors tell the whole story. What are the temperature and humidity levels inside? Where is the truck right now? The entire route unfolds right before your eyes.`,
  },
  'driver-compliance': {
    title: 'Driver Compliance & Safety',
    body:
      `Real-time driver analytics with incident detection, fatigue alerts, and automated coaching. Reduce risk and improve safety metrics across the fleet.`,
  },
  marketplace: {
    title: 'Digital Freight Marketplace',
    body:
      `Tender, price, and award shipments in minutes. Automated matching connects loads with trusted carriers based on lanes, capacity, and performance.`,
  },
};

const ProjectsDetail = () => {
  const { slug } = useParams();
  const data = detailBySlug[slug] || { title: 'Project', body: 'Details coming soon.' };
  return (
    <div className="sidebar hero--left">
      <div className="hero__title">
        <motion.h1
          className="hero__line accent"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {data.title.split(' ')[0]}
        </motion.h1>
        <motion.h1
          className="hero__line"
          initial={{ y: 22, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        >
          {data.title.split(' ').slice(1).join(' ')}
        </motion.h1>
      </div>

      <motion.div
        className="hero__panel"
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <p>{data.body}</p>
        <div style={{ marginTop: 16 }}>
          <Link className="project__more" to="/projects">← Back to Projects</Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectsDetail;


