"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";

type Labels = {
  title: string;
  file: string;
  user: string;
  tool: string;
  agent: string;
  question: string;
  answer: string;
  note: string;
  replay: string;
};

const TOOL_CALL = 'get_product({"name": "Crafter HT-100"})';

// Linha do log: rótulo fixo à esquerda, conteúdo à direita
function Row({ label, tone, children }: { label: string; tone: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
      className="grid grid-cols-[5.5rem_1fr] gap-3"
    >
      <span className={`select-none ${tone}`}>{label}</span>
      <div className="min-w-0">{children}</div>
    </motion.div>
  );
}

// Uma execução real do agente (exemplo do repositório) contada passo a passo:
// pergunta, chamada de ferramenta e resposta. Com menos movimento, aparece inteira.
export default function AgentTrace({ labels }: { labels: Labels }) {
  const reduced = useReducedMotion();
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState(0);
  const [run, setRun] = useState(0);
  const total = labels.answer.length;

  useEffect(() => {
    // Com menos movimento, mostra tudo de uma vez (no callback, para o HTML do servidor bater com o do cliente)
    if (reduced) {
      const show = setTimeout(() => {
        setStep(3);
        setTyped(total);
      }, 0);
      return () => clearTimeout(show);
    }
    const timers = [
      setTimeout(() => setStep(1), 500),
      setTimeout(() => setStep(2), 1300),
      setTimeout(() => setStep(3), 2100),
    ];
    let typing: ReturnType<typeof setInterval> | undefined;
    const startTyping = setTimeout(() => {
      typing = setInterval(() => {
        setTyped((n) => {
          if (n >= total) {
            clearInterval(typing);
            return n;
          }
          return n + 2;
        });
      }, 18);
    }, 2300);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(startTyping);
      if (typing) clearInterval(typing);
    };
  }, [reduced, run, total]);

  const shownStep = step;
  const shownChars = Math.min(typed, total);
  const done = shownStep === 3 && shownChars >= total;

  function replay() {
    setStep(0);
    setTyped(0);
    setRun((r) => r + 1);
  }

  return (
    <figure className="rounded-xl border border-line bg-code-bg text-code-fg shadow-[0_24px_60px_-30px_rgba(0,0,0,0.45)] overflow-hidden">
      <div className="flex items-center justify-between gap-3 px-4 h-11 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <span aria-hidden className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
          </span>
          <span className="ml-2 font-mono text-xs text-code-muted truncate">{labels.title}</span>
        </div>
        <button
          type="button"
          onClick={replay}
          disabled={!done}
          className="inline-flex items-center gap-1.5 rounded-md px-2 h-7 font-mono text-xs text-code-muted hover:text-code-fg hover:bg-white/5 transition-colors disabled:opacity-0"
        >
          <RotateCcw aria-hidden className="w-3.5 h-3.5" />
          {labels.replay}
        </button>
      </div>

      {/* O leitor de tela recebe a conversa inteira de uma vez, sem a animação */}
      <div className="sr-only">
        {labels.user}: {labels.question} {labels.tool}: {TOOL_CALL} {labels.agent}: {labels.answer}
      </div>

      <div aria-hidden key={run} className="p-5 font-mono text-[13px] leading-relaxed space-y-3 min-h-[17rem]">
        {shownStep >= 1 && (
          <Row label={labels.user} tone="text-code-muted">
            <span className="text-code-fg">{labels.question}</span>
          </Row>
        )}
        {shownStep >= 2 && (
          <Row label={labels.tool} tone="text-code-tool">
            <span className="text-code-tool break-words">{TOOL_CALL}</span>
          </Row>
        )}
        {shownStep >= 3 && (
          <Row label={labels.agent} tone="text-code-accent">
            <span className="text-code-accent">
              {labels.answer.slice(0, shownChars)}
              {!done && <span className="inline-block w-2 h-4 -mb-0.5 ml-0.5 bg-code-accent animate-blink-caret" />}
            </span>
          </Row>
        )}
        {shownStep === 0 && <span className="inline-block w-2 h-4 bg-code-muted animate-blink-caret" />}
      </div>

      <figcaption className="px-5 py-3 border-t border-white/10 text-xs text-code-muted leading-relaxed">
        <span className="font-mono">{labels.file}</span> · {labels.note}
      </figcaption>
    </figure>
  );
}
