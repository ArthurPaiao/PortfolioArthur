"use client";

import { useEffect, useRef } from "react";

// O nome desenhado como saída de um LLM: cada célula é um "token" que passa por alguns
// candidatos (amostragem) antes de fixar, numa varredura da esquerda para a direita com
// um cursor na frente. Passar o mouse faz as células perto do cursor serem amostradas de novo.
// Tudo em um <canvas>; o nome de verdade fica no <h1> do Hero, para leitores de tela e buscadores.

type Props = {
  /** Texto do nome; "\n" separa linhas. Em telas estreitas usa `narrow`. */
  wide: string;
  narrow: string;
  /** Linha de "prompt" digitada antes do nome */
  prompt: string;
  /** Unidade do contador ("tokens") e idioma para formatar o número */
  unit: string;
  locale: string;
};

type Cell = {
  x: number;
  y: number;
  char: string;
  color: 0 | 1 | 2; // 0 papel, 1 brasa, 2 verde-água
  t0: number; // quando começa a ser amostrada (s)
  faint: boolean; // célula de fundo, fora das letras
  resample: number; // instante (ms) em que o mouse pediu nova amostragem; 0 = nunca
};

const VOCAB = "01{}[]<>/=+*#λΣ∂→aeiourstnlkmApxyz:;$%&?!".split("");
const SAMPLE = 0.32; // segundos que cada célula passa "sorteando"
const SWEEP = 1.5; // duração da varredura
const PROMPT_TIME = 0.55; // tempo para digitar o prompt
const RESAMPLE_MS = 420;

const pick = () => VOCAB[(Math.random() * VOCAB.length) | 0];

export default function TokenName({ wide, narrow, prompt, unit, locale }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const promptRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const promptEl = promptRef.current;
    const counterEl = counterRef.current;
    if (!canvas || !promptEl || !counterEl) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const fmt = new Intl.NumberFormat(locale);
    const counter = (n: number) => `${fmt.format(n)} ${unit}`;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let cells: Cell[] = [];
    let letterCount = 0;
    let cellSize = 10;
    let width = 0;
    let height = 0;
    let colors: [string, string, string, string] = ["#f6efe3", "#ff8a4c", "#5eead4", "#a1937d"];
    let monoFamily = "monospace";
    let start = performance.now();
    let finished = reduced;
    let raf = 0;
    let pointer: { x: number; y: number } | null = null;

    const readStyle = () => {
      const cs = getComputedStyle(canvas);
      const v = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback;
      colors = [v("--fg", colors[0]), v("--accent", colors[1]), v("--teal", colors[2]), v("--subtle", colors[3])];
      monoFamily = v("--font-geist-mono", "monospace");
      // Sans pesada rasteriza mais legível que a serifada em grade de caracteres
      return v("--font-geist-sans", "system-ui");
    };

    // Rasteriza o texto num canvas fora da tela e marca as células que caem dentro das letras
    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const display = readStyle();
      const lines = (height / width > 0.33 ? narrow : wide).split("\n");
      cellSize = width < 640 ? 6 : width < 1024 ? 7 : 8;

      const off = document.createElement("canvas");
      off.width = width;
      off.height = height;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      const weight = 800;
      // Ajusta o tamanho pela caixa real das letras (maiúsculas e o til do Ã), na largura e na altura
      o.font = `${weight} 100px ${display}`;
      const metrics = lines.map((l) => o.measureText(l));
      const widest = Math.max(...metrics.map((m) => m.width));
      const asc = Math.max(...metrics.map((m) => m.actualBoundingBoxAscent));
      const desc = Math.max(...metrics.map((m) => m.actualBoundingBoxDescent));
      const gap = 0.12; // espaço entre linhas, em fração do tamanho
      const blockH = (lines.length * (asc + desc)) / 100 + (lines.length - 1) * gap;
      const size = Math.min((width * 0.98 * 100) / widest, (height * 0.94) / blockH);
      o.font = `${weight} ${size}px ${display}`;
      o.textBaseline = "alphabetic";
      o.fillStyle = "#fff";
      const lineStep = ((asc + desc) / 100 + gap) * size;
      const top = (height - blockH * size) / 2;
      lines.forEach((line, i) => o.fillText(line, 0, top + (asc / 100) * size + lineStep * i));
      const data = o.getImageData(0, 0, width, height).data;

      cells = [];
      letterCount = 0;
      for (let y = cellSize / 2; y < height; y += cellSize) {
        for (let x = cellSize / 2; x < width; x += cellSize) {
          const alpha = data[((y | 0) * width + (x | 0)) * 4 + 3];
          const inside = alpha > 100;
          if (!inside && Math.random() > 0.025) continue;
          if (inside) letterCount++;
          const r = Math.random();
          cells.push({
            x,
            y,
            char: pick(),
            color: inside ? (r < 0.13 ? 1 : r < 0.2 ? 2 : 0) : 0,
            t0: PROMPT_TIME + (x / width) * SWEEP + (y / height) * 0.18 + Math.random() * 0.22,
            faint: !inside,
            resample: 0,
          });
        }
      }
    };

    const total = PROMPT_TIME + SWEEP + 0.18 + 0.22 + SAMPLE;

    const draw = (now: number) => {
      const t = finished ? Infinity : (now - start) / 1000;
      ctx.clearRect(0, 0, width, height);
      ctx.font = `600 ${cellSize * 1.12}px ${monoFamily}`;
      const tile = cellSize - 1;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      let locked = 0;
      let active = false;

      for (const c of cells) {
        if (t < c.t0) continue;
        const p = Math.min(1, (t - c.t0) / SAMPLE);
        const resampling = c.resample > 0 && now - c.resample < RESAMPLE_MS;
        if (c.resample > 0 && !resampling) c.resample = 0;
        if (p < 1 || resampling) {
          active = true;
          // Ainda amostrando: troca de caractere, cor apagada, desce até o lugar
          const k = resampling ? (now - c.resample) / RESAMPLE_MS : p;
          ctx.globalAlpha = c.faint ? 0.12 : 0.35 + 0.5 * k;
          ctx.fillStyle = colors[3];
          ctx.fillText(pick(), c.x, c.y - (1 - k) * cellSize * 0.5);
          if (resampling && k > 0.9) c.char = pick();
          continue;
        }
        if (!c.faint) {
          locked++;
          // Ladrilho apagado atrás de cada token: dá corpo à letra sem perder a textura
          ctx.globalAlpha = 0.09;
          ctx.fillStyle = colors[c.color === 0 ? 0 : c.color];
          ctx.fillRect(c.x - tile / 2, c.y - tile / 2, tile, tile);
        }
        ctx.globalAlpha = c.faint ? 0.14 : 1;
        ctx.fillStyle = c.faint ? colors[3] : colors[c.color];
        ctx.fillText(c.char, c.x, c.y);
      }
      ctx.globalAlpha = 1;

      // Cursor de streaming na frente da varredura
      if (!finished) {
        const front = ((t - PROMPT_TIME) / SWEEP) * width;
        if (t > PROMPT_TIME && front < width + cellSize) {
          ctx.fillStyle = colors[1];
          ctx.fillRect(Math.min(front, width - cellSize * 0.6), 0, Math.max(2, cellSize * 0.6), height);
        }
        // Prompt digitado
        const chars = Math.min(prompt.length, Math.floor((t / PROMPT_TIME) * prompt.length));
        promptEl.textContent = prompt.slice(0, chars);
      }
      counterEl.textContent = counter(finished ? letterCount : locked);

      if (!finished && t >= total) {
        finished = true;
        promptEl.textContent = prompt;
        counterEl.textContent = counter(letterCount);
      }
      return active || !finished;
    };

    const loop = (now: number) => {
      raf = 0;
      if (draw(now)) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    // Clique, rolagem ou tecla pula a abertura
    const skip = () => {
      if (finished) return;
      finished = true;
      promptEl.textContent = prompt;
      kick();
    };

    const onMove = (e: PointerEvent) => {
      if (!finished) return;
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      const now = performance.now();
      const r2 = 44 * 44;
      for (const c of cells) {
        const dx = c.x - pointer.x;
        const dy = c.y - pointer.y;
        if (dx * dx + dy * dy < r2 && c.resample === 0) c.resample = now - Math.random() * 120;
      }
      kick();
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        kick();
      }, 150);
    };

    // Tema trocado: relê as cores
    const themeObserver = new MutationObserver(() => {
      readStyle();
      kick();
    });

    let cancelled = false;
    // Fontes só baixam quando algo as usa; pede as duas antes de rasterizar o nome
    readStyle();
    const display = getComputedStyle(canvas).getPropertyValue("--font-geist-sans").trim() || "system-ui";
    Promise.all([document.fonts.load(`900 100px ${display}`), document.fonts.load(`500 12px ${monoFamily}`)])
      .catch(() => undefined)
      .then(() => document.fonts.ready)
      .then(() => {
        if (cancelled) return;
        build();
        start = performance.now();
        if (reduced) promptEl.textContent = prompt;
        kick();
      });

    window.addEventListener("resize", onResize);
    window.addEventListener("pointerdown", skip, { once: true });
    window.addEventListener("wheel", skip, { once: true, passive: true });
    window.addEventListener("touchmove", skip, { once: true, passive: true });
    window.addEventListener("keydown", skip, { once: true });
    if (finePointer && !reduced) canvas.addEventListener("pointermove", onMove);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
      window.removeEventListener("keydown", skip);
      canvas.removeEventListener("pointermove", onMove);
      themeObserver.disconnect();
    };
  }, [wide, narrow, prompt, unit, locale]);

  return (
    <div aria-hidden className="select-none">
      <p className="font-mono text-sm text-subtle h-5">
        <span className="text-accent">&gt; </span>
        <span ref={promptRef} />
        <span className="inline-block w-2 h-4 -mb-0.5 ml-1 bg-accent animate-blink-caret" />
      </p>
      <canvas ref={canvasRef} className="mt-4 block w-full aspect-[2.2/1] lg:aspect-[7/1]" />
      <p className="mt-2 text-right font-mono text-xs text-subtle">
        <span ref={counterRef} />
      </p>
    </div>
  );
}
