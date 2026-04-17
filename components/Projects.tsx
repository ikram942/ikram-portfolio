"use client";
import { useLang } from "@/lib/LangContext";
import { ExternalLink, Coffee, ShoppingBag, BookOpen } from "lucide-react";

export default function Projects() {
  const { t } = useLang();

  const projects = [
    {
      id: "p1",
      icon: <Coffee size={28} />,
      emoji: "☕",
      titleKey: "p1Title",
      descKey: "p1Desc",
      color: "#8B5E3C",
      gradient: "from-[#3D1F0A] to-[#1A0D05]",
      tech: ["HTML", "CSS", "JavaScript"],
      link: "coffee-ikram.vercel.app",
    },
    {
      id: "p2",
      icon: <ShoppingBag size={28} />,
      emoji: "👔",
      titleKey: "p2Title",
      descKey: "p2Desc",
      color: "#2C4A7C",
      gradient: "from-[#0D1B35] to-[#060D1A]",
      tech: ["HTML(JSX)", "Tailwind CSS", "TypeScript", "MySQL" , "React"],
      link: "#",
    },
    {
      id: "p3",
      icon: <BookOpen size={28} />,
      emoji: "🎓",
      titleKey: "p3Title",
      descKey: "p3Desc",
      color: "#1A6B45",
      gradient: "from-[#082A1C] to-[#04140E]",
      tech: ["Java", "JavaScript", "MySQL", "HTML/CSS"],
      link: "#",
    },
  ];

  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-6">
          <h2 className="font-display text-4xl sm:text-5xl font-bold section-title">
            {t("projects", "title")}
          </h2>
        </div>
        <p className="text-[var(--text-secondary)] mb-14 text-base">
          {t("projects", "subtitle")}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`group relative bg-gradient-to-br ${project.gradient} border border-[var(--border)] rounded-2xl p-7 card-hover overflow-hidden`}
            >
              {/* Background glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 transition-opacity duration-300 group-hover:opacity-40"
                style={{ background: project.color }}
              />

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 text-white relative z-10"
                style={{ background: `${project.color}40`, border: `1px solid ${project.color}60` }}
              >
                {project.icon}
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)] mb-3 relative z-10">
                {t("projects", project.titleKey)}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 relative z-10">
                {t("projects", project.descKey)}
              </p>

              {/* Tech stack */}
              <div className="mb-6 relative z-10">
                <p className="text-xs text-[var(--text-secondary)] uppercase tracking-wider mb-2">
                  {t("projects", "techStack")}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded-md text-[var(--text-secondary)] border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.05)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Link */}
              <a
                href={project.link}
                className="relative z-10 inline-flex items-center gap-2 text-sm font-medium text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
              >
                {t("projects", "viewBtn")}
                <ExternalLink size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
