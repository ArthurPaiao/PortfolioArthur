import type { MouseEvent } from "react";

// Atualiza a posição do brilho de .spotlight (globals.css) conforme o cursor anda dentro do elemento.
// Mexe só em variáveis CSS, sem estado do React, então não re-renderiza nada.
export function trackSpotlight(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--x", `${e.clientX - rect.left}px`);
  el.style.setProperty("--y", `${e.clientY - rect.top}px`);
}
