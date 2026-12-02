"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { getProfile } from "@/data/profile";
import type { Locale } from "@/i18n/locales";
import { getDictionary } from "@/i18n/ui";
import AskAgent from "./hero/AskAgent";
import TokenName from "./hero/TokenName";
import { getAgentQuestions } from "@/data/agent";

const ease = [0.23, 1, 0.32, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

export default function Hero({ locale }: { locale: Locale }) {
  const profile = getProfile(locale);
  const t = getDictionary(locale).hero;

  const socials = [
    { href: profile.github, label: "GitHub", icon: GithubIcon, external: true },
    { href: profile.linkedin, label: "LinkedIn", icon: LinkedinIcon, external: true },
    { href: `mailto:${profile.email}`, label: "Email", icon: Mail, external: false },
  ];

  return (
    <section id="inicio" className="stage relative overflow-hidden bg-bg text-fg">
      {/* Luz de brasa atrás do nome e uma trama fina de pontos; só decoração */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60rem 28rem at 18% 22%, rgba(99,102,241,0.16), transparent 70%), radial-gradient(40rem 24rem at 92% 80%, rgba(34,211,238,0.06), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(rgba(230,232,238,0.06) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage: "linear-gradient(to bottom, black, transparent 85%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-28 md:pt-32 pb-20 md:pb-28">
        <h1 className="sr-only">
          {profile.name}, {profile.role}
        </h1>

        <TokenName
          wide="ARTHUR PAIÃO"
          narrow={"ARTHUR\nPAIÃO"}
          prompt={t.intro.prompt}
          unit={t.intro.unit}
          locale={locale === "pt" ? "pt-BR" : "en-US"}
        />

        <div className="mt-10 md:mt-14 grid lg:grid-cols-[1fr_1fr] gap-12 items-start">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted"
            >
              <span className="w-2 h-2 rounded-full bg-teal animate-pulse-dot" />
              {profile.currentPosition}
            </motion.p>

            <motion.p
              variants={item}
              className="mt-6 font-display text-3xl md:text-4xl tracking-tight text-fg leading-[1.1]"
            >
              {profile.role}
            </motion.p>

            <motion.p variants={item} className="mt-5 text-muted leading-relaxed max-w-xl">
              {profile.summary}
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
              <a href="/cv.pdf" download className="btn btn-primary">
                <Download aria-hidden className="w-4 h-4" />
                {t.downloadCv}
              </a>
              <a href="#projetos" className="btn btn-ghost">
                {t.viewProjects}
                <ArrowDownRight aria-hidden className="w-4 h-4" />
              </a>
            </motion.div>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-subtle">
              <span className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden className="w-4 h-4" />
                {profile.location}
              </span>
              <span aria-hidden className="h-4 w-px bg-line-strong" />
              <span className="flex items-center gap-1">
                {socials.map(({ href, label, icon: Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    aria-label={label}
                    className="w-8 h-8 rounded-md inline-flex items-center justify-center text-muted hover:text-fg hover:bg-surface-2 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease }}
          >
            <AskAgent questions={getAgentQuestions(locale)} labels={t.agent} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
