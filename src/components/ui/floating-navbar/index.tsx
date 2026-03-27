'use client';
import React, { useState, ReactNode } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from 'framer-motion';

export interface FloatingNavProps {
  wrapClassName?: string;
  children?: ReactNode;
}

export const FloatingNavbar = (props: FloatingNavProps) => {
  const { wrapClassName, children } = props;
  const [visible, setVisible] = useState(true);
  const { scrollYProgress } = useScroll();

  useMotionValueEvent(scrollYProgress, 'change', current => {
    if (typeof current === 'number') {
      const direction = current! - scrollYProgress.getPrevious()!;
      setVisible(direction < 0);
    }
  });

  return (
    <AnimatePresence mode='wait'>
      <motion.div
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.3,
        }}
        className={wrapClassName}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
