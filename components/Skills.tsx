"use client";
import { useLang } from "@/lib/LangContext";

interface SkillBarProps { name: string; level: number; }

function SkillBar({ name, level }: SkillBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center text-sm">
        <span className="text-[var(--text-primary)] font-medium">{name}</span>
        <span className="text-[var(--gold)] text-xs">{level}%</span>
      </div>
      <div className="h-1.5 bg-[var(--dark-3)] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${level}%`,
            background: "linear-gradient(90deg, var(--gold), var(--gold-light))",
          }}
        />
      </div>
    </div>
  );
}

interface TagProps { label: string; }
function Tag({ label }: TagProps) {
  return (
    <span className="inline-flex items-center px-3 py-1.5 bg-[var(--dark-3)] border border-[var(--border)] rounded-lg text-xs text-[var(--text-secondary)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors cursor-default">
      {label}
    </span>
  );
}

export default function Skills() {
  const { t } = useLang();

  const programmingSkills = [
    { name: "Java", level: 78 },
    { name: "JavaScript", level: 82 },
    { name: "HTML / CSS", level: 88 },
  ];

  const dbSkills = [
    { name: "MySQL", level: 75 },
    { name: "Oracle / phpMyAdmin", level: 70 },
  ];

  const tools = ["Visual Studio Code", "GitHub", "E-learning Platforms"];

  const languages = [
    { name: "Français", level: 92 },
    { name: "Anglais", level: 72 },
    { name: "Arabe / العربية", level: 95 },
  ];

  const softSkills = [
    t("skills", "soft1"),
    t("skills", "soft2"),
    t("skills", "soft3"),
    "Conception e-learning",
    "Ingénierie pédagogique",
  ];

  return (
    <section id="skills" className="py-24 sm:py-32 relative bg-[var(--dark-2)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-bold section-title">
            {t("skills", "title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Programming */}
          <div className="bg-[var(--dark)] border border-[var(--border)] rounded-2xl p-7 card-hover">
            <h3 className="font-display text-lg font-semibold mb-6 text-[var(--gold)]">
              💻 {t("skills", "prog")}
            </h3>
            <div className="space-y-5">
              {programmingSkills.map((s) => (
                <SkillBar key={s.name} {...s} />
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="bg-[var(--dark)] border border-[var(--border)] rounded-2xl p-7 card-hover">
            <h3 className="font-display text-lg font-semibold mb-6 text-[var(--gold)]">
              🌐 {t("skills", "lang")}
            </h3>
            <div className="space-y-5">
              {languages.map((s) => (
                <SkillBar key={s.name} {...s} />
              ))}
            </div>
          </div>

          {/* Databases */}
          <div className="bg-[var(--dark)] border border-[var(--border)] rounded-2xl p-7 card-hover">
            <h3 className="font-display text-lg font-semibold mb-6 text-[var(--gold)]">
              🗄️ {t("skills", "db")}
            </h3>
            <div className="space-y-5">
              {dbSkills.map((s) => (
                <SkillBar key={s.name} {...s} />
              ))}
            </div>
          </div>

          {/* Tools + Soft skills */}
          <div className="space-y-6">
            <div className="bg-[var(--dark)] border border-[var(--border)] rounded-2xl p-7 card-hover">
              <h3 className="font-display text-lg font-semibold mb-4 text-[var(--gold)]">
                🛠️ {t("skills", "tools")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool) => <Tag key={tool} label={tool} />)}
              </div>
            </div>

            <div className="bg-[var(--dark)] border border-[var(--border)] rounded-2xl p-7 card-hover">
              <h3 className="font-display text-lg font-semibold mb-4 text-[var(--gold)]">
                ✨ {t("skills", "soft")}
              </h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((s) => <Tag key={s} label={s} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
