"use client";

import { motion, useScroll, useSpring } from "framer-motion";

// Linha fina no topo que acompanha a rolagem da página
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-0.5 z-[60] origin-left bg-accent"
    />
  );
}
