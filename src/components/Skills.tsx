import { Bot, FlaskConical, Monitor, Server, type LucideIcon } from "lucide-react";
import { getSkillGroups, getSkillHighlights, type SkillHighlight } from "@/data/skills";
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

export default function Skills({ locale }: { locale: Locale }) {
  const skillGroups = getSkillGroups(locale);
  const skillHighlights = getSkillHighlights(locale);
  const t = getDictionary(locale).skills;

  return (
    <section id="competencias" className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader index="04" eyebrow={t.eyebrow} title={t.title} description={t.description} />

        <div className="grid sm:grid-cols-2 gap-px rounded-xl border border-line bg-line overflow-hidden">
          {skillHighlights.map((skill, i) => {
            const Icon = highlightIcons[skill.icon];
            return (
              <Reveal key={skill.title} delay={(i % 2) * 0.06} className="bg-surface p-6 flex flex-col">
                <Icon aria-hidden className="w-5 h-5 text-accent" />
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-fg">{skill.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed flex-grow">{skill.description}</p>
                <p className="mt-4 font-mono text-xs text-accent">{skill.result}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-14">
          <h3 className="label mb-2">{t.stack}</h3>
          <dl className="divide-y divide-line border-y border-line">
            {skillGroups.map((group) => (
              <div key={group.title} className="grid md:grid-cols-[200px_1fr] gap-3 md:gap-10 py-4">
                <dt className="text-fg font-medium">{group.title}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <li key={tech} className="tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
