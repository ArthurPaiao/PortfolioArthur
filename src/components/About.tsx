import { Briefcase, GraduationCap, Languages } from "lucide-react";
import { getProfile } from "@/data/profile";
import { getPersonal } from "@/data/personal";
import type { Locale } from "@/i18n/locales";
import { getDictionary } from "@/i18n/ui";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

// Junta nomes numa frase: "A, B e C" / "A, B and C"
function joinNames(names: string[], locale: Locale) {
  if (names.length < 2) return names.join("");
  const last = names[names.length - 1];
  return `${names.slice(0, -1).join(", ")} ${locale === "pt" ? "e" : "and"} ${last}`;
}

export default function About({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  const personal = getPersonal(locale);
  const t = getDictionary(locale).about;

  const facts = [
    {
      icon: GraduationCap,
      label: t.education,
      content: (
        <>
          <p className="text-fg">{profile.education.course}</p>
          <p className="text-sm text-subtle">
            {profile.education.school} · {profile.education.period}
          </p>
        </>
      ),
    },
    {
      icon: Languages,
      label: t.languages,
      content: (
        <ul className="space-y-0.5">
          {profile.languages.map((lang) => (
            <li key={lang.name} className="flex justify-between gap-4">
              <span className="text-fg">{lang.name}</span>
              <span className="text-sm text-subtle">{lang.level}</span>
            </li>
          ))}
        </ul>
      ),
    },
    {
      icon: Briefcase,
      label: t.lookingFor,
      content: (
        <ul className="flex flex-wrap gap-2 pt-0.5">
          {profile.lookingFor.map((role) => (
            <li key={role} className="tag">
              {role}
            </li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <section id="sobre" className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader index="01" eyebrow={t.eyebrow} title={t.title} />

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-14">
          <Reveal className="space-y-5 text-muted leading-relaxed text-[1.0625rem]">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}

            <div className="pt-5 border-t border-line">
              <p className="label">{t.beyondCode}</p>
              <p className="mt-2">
                {t.hobbies(
                  joinNames(personal.games.map((g) => g.name), locale),
                  joinNames(personal.animes.map((a) => a.name), locale)
                )}{" "}
                {t.nextStep}: {personal.nextQuest.title.toLowerCase()}.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="card divide-y divide-line">
              {facts.map(({ icon: Icon, label, content }) => (
                <div key={label} className="p-5 flex gap-4">
                  <Icon aria-hidden className="w-5 h-5 mt-0.5 shrink-0 text-accent" />
                  <div className="min-w-0 flex-1">
                    <dt className="label mb-1.5">{label}</dt>
                    <dd>{content}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
