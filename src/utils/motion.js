export const easeCinematic = [0.22, 1, 0.36, 1];

export const fadeUpVariant = (delay = 0, duration = 0.7) => ({
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration,
      delay,
      ease: easeCinematic,
    },
  },
});

export const maskRevealVariant = (delay = 0, duration = 0.75) => ({
  hidden: { opacity: 0, y: "100%" },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration,
      delay,
      ease: easeCinematic,
    },
  },
});

export const slideSideVariant = (direction = "left", delay = 0, duration = 0.75) => ({
  hidden: {
    opacity: 0,
    x: direction === "left" ? -32 : 32,
  },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration,
      delay,
      ease: easeCinematic,
    },
  },
});

export const scaleBlurVariant = (delay = 0, duration = 0.75) => ({
  hidden: { opacity: 0, scale: 0.95, filter: "blur(6px)" },
  show: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration,
      delay,
      ease: easeCinematic,
    },
  },
});

export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0.05) => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});
