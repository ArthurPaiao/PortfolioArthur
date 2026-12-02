"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { getExperience } from "@/data/experience";
import type { Locale } from "@/i18n/locales";
import { getDictionary } from "@/i18n/ui";
import SectionHeader from "./SectionHeader";

const ease = [0.23, 1, 0.32, 1] as const;

// Trajetória com um trilho que se desenha conforme a rolagem (como no site no ar):
// a linha enche de brasa até verde-água, uma "cabeça" luminosa vai na ponta e cada
// marco acende quando a leitura chega nele.
export default function Experience({ locale }: { locale: Locale }) {
  const experience = getExperience(locale);
  const t = getDictionary(locale).experience;
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start 0.75", "end 0.45"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const headTop = useTransform(progress, (v) => `${v * 100}%`);
  const headOpacity = useTransform(progress, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);

  return (
    <section id="experiencia" className="py-20 md:py-28 bg-bg-alt">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader title={t.title} description={t.description} />

        <div ref={railRef} className="relative">
          {/* Trilho: fundo fino, preenchimento que cresce com a rolagem e a ponta luminosa */}
          <div aria-hidden className="absolute left-[7px] md:left-[227px] top-3 bottom-3 w-[2px] rounded-full bg-line" />
          <motion.div
            aria-hidden
            style={{ scaleY: progress }}
            className="absolute left-[7px] md:left-[227px] top-3 bottom-3 w-[2px] rounded-full origin-top bg-gradient-to-b from-accent via-accent to-teal"
          />
          <div aria-hidden className="absolute left-[7px] md:left-[227px] top-3 bottom-3 w-[2px]">
            <motion.span
              style={{ top: headTop, opacity: headOpacity }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent shadow-[0_0_0_4px_var(--accent-soft),0_0_18px_4px_var(--glow)]"
            />
          </div>

          <ol className="space-y-12 md:space-y-14">
            {experience.map((job) => (
              <motion.li
                key={job.company + job.period}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -18% 0px" }}
                transition={{ duration: 0.55, ease }}
                className="group relative grid md:grid-cols-[200px_1fr] gap-3 md:gap-14 pl-9 md:pl-0"
              >
                {/* Marco: acende quando entra no meio da tela */}
                <motion.span
                  aria-hidden
                  initial={{ backgroundColor: "var(--bg-alt)", scale: 0.85 }}
                  whileInView={{ backgroundColor: "var(--accent)", scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -50% 0px" }}
                  transition={{ duration: 0.35, ease }}
                  className="absolute left-0 md:left-[221px] top-1.5 w-4 h-4 rounded-full border-2 border-accent"
                />

                <div className="md:text-right">
                  <p className="text-sm text-subtle tabular-nums">{job.period}</p>
                  <p className="mt-1 font-display text-xl tracking-tight text-fg">{job.company}</p>
                </div>

                <div className="card p-5 md:p-6 md:-mt-2 transition-[border-color,transform] duration-200 hover:border-line-strong md:group-hover:translate-x-1">
                  <h3 className="text-lg font-medium text-fg leading-snug">{job.role}</h3>

                  <ul className="mt-4 space-y-2.5">
                    {job.bullets.map((bullet) => (
                      <li key={bullet.text} className="flex gap-3 text-muted leading-relaxed">
                        <span aria-hidden className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>
                          {bullet.text}
                          {bullet.highlight && (
                            <span className="ml-2 inline-flex rounded-md bg-accent-soft px-1.5 py-0.5 font-mono text-xs text-accent-strong whitespace-nowrap">
                              {bullet.highlight}
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {job.stack && (
                    <ul className="flex flex-wrap gap-2 mt-5">
                      {job.stack.map((tech) => (
                        <li key={tech} className="tag">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
