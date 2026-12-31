import React from 'react';
import { motion } from 'framer-motion';

// Scroll-triggered reveal animation
export function ScrollReveal({ children, delay = 0 }) {
  const preferReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      initial={!preferReducedMotion ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
      whileInView={!preferReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
      transition={!preferReducedMotion ? { duration: 0.6, delay } : { duration: 0 }}
      viewport={{ once: true, margin: '-50px' }}
    >
      {children}
    </motion.div>
  );
}

// Staggered container for animations
export function StaggerContainer({ children, staggerDelay = 0.1 }) {
  const preferReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: preferReducedMotion ? 0 : staggerDelay,
            delayChildren: 0,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

// Individual staggered item
export function StaggerItem({ children }) {
  const preferReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      variants={{
        hidden: !preferReducedMotion ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 },
        visible: !preferReducedMotion ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 },
      }}
      transition={!preferReducedMotion ? { duration: 0.5 } : { duration: 0 }}
    >
      {children}
    </motion.div>
  );
}

// Hover lift animation
export function HoverLift({ children, lift = 10 }) {
  const preferReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      whileHover={!preferReducedMotion ? { y: -lift } : {}}
      transition={!preferReducedMotion ? { duration: 0.3, ease: 'easeOut' } : {}}
    >
      {children}
    </motion.div>
  );
}

// Brush reveal animation (simulates a paint stroke reveal)
export function BrushReveal({ children, duration = 1 }) {
  const preferReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      initial={!preferReducedMotion ? { opacity: 0, x: -50 } : { opacity: 1, x: 0 }}
      whileInView={!preferReducedMotion ? { opacity: 1, x: 0 } : { opacity: 1, x: 0 }}
      transition={!preferReducedMotion ? { duration, ease: 'easeOut' } : { duration: 0 }}
      viewport={{ once: true }}
      style={{
        overflow: 'hidden',
      }}
    >
      {children}
    </motion.div>
  );
}

// Parallax scroll effect
export function ParallaxSection({ children, offset = 50 }) {
  const preferReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      initial={{ y: 0 }}
      whileInView={!preferReducedMotion ? { y: offset } : { y: 0 }}
      transition={!preferReducedMotion ? { duration: 0.6 } : {}}
      viewport={{ once: false }}
    >
      {children}
    </motion.div>
  );
}

// Counter animation for numbers
export function CounterAnimation({ target, duration = 2 }) {
  const preferReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (preferReducedMotion) {
      setCount(target);
      return;
    }

    const increment = target / (duration * 60);
    let currentCount = 0;
    const timer = setInterval(() => {
      currentCount += increment;
      if (currentCount >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(currentCount));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [target, duration, preferReducedMotion]);

  return <span>{count}</span>;
}
