import { getExperience } from "@/data/experience";
import type { Locale } from "@/i18n/locales";
import { getDictionary } from "@/i18n/ui";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Experience({ locale }: { locale: Locale }) {
  const experience = getExperience(locale);
  const t = getDictionary(locale).experience;

  return (
    <section id="experiencia" className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader index="02" eyebrow={t.eyebrow} title={t.title} description={t.description} />

        <ol className="border-t border-line">
          {experience.map((job, i) => (
            <li key={job.company + job.period} className="border-b border-line">
              <Reveal delay={i * 0.04} className="grid md:grid-cols-[200px_1fr] gap-3 md:gap-10 py-8 md:py-10">
                <div>
                  <p className="font-mono text-sm text-subtle">{job.period}</p>
                  <p className="mt-1 text-lg font-semibold tracking-tight text-fg">{job.company}</p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-fg leading-snug">{job.role}</h3>

                  <ul className="mt-4 space-y-2.5">
                    {job.bullets.map((bullet) => (
                      <li key={bullet.text} className="flex gap-3 text-muted leading-relaxed">
                        <span aria-hidden className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-line-strong" />
                        <span>
                          {bullet.text}
                          {bullet.highlight && (
                            <span className="ml-2 inline-flex rounded-md bg-accent-soft px-1.5 py-0.5 font-mono text-xs text-accent whitespace-nowrap">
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
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
