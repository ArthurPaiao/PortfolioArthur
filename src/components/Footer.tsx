import { ArrowUp } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/locales";
import { getDictionary } from "@/i18n/ui";

export default function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).footer;

  return (
    <footer className="stage bg-bg text-fg border-t border-line">
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm">
        <div className="text-center sm:text-left">
          <p className="text-fg font-medium">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <p className="text-subtle mt-1">{t.builtWith}</p>
        </div>
        <div className="flex items-center gap-1">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-md inline-flex items-center justify-center text-muted hover:text-fg hover:bg-surface-2 transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-md inline-flex items-center justify-center text-muted hover:text-fg hover:bg-surface-2 transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href="#inicio"
            className="ml-2 h-9 px-3 rounded-md inline-flex items-center gap-1.5 text-muted hover:text-fg hover:bg-surface-2 transition-colors"
          >
            <ArrowUp aria-hidden className="w-4 h-4" />
            {t.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}
