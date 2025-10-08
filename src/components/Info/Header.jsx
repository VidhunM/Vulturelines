import React from 'react';
import { motion } from 'framer-motion';

export const Header = ({ title, description, children }) => {
  const resolvedTitle = title || children;
  return (
    <div>
      <motion.h1
        initial={{ y: 14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {resolvedTitle}
      </motion.h1>
      {description ? (
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {description}
        </motion.p>
      ) : null}
    </div>
  );
};

export default Header;

