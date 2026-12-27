import { motion, useReducedMotion } from 'motion/react';

export const MOTION_DURATION = 0.5;
export const MOTION_EASE = 'easeOut';
export const STAGGER_STEP = 0.08;
export const VIEWPORT_CONFIG = { once: true, amount: 0.2 };

const MOTION_TAGS = {
  div: motion.div,
  article: motion.article,
  section: motion.section,
  header: motion.header,
  footer: motion.footer,
  li: motion.li,
  h1: motion.h1,
  h2: motion.h2,
  p: motion.p,
  span: motion.span,
  button: motion.button,
};

/**
 * Komponen Reveal reusable berbasis Motion (motion/react).
 * Hanya menganimasikan opacity dan transform (y / scale).
 * Otomatis mematikan gerakan saat prefers-reduced-motion aktif.
 */
export function Reveal({
  as = 'div',
  mode = 'scroll',
  y = 24,
  scale = 1,
  delay = 0,
  duration = MOTION_DURATION,
  ease = MOTION_EASE,
  amount = VIEWPORT_CONFIG.amount,
  className = '',
  children,
  ...props
}) {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag = MOTION_TAGS[as] ?? motion.div;

  if (prefersReducedMotion) {
    const StaticTag = as;
    return (
      <StaticTag className={className} {...props}>
        {children}
      </StaticTag>
    );
  }

  const initial = { opacity: 0, y, scale };
  const target = { opacity: 1, y: 0, scale: 1 };
  const transition = { duration, ease, delay };

  if (mode === 'mount') {
    return (
      <MotionTag
        initial={initial}
        animate={target}
        transition={transition}
        className={className}
        {...props}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount }}
      transition={transition}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
