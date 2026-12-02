"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { getProfile } from "@/data/profile";
import type { Locale } from "@/i18n/locales";
import { getDictionary } from "@/i18n/ui";
import AnimatedCounter from "./AnimatedCounter";
import AgentTrace from "./hero/AgentTrace";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 12, filter: "blur(4px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] as const } },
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
    <section id="inicio" className="relative overflow-hidden">
      {/* Grade de fundo que some nas bordas */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--line) 1px, transparent 1px), linear-gradient(to bottom, var(--line) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 pt-32 md:pt-40 pb-16 md:pb-20">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-12 items-center">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3 py-1 text-sm text-muted"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse-dot" />
              {profile.currentPosition}
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-fg leading-[1.05]"
            >
              {profile.name}
            </motion.h1>

            <motion.p variants={item} className="mt-4 text-xl md:text-2xl tracking-tight text-muted">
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
            transition={{ duration: 0.6, delay: 0.25, ease: [0.23, 1, 0.32, 1] }}
          >
            <AgentTrace labels={t.trace} />
          </motion.div>
        </div>

        <dl className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl border border-line bg-line overflow-hidden">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="bg-bg p-5">
              <dt className="label">{stat.label}</dt>
              <dd className="mt-2 text-3xl font-semibold tracking-tight text-fg tabular-nums">
                <AnimatedCounter value={stat.value} />
              </dd>
              {stat.detail && <dd className="mt-1 text-xs text-subtle leading-snug">{stat.detail}</dd>}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
