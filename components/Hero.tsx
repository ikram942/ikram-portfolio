"use client";
import { useLang } from "@/lib/LangContext";

export default function Hero() {
  const { t } = useLang();

  const handleScroll = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-10"
          style={{ background: "radial-gradient(circle, #C9A84C, transparent)" }}
        />
        <div
          className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full blur-[100px] opacity-8"
          style={{ background: "radial-gradient(circle, #C9A84C, transparent)" }}
        />
        {/* Grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-5" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Greeting */}
        <p
          className="text-[var(--text-secondary)] tracking-[0.3em] uppercase text-sm mb-4 fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          {t("hero", "greeting")}
        </p>

        {/* Name */}
        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          <span className="shimmer">Ikram</span>{" "}
          <span className="text-[var(--text-primary)]">TAALI</span>
        </h1>

        {/* Title */}
        <div
          className="flex items-center justify-center gap-3 mb-6 fade-up"
          style={{ animationDelay: "0.35s" }}
        >
          <div className="h-px flex-1 max-w-16 bg-gradient-to-r from-transparent to-[var(--gold)] opacity-50" />
          <p className="text-[var(--gold)] text-base sm:text-lg font-medium tracking-wide text-center">
            {t("hero", "title")}
          </p>
          <div className="h-px flex-1 max-w-16 bg-gradient-to-l from-transparent to-[var(--gold)] opacity-50" />
        </div>

        {/* Subtitle */}
        <p
          className="text-[var(--text-secondary)] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-12 fade-up"
          style={{ animationDelay: "0.45s" }}
        >
          {t("hero", "subtitle")}
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-up"
          style={{ animationDelay: "0.6s" }}
        >
          <button
            onClick={() => handleScroll("#projects")}
            className="px-8 py-3.5 bg-[var(--gold)] text-[var(--dark)] font-semibold rounded-full text-sm tracking-wide hover:bg-[var(--gold-light)] transition-all duration-300 hover:shadow-lg hover:shadow-[rgba(201,168,76,0.3)] hover:-translate-y-0.5"
          >
            {t("hero", "cta")}
          </button>
          <button
            onClick={() => handleScroll("#contact")}
            className="px-8 py-3.5 border border-[var(--border)] text-[var(--text-primary)] font-medium rounded-full text-sm tracking-wide hover:border-[var(--gold)] hover:text-[var(--gold)] transition-all duration-300"
          >
            {t("hero", "ctaContact")}
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-[var(--gold)]" />
        </div>
      </div>
    </section>
  );
}
