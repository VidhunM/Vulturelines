import React from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

const gradientsByPath = {
  '/': 'radial-gradient(60% 80% at 20% 20%, rgba(38,84,124,0.35) 0%, rgba(10,14,26,0) 60%), radial-gradient(70% 70% at 80% 70%, rgba(157,92,54,0.28) 0%, rgba(10,14,26,0) 60%), linear-gradient(180deg, #0a0e1a 0%, #0a0e1a 100%)',
  '/projects': 'radial-gradient(60% 80% at 20% 20%, rgba(66,139,202,0.35) 0%, rgba(10,14,26,0) 60%), radial-gradient(70% 70% at 80% 70%, rgba(124,58,237,0.25) 0%, rgba(10,14,26,0) 60%), linear-gradient(180deg, #0a0e1a 0%, #0a0e1a 100%)',
  'projects-detail': 'radial-gradient(60% 80% at 20% 20%, rgba(20,184,166,0.28) 0%, rgba(10,14,26,0) 60%), radial-gradient(70% 70% at 80% 70%, rgba(99,102,241,0.30) 0%, rgba(10,14,26,0) 60%), linear-gradient(180deg, #070a14 0%, #070a14 100%)',
  '/service': 'radial-gradient(60% 80% at 20% 20%, rgba(34,197,94,0.28) 0%, rgba(10,14,26,0) 60%), radial-gradient(70% 70% at 80% 70%, rgba(37,99,235,0.25) 0%, rgba(10,14,26,0) 60%), linear-gradient(180deg, #0a0e1a 0%, #0a0e1a 100%)',
  '/about': 'radial-gradient(60% 80% at 20% 20%, rgba(234,179,8,0.25) 0%, rgba(10,14,26,0) 60%), radial-gradient(70% 70% at 80% 70%, rgba(244,63,94,0.22) 0%, rgba(10,14,26,0) 60%), linear-gradient(180deg, #0a0e1a 0%, #0a0e1a 100%)',
  '/contact': 'radial-gradient(60% 80% at 20% 20%, rgba(14,165,233,0.30) 0%, rgba(10,14,26,0) 60%), radial-gradient(70% 70% at 80% 70%, rgba(236,72,153,0.22) 0%, rgba(10,14,26,0) 60%), linear-gradient(180deg, #0a0e1a 0%, #0a0e1a 100%)',
  '/footer': 'radial-gradient(60% 80% at 20% 20%, rgba(99,102,241,0.30) 0%, rgba(10,14,26,0) 60%), radial-gradient(70% 70% at 80% 70%, rgba(20,184,166,0.22) 0%, rgba(10,14,26,0) 60%), linear-gradient(180deg, #0a0e1a 0%, #0a0e1a 100%)',
};

export const RouteBackground = () => {
  const location = useLocation();
  const path = location.pathname;
  const isProjectDetail = path.startsWith('/projects/') && path !== '/projects';
  const mapKey = isProjectDetail ? 'projects-detail' : path;
  const background = gradientsByPath[mapKey] || gradientsByPath['/'];

  return (
    <div className="route-bg" aria-hidden="true">
      <AnimatePresence mode="wait">
        <motion.div
          key={mapKey}
          className="route-bg__layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          style={{ backgroundImage: background }}
        />
        {isProjectDetail ? (
          <motion.div
            key={`${mapKey}-lines`}
            className="route-bg__lines"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : null}
      </AnimatePresence>
      <div className="route-bg__noise" />
    </div>
  );
};

export default RouteBackground;


