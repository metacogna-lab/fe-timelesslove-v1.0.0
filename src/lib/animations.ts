/**
 * Shared Motion animation presets for consistent animations across the app.
 * Use with the motion library: import { motion } from 'motion/react'
 */

// Fade in with upward movement - great for cards and content
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3, ease: 'easeOut' }
};

// Scale in - good for modals and popovers
export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
  transition: { type: 'spring', stiffness: 300, damping: 25 }
};

// Fade only - subtle appearance
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.2 }
};

// Slide in from right - for sidebars and panels
export const slideInRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
  transition: { duration: 0.3, ease: 'easeOut' }
};

// Container for staggered children
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  }
};

// Child item for stagger effect
export const staggerItem = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3 }
};

// Hover lift effect for interactive cards
export const hoverLift = {
  whileHover: { y: -4, transition: { duration: 0.2 } },
  whileTap: { y: 0, scale: 0.98 }
};

// Spring animation config for bouncy interactions
export const springConfig = {
  type: 'spring',
  stiffness: 400,
  damping: 17
};

// Pop animation for likes and reactions
export const popIn = {
  initial: { scale: 0 },
  animate: { scale: 1 },
  transition: { type: 'spring', stiffness: 500, damping: 15 }
};

// Pulse animation for notifications
export const pulse = {
  animate: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 0.3,
      repeat: 2
    }
  }
};
