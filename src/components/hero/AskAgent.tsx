"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Check, LoaderCircle } from "lucide-react";
import type { AgentQuestion } from "@/data/agent";
import { trackSpotlight } from "../ui/spotlight";

type Labels = {
  title: string;
  subtitle: string;
  you: string;
  goTo: string;
  pick: string;
};

type Phase = "idle" | "asked" | "tool" | "answering" | "done";

const EASE = [0.23, 1, 0.32, 1] as const;

// Destaca o título da seção como uma caneta marca-texto. O CSS está em globals.css ([data-agent-mark]).
function markSection(id: string, reduced: boolean) {
  const section = document.getElementById(id);
  if (!section) return;
  section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  const heading = section.querySelector<HTMLElement>("h2");
  if (!heading) return;
  heading.setAttribute("tabindex", "-1");
  heading.focus({ preventScroll: true });
  heading.removeAttribute("data-agent-mark");
  window.setTimeout(() => heading.setAttribute("data-agent-mark", ""), reduced ? 0 : 450);
  window.setTimeout(() => heading.removeAttribute("data-agent-mark"), reduced ? 2500 : 3200);
}

// Um agente de verdade em miniatura: a pessoa escolhe a pergunta, ele chama uma ferramenta
// sobre os dados do site, responde e, se pedirem, leva até a seção com uma segunda chamada.
export default function AskAgent({ questions, labels }: { questions: AgentQuestion[]; labels: Labels }) {
  const reduced = useReducedMotion() ?? false;
  const [current, setCurrent] = useState<AgentQuestion | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [typed, setTyped] = useState(0);
  const [navigated, setNavigated] = useState(false);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const ask = useCallback(
    (q: AgentQuestion, instant: boolean) => {
      clearTimers();
      setCurrent(q);
      setNavigated(false);
      if (instant) {
        setPhase("done");
        setTyped(q.answer.length);
        return;
      }
      setTyped(0);
      setPhase("asked");
      const later = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
      later(250, () => setPhase("tool"));
      later(900, () => setPhase("answering"));
      // Digita a resposta em passos curtos; cada passo é um timeout para poder ser interrompido
      const steps = Math.ceil(q.answer.length / 3);
      for (let i = 1; i <= steps; i++) {
        later(900 + i * 16, () => setTyped(Math.min(q.answer.length, i * 3)));
      }
      later(900 + steps * 16 + 20, () => setPhase("done"));
    },
    []
  );

  // Primeira pergunta roda sozinha, logo depois da abertura do nome, para quem chega ver o agente trabalhando
  useEffect(() => {
    const start = window.setTimeout(() => ask(questions[0], reduced), reduced ? 0 : 2400);
    return () => {
      window.clearTimeout(start);
      clearTimers();
    };
  }, [ask, questions, reduced]);

  const answering = phase === "answering" || phase === "done";
  const toolDone = phase !== "asked" && phase !== "tool" && phase !== "idle";

  function goToSection() {
    if (!current) return;
    setNavigated(true);
    markSection(current.section, reduced);
  }

  return (
    <div
      onMouseMove={trackSpotlight}
      className="card spotlight overflow-hidden shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] ring-1 ring-accent/10"
    >
      <div className="flex items-center gap-3 px-5 pt-5">
        <span
          aria-hidden
          className="relative grid place-items-center w-9 h-9 rounded-full bg-accent-soft text-accent text-sm font-semibold"
        >
          AP
          <span className="absolute -right-0.5 -bottom-0.5 w-2.5 h-2.5 rounded-full bg-teal ring-2 ring-surface" />
        </span>
        <div className="min-w-0">
          <p className="font-medium text-fg leading-tight">{labels.title}</p>
          <p className="text-sm text-subtle leading-snug">{labels.subtitle}</p>
        </div>
      </div>

      <div className="px-5 py-5 min-h-[16.5rem] text-[0.9375rem] leading-relaxed" aria-live="polite" aria-atomic="true">
        {current && (
          <div key={current.id} className="space-y-3">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-surface-2 px-3.5 py-2 text-fg"
            >
              <span className="sr-only">{labels.you}: </span>
              {current.question}
            </motion.p>

            {phase !== "asked" && (
              <motion.p
                initial={reduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
                className="flex w-fit max-w-full items-center gap-2 rounded-md border border-line bg-bg/60 px-2.5 py-1 font-mono text-xs text-muted"
              >
                {toolDone ? (
                  <Check aria-hidden className="w-3.5 h-3.5 shrink-0 text-teal" />
                ) : (
                  <LoaderCircle aria-hidden className="w-3.5 h-3.5 shrink-0 animate-spin" />
                )}
                <span className="truncate">{current.tool}</span>
              </motion.p>
            )}

            {answering && (
              <p className="text-fg">
                {/* Leitor de tela recebe a resposta inteira só quando ela termina */}
                <span aria-hidden={phase !== "done"}>{current.answer.slice(0, typed)}</span>
                {phase === "answering" && (
                  <span aria-hidden className="inline-block w-[2px] h-4 -mb-0.5 ml-0.5 bg-accent animate-blink-caret" />
                )}
              </p>
            )}

            {phase === "done" && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pt-1">
                <button
                  type="button"
                  onClick={goToSection}
                  className="btn btn-ghost h-8 px-3 text-sm"
                >
                  {labels.goTo}
                  <ArrowDownRight aria-hidden className="w-3.5 h-3.5" />
                </button>
                {navigated && (
                  <span className="flex items-center gap-1.5 font-mono text-xs text-subtle">
                    <Check aria-hidden className="w-3.5 h-3.5 text-teal" />
                    {`scroll_to("#${current.section}")`}
                  </span>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="border-t border-line px-5 py-4">
        <p className="text-xs text-subtle mb-2.5">{labels.pick}</p>
        <ul className="flex flex-wrap gap-2">
          {questions.map((q) => {
            const active = current?.id === q.id;
            return (
              <li key={q.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => ask(q, reduced)}
                  className={`chip ${active ? "chip-on" : ""}`}
                >
                  {q.question}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
