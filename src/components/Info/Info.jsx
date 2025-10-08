import React from 'react';
import { motion } from 'framer-motion';
import Color from './Color';
import { Desc } from './Desc';
import { Price } from './Price';
import { Header } from './Header';
import './Info.css';

export const Info = ({ title, description, showColor = true, showPrice = false, priceText }) => {
  return (
    <div className="left__sidebar">
      <Header title={title || 'Vulture Lines'} description={description} />
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
      >
        <Desc>
          {description || ' Custom software solutions that are scalable, secure, and designed to grow with your business.'}
        </Desc>
      </motion.div>
      {showColor ? (
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <Color />
        </motion.div>
      ) : null}
      {showPrice ? (
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        >
          <Price>{priceText}</Price>
        </motion.div>
      ) : null}
    </div>
  );
};


