import React from 'react';
import { motion } from 'framer-motion';

export const PageTransition = ({ children, dir = 1 }) => {
  return (
    <motion.div
      className="route-content"
      initial={{ opacity: 0, filter: 'blur(4px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, filter: 'blur(4px)' }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;


