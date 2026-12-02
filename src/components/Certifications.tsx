import { Award } from "lucide-react";
import { getCertifications } from "@/data/certifications";
import type { Locale } from "@/i18n/locales";
import { getDictionary } from "@/i18n/ui";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export default function Certifications({ locale }: { locale: Locale }) {
  const certifications = getCertifications(locale);
  const t = getDictionary(locale).certifications;

  return (
    <section id="certificacoes" className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader index="05" eyebrow={t.eyebrow} title={t.title} />

        <Reveal>
          <ul className="grid sm:grid-cols-2 gap-x-10 border-t border-line">
            {certifications.map((cert) => (
              <li key={cert.title} className="flex items-start gap-3 py-4 border-b border-line">
                <Award aria-hidden className="w-4 h-4 mt-1 shrink-0 text-subtle" />
                <div className="min-w-0">
                  <p className="text-fg leading-snug">{cert.title}</p>
                  <p className="text-sm text-subtle mt-0.5">{cert.issuer}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
