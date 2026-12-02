"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Group = { title: string; items: string[] };

type Props = {
  groups: Group[];
  /** Para cada tecnologia, os projetos e empregos do site em que ela aparece */
  usage: Record<string, string[]>;
  labels: { usedIn: string; hint: string };
};

const ease = [0.23, 1, 0.32, 1] as const;

// Lista da stack em que cada tecnologia, ao receber mouse, foco ou toque,
// mostra onde ela foi usada. Os dados vêm de projetos e experiência deste site.
export default function StackExplorer({ groups, usage, labels }: Props) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div>
      <p className="text-sm text-subtle mb-3">{labels.hint}</p>
      <dl className="divide-y divide-line border-y border-line" onMouseLeave={() => setActive(null)}>
        {groups.map((group) => {
          const shown = active && group.items.includes(active) ? active : null;
          const where = shown ? usage[shown] ?? [] : [];
          return (
            <div key={group.title} className="grid md:grid-cols-[200px_1fr] gap-3 md:gap-10 py-4">
              <dt className="text-fg font-medium">{group.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((tech) => {
                    const on = active === tech;
                    const used = (usage[tech]?.length ?? 0) > 0;
                    return (
                      <li key={tech}>
                        <button
                          type="button"
                          aria-pressed={on}
                          aria-describedby={on && used ? `uso-${group.title}` : undefined}
                          onMouseEnter={() => setActive(tech)}
                          onFocus={() => setActive(tech)}
                          onClick={() => setActive(on ? null : tech)}
                          className={`tag cursor-default transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.97] ${
                            on ? "text-accent-strong border-accent/50 bg-accent-soft" : "hover:text-fg"
                          }`}
                        >
                          {used && (
                            <span
                              aria-hidden
                              className={`mr-1.5 w-1.5 h-1.5 rounded-full ${on ? "bg-accent" : "bg-teal/70"}`}
                            />
                          )}
                          {tech}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <AnimatePresence initial={false}>
                  {shown && where.length > 0 && (
                    <motion.p
                      id={`uso-${group.title}`}
                      key={shown}
                      initial={{ opacity: 0, height: 0, y: -4 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease }}
                      className="overflow-hidden text-sm text-muted"
                    >
                      <span className="block pt-3">
                        <span className="text-subtle">{labels.usedIn} </span>
                        {where.map((name, i) => (
                          <span key={name}>
                            {i > 0 && <span className="text-subtle">, </span>}
                            <span className="text-fg">{name}</span>
                          </span>
                        ))}
                      </span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
