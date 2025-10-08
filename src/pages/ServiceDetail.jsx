import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Body.css';
import { getServiceBySlug, services } from './servicesData';

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // Show/hide scroll button based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setShowScrollTop(scrollTop > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!service) {
    return (
      <div className="sidebar hero--left">
        <div className="hero__panel hero__panel--solid service__panel">
          <p>Service not found.</p>
          <Link to="/service">Back to Services</Link>
        </div>
      </div>
    );
  }

  const related = services.filter((s) => s.slug !== slug).slice(0, 4);

  const getSections = () => {
    switch (slug) {
      case 'artificial-intelligence':
        return [
          {
            icon: '🤖',
            title: 'Machine Learning Solutions',
            desc: 'Custom ML models and algorithms to automate business processes and improve decision-making.',
            tags: ['Machine Learning', 'Deep Learning', 'Neural Networks', 'Predictive Analytics'],
          },
          {
            icon: '🧠',
            title: 'Natural Language Processing',
            desc: 'AI-powered text analysis, chatbots, and language understanding for enhanced customer experience.',
            tags: ['NLP', 'Chatbots', 'Text Analysis', 'Sentiment Analysis'],
          },
          {
            icon: '👁️',
            title: 'Computer Vision',
            desc: 'Image and video analysis solutions for automation, quality control, and security applications.',
            tags: ['Image Recognition', 'Object Detection', 'Video Analysis', 'Quality Control'],
          },
        ];
      case 'drone-technology':
        return [
          { icon: '🚁', title: 'Aerial Photography', desc: 'Professional drone photography and videography for real estate, events, and marketing.', tags: ['Aerial Shots', 'Real Estate', 'Events', 'Marketing'] },
          { icon: '🔍', title: 'Surveillance & Monitoring', desc: 'Advanced drone surveillance systems for security, infrastructure monitoring, and inspection.', tags: ['Security', 'Infrastructure', 'Inspection', 'Monitoring'] },
          { icon: '📦', title: 'Delivery Solutions', desc: 'Autonomous drone delivery systems for last-mile logistics and emergency supplies.', tags: ['Autonomous', 'Delivery', 'Logistics', 'Emergency'] },
        ];
      case 'iot-development':
        return [
          { icon: '🏠', title: 'Smart Home Solutions', desc: 'Connected home devices and automation systems for enhanced living experiences.', tags: ['Smart Home', 'Automation', 'Connected Devices', 'Home Security'] },
          { icon: '🏭', title: 'Industrial IoT', desc: 'Industrial sensors and monitoring systems for manufacturing and production optimization.', tags: ['Industrial Sensors', 'Manufacturing', 'Production', 'Monitoring'] },
          { icon: '🌡️', title: 'Environmental Monitoring', desc: 'IoT sensors for air quality, temperature, humidity, and environmental data collection.', tags: ['Environmental', 'Sensors', 'Data Collection', 'Air Quality'] },
        ];
      case 'application-development':
        return [
          { icon: '📱', title: 'Mobile App Development', desc: 'Native and cross-platform mobile applications for iOS and Android platforms.', tags: ['iOS', 'Android', 'Cross-platform', 'Native Apps'] },
          { icon: '💻', title: 'Web Application Development', desc: 'Custom web applications with modern frameworks and responsive design.', tags: ['Web Apps', 'Responsive', 'Modern Frameworks', 'Custom Solutions'] },
          { icon: '☁️', title: 'Cloud Integration', desc: 'Cloud-based applications with scalable architecture and seamless integration.', tags: ['Cloud Computing', 'Scalable', 'Integration', 'Architecture'] },
        ];
      default:
        return [];
    }
  };
  const sections = getSections();

  return (
    <div className="sidebar hero--left">
      <div className="hero__title">
        <motion.h1
          className="hero__line accent"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {service.title}
        </motion.h1>
      </div>
      

	  <div style={{ marginTop: 40 }}>
		<p style={{ margin: '0 0 20px 0', fontSize: 14, opacity: 0.9, maxWidth: 700 }}>{service.excerpt}</p>
		
		{/* Service-specific content below heading */}
		<div style={{ marginBottom: 30 }}>
		  {slug === 'artificial-intelligence' && (
		    <div style={{ marginBottom: 16 }}>
		      <h3 style={{ marginBottom: 12, fontSize: 18, fontWeight: 600 }}>Why Choose Our AI Solutions?</h3>
		      <p style={{ marginBottom: 12, lineHeight: 1.5, opacity: 0.9, fontSize: 14 }}>
		        Our artificial intelligence services leverage cutting-edge machine learning algorithms and neural networks to transform your business operations. We specialize in creating intelligent systems that can analyze complex data patterns, automate decision-making processes, and provide predictive insights that drive growth.
		      </p>
		      <p style={{ lineHeight: 1.5, opacity: 0.9, fontSize: 14 }}>
		        From natural language processing for customer service automation to computer vision for quality control, our AI solutions are designed to integrate seamlessly with your existing infrastructure while delivering measurable results.
		      </p>
		    </div>
		  )}
		  
		  {slug === 'drone-technology' && (
		    <div style={{ marginBottom: 16 }}>
		      <h3 style={{ marginBottom: 12, fontSize: 18, fontWeight: 600 }}>WE'RE VULTURE LINES</h3>
		      <p style={{ marginBottom: 12, lineHeight: 1.5, opacity: 0.9, fontSize: 14 }}>
		        VULTURE LINES is an innovative drone technology company that manufactures and services drones for diverse industries, including agriculture, inspection, and surveying. We focus on AI and 5G-based product development for future markets.
		      </p>
		      <p style={{ marginBottom: 12, lineHeight: 1.5, opacity: 0.9, fontSize: 14 }}>
		        Our cutting-edge AX-AI 5G/4G Remote Link module improves drone communications and fleet management, optimized for long-range logistics and healthcare delivery services. The VULTURE LINES Cloud Intelligence System complements our advanced solutions.
		      </p>
		      <p style={{ lineHeight: 1.5, opacity: 0.9, fontSize: 14 }}>
		        With cutting-edge drone technology, we help businesses capture stunning aerial footage, monitor infrastructure, conduct inspections, and revolutionize last-mile delivery with autonomous systems.
		      </p>
		    </div>
		  )}
		  
		  {slug === 'iot-development' && (
		    <div style={{ marginBottom: 16 }}>
		      <h3 style={{ marginBottom: 12, fontSize: 18, fontWeight: 600 }}>Smart Connected Solutions</h3>
		      <p style={{ marginBottom: 12, lineHeight: 1.5, opacity: 0.9, fontSize: 14 }}>
		        Our IoT development services create intelligent, connected ecosystems that transform how businesses operate. We design and implement smart home solutions, industrial IoT systems, and environmental monitoring networks.
		      </p>
		      <p style={{ lineHeight: 1.5, opacity: 0.9, fontSize: 14 }}>
		        From smart home automation to industrial sensor networks, our IoT solutions enable real-time data collection, remote monitoring, and automated control systems that improve efficiency and reduce operational costs.
		      </p>
		    </div>
		  )}
		  
		  {slug === 'application-development' && (
		    <div style={{ marginBottom: 16 }}>
		      <h3 style={{ marginBottom: 12, fontSize: 18, fontWeight: 600 }}>Custom Application Development</h3>
		      <p style={{ marginBottom: 12, lineHeight: 1.5, opacity: 0.9, fontSize: 14 }}>
		        We develop custom mobile and web applications tailored to your specific business needs. Our applications are built with modern frameworks, responsive design, and scalable cloud architecture.
		      </p>
		      <p style={{ lineHeight: 1.5, opacity: 0.9, fontSize: 14 }}>
		        From native iOS and Android apps to cross-platform solutions and web applications, we create user-friendly interfaces with robust backend systems that integrate seamlessly with your existing infrastructure.
		      </p>
		    </div>
		  )}
		</div>
		<div style={{
		  display: 'grid',
		  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
		  gap: 16,
		  marginTop: 8
		}} className="service-cards-grid">
		  {sections.map((item) => (
			<div key={item.title} style={{ border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, padding: 16 }}>
			  <div style={{ fontSize: 18, marginBottom: 8 }}>
				<span style={{ marginRight: 6 }}>{item.icon}</span>
				<strong>{item.title}</strong>
			  </div>
			  <p style={{ margin: '0 0 12px 0', opacity: 0.95, fontSize: 13, lineHeight: 1.4 }}>{item.desc}</p>
			  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
				{item.tags.map((t) => (
				  <span key={t} style={{
					fontSize: 10,
					padding: '4px 8px',
					borderRadius: 999,
					border: '1px solid rgba(255,255,255,0.16)'
				  }}>{t}</span>
				))}
			  </div>
			</div>
		  ))}
		</div>
		<div style={{ marginTop: 24 }}>
		  <Link to="/service">← Back to Services</Link>
		</div>
		
		{/* Scroll to Top Button */}
		{showScrollTop && (
		  <motion.button
		    className="scroll-to-top-btn"
		    onClick={scrollToTop}
		    initial={{ opacity: 0, scale: 0.8 }}
		    animate={{ opacity: 1, scale: 1 }}
		    exit={{ opacity: 0, scale: 0.8 }}
		    whileHover={{ scale: 1.1 }}
		    whileTap={{ scale: 0.9 }}
		    style={{
		      position: 'fixed',
		      bottom: '20px',
		      right: '20px',
		      width: '40px',
		      height: '40px',
		      borderRadius: '50%',
		      background: 'linear-gradient(135deg, #ff6a2b, #ff8a3d)',
		      border: 'none',
		      color: 'white',
		      fontSize: '16px',
		      cursor: 'pointer',
		      zIndex: 1000,
		      boxShadow: '0 4px 12px rgba(255, 106, 43, 0.3)',
		      display: 'flex',
		      alignItems: 'center',
		      justifyContent: 'center'
		    }}
		  >
		    ↑
		  </motion.button>
		)}
		</div>
    </div>
  );
};

export default ServiceDetail;


