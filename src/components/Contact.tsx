"use client";

import { useState, FormEvent } from "react";
import { ArrowUpRight, Check, Loader2, Mail, MapPin, Send } from "lucide-react";
import { getProfile, profile } from "@/data/profile";
import type { Locale } from "@/i18n/locales";
import { getDictionary } from "@/i18n/ui";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import SectionHeader from "./SectionHeader";
import { trackSpotlight } from "./ui/spotlight";

type Status = "idle" | "loading" | "success" | "error";

const channels = [
  { href: `mailto:${profile.email}`, label: "Email", value: profile.email, icon: Mail, external: false },
  { href: profile.linkedin, label: "LinkedIn", value: "Arthur Paião", icon: LinkedinIcon, external: true },
  {
    href: profile.github,
    label: "GitHub",
    value: profile.github.replace(/^https?:\/\/(www\.)?github\.com\//, "@"),
    icon: GithubIcon,
    external: true,
  },
];

const inputClass = "field";

export default function Contact({ locale }: { locale: Locale }) {
  const [status, setStatus] = useState<Status>("idle");
  const { location } = getProfile(locale);
  const t = getDictionary(locale).contact;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/xnjbpzaz", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contato" className="stage relative overflow-hidden bg-bg text-fg py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(50rem 26rem at 85% 0%, rgba(99,102,241,0.14), transparent 70%)" }}
      />
      <div className="relative max-w-5xl mx-auto px-6">
        <SectionHeader title={t.title} description={t.description} />

        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-8 lg:gap-12">
          <div className="flex flex-col gap-3">
            {channels.map(({ href, label, value, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
                onMouseMove={trackSpotlight}
                className="card spotlight group flex items-center gap-4 p-4 hover:border-accent/40"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-surface-2 text-muted group-hover:bg-accent-soft group-hover:text-accent transition-colors">
                  <Icon className="w-[18px] h-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="label">{label}</div>
                  <div className="text-fg font-medium truncate">{value}</div>
                </div>
                <ArrowUpRight aria-hidden className="w-4 h-4 text-subtle group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </a>
            ))}
            <div className="flex items-center gap-2 px-1 py-2 text-sm text-subtle">
              <MapPin className="w-4 h-4" />
              {location}
            </div>
          </div>

          <div>
            <form onSubmit={handleSubmit} className="card p-6 md:p-8 space-y-5">
              {/* Honeypot do Formspree: invisível para pessoas, bots que preenchem tudo são descartados */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="hidden"
              />
              <h3 className="text-lg font-semibold tracking-tight text-fg">{t.formTitle}</h3>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-fg mb-2">
                    {t.name}
                  </label>
                  <input id="name" name="name" type="text" required className={inputClass} placeholder={t.namePlaceholder} />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-fg mb-2">
                    {t.email}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className={inputClass}
                    placeholder={t.emailPlaceholder}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-fg mb-2">
                  {t.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className={`${inputClass} resize-none`}
                  placeholder={t.messagePlaceholder}
                />
              </div>

              <button
                type="submit"
                disabled={status === "loading"}
                className="btn btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" && <Loader2 className="w-4 h-4 animate-spin" />}
                {status === "success" && <Check className="w-4 h-4" />}
                {(status === "idle" || status === "error") && <Send className="w-4 h-4" />}
                {status === "success" ? t.sent : t.send}
              </button>

              <p aria-live="polite" className="text-sm text-center min-h-5">
                {status === "error" && (
                  <span className="text-danger">{t.error}</span>
                )}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
