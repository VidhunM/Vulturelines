import React, { useState } from 'react';
import { Object } from '../components/Object';
import { motion } from 'framer-motion';
import './Body.css';
import './Projects.css';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('thermal');

  const projectTabs = [
    {
      id: 'electrical',
      title: 'ELECTRICAL',
      active: false
    },
    {
      id: 'thermal',
      title: 'THERMAL',
      active: true
    }
  ];

const projects = [
  {
      id: 1,
      title: 'Infoziant',
      subtitle: 'Empowering Digital Transformation with Data & Intelligence',
      description: 'Infoziant helps organizations harness the power of analytics, cloud, and AI-driven solutions to streamline processes, enhance security, and unlock smarter business outcomes.'
    },
    {
      id: 2,
      title: 'Sunshine Education Academy',
      subtitle: 'Inspiring Minds, Shaping Futures',
      description: 'Sunshine Education Academy provides innovative learning experiences that ignite curiosity, nurture talent, and prepare students to excel in academics and life.'
    },
    {
      id: 3,
      title: 'The RISE',
      subtitle: 'Redefining Innovation, Success, and Excellence',
      description: 'The RISE stands as a beacon of progressive growth — building a culture that blends creativity, technology, and leadership to achieve meaningful impact.'
    },
    {
      id: 4,
      title: 'Reltime',
      subtitle: 'Revolutionizing Digital Payments and Real-Time Transactions',
      description: 'Reltime empowers financial ecosystems with blockchain-backed, real-time payment solutions designed for speed, transparency, and global scalability.'
    },
    {
      id: 5,
      title: 'Yes Panchi',
      subtitle: 'Celebrating Handmade Creativity and Ethical Fashion',
      description: 'Yes Panchi curates a beautiful blend of artistry and sustainability — offering handcrafted apparel and accessories that tell unique stories of Indian craftsmanship.'
    },
    {
      id: 6,
      title: 'WOW HR',
      subtitle: 'Transforming Workplaces with Human-Centered Solutions',
      description: 'WOW HR focuses on redefining human resources through technology, empathy, and innovation — helping businesses build happier, more productive teams.'
    },
    {
      id: 7,
      title: 'We Fly',
      subtitle: 'Connecting Dreams to Destinations',
      description: 'We Fly is dedicated to delivering seamless travel experiences, offering personalized flight services and end-to-end travel solutions for individuals and businesses.'
    },
    {
      id: 8,
      title: 'PLPB',
      subtitle: 'Designing Experiences that Inspire and Engage',
      description: 'PLPB blends strategy, creativity, and technology to craft immersive digital experiences that elevate brands and captivate audiences across every platform.'
    }
  ];

  return (
    <div className="projects-container">
      {/* Left Section - Content */}
      <motion.div
        className="projects-content"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="content-panel">
          {/* Projects Heading */}
        <motion.h1
            className="projects-heading"
            initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
        >
            Projects
        </motion.h1>

          {/* Service Sub-heading */}
          <motion.h2
            className="service-subheading"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
           
          </motion.h2>

          {/* Main Heading */}
          <motion.h3
            className="main-heading"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Designing for brands of all<br />
            sizes, across industries and<br />
            borders
          </motion.h3>

          {/* Body Text */}
          <motion.p
            className="body-text"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Discover firsthand experiences from our clients about their journey
            with VultureLine® Agency — insights into our collaboration,
            expertise, and results delivered.
          </motion.p>

          {/* Call-to-Action Link */}
          <motion.a
            href="#"
            className="cta-link"
            initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
        >
          
          </motion.a>
      </div>
      </motion.div>

      {/* Right Section - Projects List */}
      <motion.div
        className="projects-list-section"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="projects-scroll-container">
          <div className="projects-list">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + (index * 0.1) }}
              >
                <h3 className="project-title">{project.title}</h3>
                <h4 className="project-subtitle">{project.subtitle}</h4>
                <p className="project-description">{project.description}</p>
              </motion.div>
            ))}
              </div>
        </div>
      </motion.div>

      <Object />
    </div>
  );
};

export default Projects;



