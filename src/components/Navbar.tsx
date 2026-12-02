"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { htmlLang, localePath, type Locale } from "@/i18n/locales";
import { getDictionary } from "@/i18n/ui";
import ThemeToggle from "./ThemeToggle";

// Os ids das seções são os mesmos nos dois idiomas
const sectionIds = ["sobre", "experiencia", "projetos", "competencias", "certificacoes"] as const;

// Link para a mesma página no outro idioma (troca de root layout = recarga completa)
function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const other: Locale = locale === "pt" ? "en" : "pt";
  return (
    <a
      href={localePath[other]}
      hrefLang={htmlLang[other]}
      lang={htmlLang[other]}
      aria-label={label}
      title={label}
      className="w-9 h-9 inline-flex items-center justify-center rounded-md font-mono text-xs uppercase text-muted hover:text-fg hover:bg-surface-2 transition-colors"
    >
      {other}
    </a>
  );
}

export default function Navbar({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).nav;
  const links = sectionIds.map((id) => ({ href: `#${id}`, label: t.links[id] }));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const pendingHref = useRef<string | null>(null);

  // No menu mobile, fechar o painel no mesmo instante do clique cancelava a rolagem
  // suave do link. Agora o clique só fecha o menu e a rolagem acontece quando a
  // animação de saída termina (onExitComplete).
  function goTo(e: MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    pendingHref.current = href;
    setOpen(false);
  }

  function scrollToPending() {
    const href = pendingHref.current;
    pendingHref.current = null;
    if (!href) return;
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    history.pushState(null, "", href);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Destaca o link da seção visível no momento. Início e Contato também são observados
  // para que o destaque saia quando o usuário está neles.
  useEffect(() => {
    const sections = ["#inicio", ...sectionIds.map((id) => `#${id}`), "#contato"]
      .map((href) => document.querySelector(href))
      .filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // No topo o menu fica sobre o palco escuro do Hero, então usa as cores do palco
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b transition-[background-color,border-color] duration-200 ${
        scrolled || open ? "bg-bg/85 backdrop-blur-md border-line" : "stage bg-transparent border-transparent"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6">
        <div className="h-16 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2.5 text-fg">
            <span
              aria-hidden
              className="w-7 h-7 rounded-md bg-fg text-bg inline-flex items-center justify-center font-mono text-xs font-semibold"
            >
              AP
            </span>
            <span className="font-medium tracking-tight">Arthur Paião</span>
          </a>

          {/* Desktop: a seção visível fica destacada */}
          <div className="hidden lg:flex items-center gap-1 text-sm">
            {links.map((link) => {
              const isActive = active === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`px-3 py-2 rounded-md transition-colors ${
                    isActive ? "text-fg bg-surface-2" : "text-muted hover:text-fg"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <LanguageSwitch locale={locale} label={t.switchLanguage} />
            <ThemeToggle locale={locale} />
            <a href="#contato" className="btn btn-primary ml-2 h-9 px-4 text-sm">
              {t.contact}
            </a>
          </div>

          {/* Mobile */}
          <div className="lg:hidden flex items-center gap-1">
            <LanguageSwitch locale={locale} label={t.switchLanguage} />
            <ThemeToggle locale={locale} />
            <button
              onClick={() => setOpen((v) => !v)}
              className="w-9 h-9 inline-flex items-center justify-center rounded-md text-fg hover:bg-surface-2"
              aria-label={open ? t.closeMenu : t.openMenu}
              aria-expanded={open}
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence onExitComplete={scrollToPending}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden"
            >
              <div className="flex flex-col pb-5 gap-1 border-t border-line pt-3">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => goTo(e, link.href)}
                    className={`px-3 py-2.5 rounded-md transition-colors ${
                      active === link.href ? "text-fg bg-surface-2" : "text-muted hover:text-fg"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a href="#contato" onClick={(e) => goTo(e, "#contato")} className="btn btn-primary mt-3">
                  {t.contact}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
