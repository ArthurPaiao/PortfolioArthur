import { Bot, Code, Database, FlaskConical, GitBranch, Monitor, Server, TrendingUp, LucideIcon } from "lucide-react";
import { getSkillGroups, getSkillHighlights, type SkillGroup, type SkillHighlight } from "@/data/skills";
import type { Locale } from "@/i18n/locales";
import { getDictionary } from "@/i18n/ui";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const highlightIcons: Record<SkillHighlight["icon"], LucideIcon> = {
  bot: Bot,
  server: Server,
  monitor: Monitor,
  flask: FlaskConical,
};

const groupIcons: Record<SkillGroup["icon"], LucideIcon> = {
  bot: Bot,
  code: Code,
  monitor: Monitor,
  server: Server,
  database: Database,
  "git-branch": GitBranch,
};

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="group flex overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      {/* Conteúdo duplicado: a animação desloca -50% e recomeça sem emenda visível */}
      <div
        className={`flex shrink-0 gap-5 pr-5 animate-marquee group-hover:[animation-play-state:paused] ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {[...items, ...items].map((tech, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length}
            className="pixel-box whitespace-nowrap px-4 py-1.5 font-pixel text-sm text-muted"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills({ locale }: { locale: Locale }) {
  const skillGroups = getSkillGroups(locale);
  const skillHighlights = getSkillHighlights(locale);
  const t = getDictionary(locale).skills;

  const allTech = skillGroups.flatMap((g) => g.items);
  const half = Math.ceil(allTech.length / 2);
  const marqueeRows = [allTech.slice(0, half), allTech.slice(half)];

  return (
    <section id="competencias" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader index="05" eyebrow={t.eyebrow} flavor={t.flavor} title={t.title} description={t.description} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {skillHighlights.map((skill, i) => {
            const Icon = highlightIcons[skill.icon];
            return (
              <Reveal key={skill.title} delay={i * 0.08}>
                <div className="pixel-box pixel-card group h-full flex flex-col p-5">
                  <div className="w-10 h-10 flex items-center justify-center bg-accent-soft text-accent mb-5 transition-transform duration-150 group-hover:-translate-y-0.5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-pixel text-lg text-fg">{skill.title}</h3>
                  <p className="text-sm text-muted leading-relaxed mt-2 flex-grow">{skill.description}</p>
                  <div className="mt-5 pt-4 border-t-4 border-dotted border-line flex items-start gap-2 font-pixel text-xs text-gold">
                    <TrendingUp className="w-3.5 h-3.5 mt-px shrink-0" />
                    <span>{skill.result}</span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-16 space-y-4 -mx-6 sm:mx-0">
          {marqueeRows.map((row, i) => (
            <Marquee key={i} items={row} reverse={i === 1} />
          ))}
        </Reveal>

        {/* Inventário: cada categoria é uma "barra" com seus itens em slots */}
        <div id="stack" className="mt-16 pixel-box p-5 md:p-7 space-y-7">
          <div className="flex items-center justify-between font-pixel text-xs uppercase tracking-widest text-subtle">
            <span>{t.inventory}</span>
            <span>{t.items(allTech.length)}</span>
          </div>
          {skillGroups.map((group, i) => {
            const Icon = groupIcons[group.icon];
            return (
              <Reveal key={group.title} delay={i * 0.05} className="grid md:grid-cols-[220px_1fr] gap-4 md:gap-8">
                <div className="flex items-center gap-3 font-pixel text-fg">
                  <Icon className="w-4 h-4 text-accent" />
                  {group.title}
                </div>
                <div className="flex flex-wrap gap-3">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="pixel-chip font-pixel text-xs px-2.5 py-1 hover:text-accent transition-colors cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
