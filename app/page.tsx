"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { useLang } from "@/lib/LangContext";

export default function Home() {
  const { t } = useLang();

  return (
    <main className="noise relative min-h-screen bg-[var(--dark)]">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />

      {/* Footer */}
      <footer className="py-8 border-t border-[var(--border)] text-center">
        <p className="text-sm text-[var(--text-secondary)]">{t("footer", "copy")}</p>
      </footer>
    </main>
  );
}
