import { Variants } from 'framer-motion';

export const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.83, 0, 0.17, 1];

export const fadeUp: Variants = {
  initial: { y: 40, opacity: 0 },
  animate: { y: 0, opacity: 1, transition: { duration: 0.7, ease: EASE_OUT_EXPO } },
  exit: { y: -20, opacity: 0, transition: { duration: 0.3 } },
};

export const clipLeft: Variants = {
  initial: { clipPath: 'inset(0 100% 0 0)' },
  animate: { clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.9, ease: EASE_OUT_EXPO } },
};

export const clipRight: Variants = {
  initial: { clipPath: 'inset(0 0 0 100%)' },
  animate: { clipPath: 'inset(0 0 0 0%)', transition: { duration: 0.9, ease: EASE_OUT_EXPO } },
};

export const clipUp: Variants = {
  initial: { clipPath: 'inset(100% 0 0 0)' },
  animate: { clipPath: 'inset(0% 0 0 0)', transition: { duration: 0.7, ease: EASE_OUT_EXPO } },
};

export const stagger: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export const staggerFast: Variants = {
  initial: {},
  animate: { transition: { staggerChildren: 0.05 } },
};

export const scaleIn: Variants = {
  initial: { scale: 0.85, opacity: 0 },
  animate: { scale: 1, opacity: 1, transition: { duration: 0.5, ease: EASE_OUT_EXPO } },
};

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.3 } },
};

export const drawerSlide: Variants = {
  initial: { x: '100%' },
  animate: { x: '0%', transition: { duration: 0.5, ease: EASE_OUT_EXPO } },
  exit: { x: '100%', transition: { duration: 0.35, ease: EASE_IN_OUT } },
};
