import { motion, useReducedMotion } from "motion/react";

function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.6,
  className = "",
}) {
  const shouldReduceMotion = useReducedMotion();

  const animationDirection = {
    left: { x: -28, y: 0 },
    right: { x: 28, y: 0 },
    up: { x: 0, y: 20 },
    down: { x: 0, y: -20 },
  };

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? { opacity: 1, x: 0, y: 0 }
          : {
              opacity: 0,
              ...animationDirection[direction],
            }
      }
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
