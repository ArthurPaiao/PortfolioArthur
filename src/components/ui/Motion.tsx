"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { trackSpotlight } from "./spotlight";

const ease = [0.23, 1, 0.32, 1] as const;

// Card com o brilho que segue o cursor (.spotlight em globals.css)
export function SpotlightCard({ className = "", children }: { className?: string; children: ReactNode }) {
  return (
    <article onMouseMove={trackSpotlight} className={`spotlight ${className}`}>
      {children}
    </article>
  );
}

// Imagem que se revela de cima para baixo na primeira vez que aparece na tela
export function ClipReveal({ className = "", children }: { className?: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, ease }}
    >
      {children}
    </motion.div>
  );
}

// Entrada curta (sobe e aparece) ao rolar até o bloco; delay opcional para escalonar
export function Rise({ className = "", delay = 0, children }: { className?: string; delay?: number; children: ReactNode }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.5, ease, delay }}
    >
      {children}
    </motion.div>
  );
}
