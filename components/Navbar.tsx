"use client";
import { useState, useEffect } from "react";
import { useLang } from "@/lib/LangContext";
import { Lang } from "@/lib/i18n";
import { Menu, X, Globe } from "lucide-react";

export default function Navbar() {
  const { t, lang, setLang, isRtl } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { key: "about", href: "#about" },
    { key: "skills", href: "#skills" },
    { key: "projects", href: "#projects" },
    { key: "contact", href: "#contact" },
  ];

  const langs: { code: Lang; label: string; flag: string }[] = [
    { code: "fr", label: "Français", flag: "🇫🇷" },
    { code: "en", label: "English", flag: "🇬🇧" },
    { code: "ar", label: "العربية", flag: "🇲🇦" },
  ];

  const handleNav = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0F0F0F]/95 backdrop-blur-md border-b border-[rgba(201,168,76,0.15)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); document.querySelector("#hero")?.scrollIntoView({ behavior: "smooth" }); }}
          className="font-display text-xl tracking-wide"
        >
          <span className="gold-text font-bold">IT</span>
          <span className="text-[var(--text-secondary)] text-sm ml-2 hidden sm:inline">Ikram TAALI</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.key}
              href={l.href}
              onClick={(e) => { e.preventDefault(); handleNav(l.href); }}
              className="text-sm text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors duration-200 tracking-wide uppercase"
            >
              {t("nav", l.key)}
            </a>
          ))}

          {/* Language switcher desktop */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors border border-[var(--border)] rounded-full px-3 py-1.5"
            >
              <Globe size={14} />
              <span className="uppercase font-medium">{lang}</span>
            </button>
            {langOpen && (
              <div className="absolute top-full mt-2 right-0 bg-[var(--dark-2)] border border-[var(--border)] rounded-lg overflow-hidden shadow-2xl min-w-[130px]">
                {langs.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code); setLangOpen(false); }}
                    className={`w-full flex items-center gap-2 px-4 py-2.5 text-sm text-left hover:bg-[var(--dark-3)] transition-colors ${
                      lang === l.code ? "text-[var(--gold)]" : "text-[var(--text-secondary)]"
                    }`}
                  >
                    <span>{l.flag}</span>
                    <span>{l.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[var(--dark-2)] border-t border-[var(--border)] px-6 py-4 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.key}
              href={l.href}
              onClick={(e) => { e.preventDefault(); handleNav(l.href); }}
              className="text-sm py-3 text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors uppercase tracking-wide border-b border-[var(--border)] last:border-0"
            >
              {t("nav", l.key)}
            </a>
          ))}

          {/* Language switcher mobile */}
          <div className="flex gap-2 mt-3 pt-3">
            {langs.map((l) => (
              <button
                key={l.code}
                onClick={() => { setLang(l.code); setOpen(false); }}
                className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-lg border transition-all text-xs font-medium ${
                  lang === l.code
                    ? "border-[var(--gold)] text-[var(--gold)] bg-[rgba(201,168,76,0.08)]"
                    : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--gold)]"
                }`}
              >
                <span className="text-lg">{l.flag}</span>
                <span className="uppercase">{l.code}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
