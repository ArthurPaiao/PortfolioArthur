import { Bot, FlaskConical, Monitor, Server, type LucideIcon } from "lucide-react";
import { getSkillGroups, getSkillHighlights, type SkillHighlight } from "@/data/skills";
import type { Locale } from "@/i18n/locales";
import { getDictionary } from "@/i18n/ui";
import { getProjects } from "@/data/projects";
import { getExperience } from "@/data/experience";
import SectionHeader from "./SectionHeader";
import StackExplorer from "./ui/StackExplorer";
import { SpotlightCard } from "./ui/Motion";

// Onde cada tecnologia aparece no site (projetos e empregos), para o hover da stack.
// Só dados reais: se a tecnologia não está em nenhum stack, ela não mostra nada.
function buildUsage(locale: Locale, techs: string[]) {
  const norm = (s: string) => s.toLowerCase();
  const sources = [
    ...getProjects(locale).map((p) => ({ name: p.title, stack: p.stack })),
    ...getExperience(locale).map((j) => ({ name: j.company, stack: j.stack ?? [] })),
  ];
  const usage: Record<string, string[]> = {};
  for (const tech of techs) {
    const names = sources.filter((src) => src.stack.some((s) => norm(s) === norm(tech))).map((src) => src.name);
    usage[tech] = [...new Set(names)];
  }
  return usage;
}

const highlightIcons: Record<SkillHighlight["icon"], LucideIcon> = {
  bot: Bot,
  server: Server,
  monitor: Monitor,
  flask: FlaskConical,
};

export default function Skills({ locale }: { locale: Locale }) {
  const skillGroups = getSkillGroups(locale);
  const skillHighlights = getSkillHighlights(locale);
  const t = getDictionary(locale).skills;

  return (
    <section id="competencias" className="py-20 md:py-28 bg-bg-alt">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader title={t.title} description={t.description} />

        <div className="grid sm:grid-cols-2 gap-4">
          {skillHighlights.map((skill) => {
            const Icon = highlightIcons[skill.icon];
            return (
              <SpotlightCard
                key={skill.title}
                className="group card p-6 flex flex-col hover:border-accent/40"
              >
                <span className="grid place-items-center w-10 h-10 rounded-lg bg-accent-soft text-accent transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-0.5 group-hover:rotate-[-4deg]">
                  <Icon aria-hidden className="w-5 h-5" />
                </span>
                <h3 className="mt-4 font-display text-xl font-medium tracking-tight text-fg">{skill.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed flex-grow">{skill.description}</p>
                <p className="mt-4 font-mono text-xs text-accent-strong">{skill.result}</p>
                {/* Detalhes que aparecem no hover (sempre visíveis no toque/teclado via focus-within) */}
                <ul className="mt-4 flex flex-wrap gap-1.5 md:max-h-0 md:opacity-0 md:translate-y-1 overflow-hidden transition-[max-height,opacity,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] md:group-hover:max-h-24 md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-within:max-h-24 md:group-focus-within:opacity-100">
                  {skill.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            );
          })}
        </div>

        <div className="mt-14">
          <h3 className="font-display text-2xl font-medium tracking-tight text-fg mb-1">{t.stack}</h3>
          <StackExplorer
            groups={skillGroups.map(({ title, items }) => ({ title, items }))}
            usage={buildUsage(locale, skillGroups.flatMap((g) => g.items))}
            labels={{ usedIn: t.usedIn, hint: t.stackHint }}
          />
        </div>
      </div>
    </section>
  );
}
