/* =============================
   BASIC ENTRANCES
============================= */

export const fadeUp = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.4, ease: "easeOut" },
  },
};

export const fadeDown = {
  hidden: { opacity: 0, y: -50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.4, ease: "easeOut" },
  },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.4, ease: "easeOut" },
  },
};

export const fadeRight = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.4, ease: "easeOut" },
  },
};

/* =============================
   ROTATED SHAPES (Nicepage style)
============================= */

export const rotateInLeft = {
  hidden: {
    opacity: 0,
    x: -60,
    rotate: -8,
  },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 1.6, ease: "easeOut" },
  },
};

export const rotateInRight = {
  hidden: {
    opacity: 0,
    x: 60,
    rotate: 8,
  },
  visible: {
    opacity: 1,
    x: 0,
    rotate: 0,
    transition: { duration: 1.6, ease: "easeOut" },
  },
};

/* =============================
   SCALE SETTLE (Images)
============================= */

export const scaleIn = {
  hidden: {
    opacity: 0,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.5, ease: "easeOut" },
  },
};

/* =============================
   FLIP ILLUSION (Headings / slabs)
============================= */

export const flipInX = {
  hidden: {
    opacity: 0,
    rotateX: 15,
    transformPerspective: 1000,
  },
  visible: {
    opacity: 1,
    rotateX: 0,
    transition: { duration: 1.6, ease: "easeOut" },
  },
};
