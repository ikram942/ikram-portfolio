"use client";
import { useLang } from "@/lib/LangContext";
import { GraduationCap, Briefcase, MapPin, Mail, Phone } from "lucide-react";

export default function About() {
  const { t } = useLang();

  const education = [
    {
      title: t("about", "edu1Title"),
      place: t("about", "edu1Place"),
      date: t("about", "edu1Date"),
    },
    {
      title: t("about", "edu2Title"),
      place: t("about", "edu2Place"),
      date: t("about", "edu2Date"),
    },
  ];

  const experience = [
    {
      title: t("about", "exp1Title"),
      place: t("about", "exp1Place"),
      date: t("about", "exp1Date"),
      desc: t("about", "exp1Desc"),
    },
    {
      title: t("about", "exp2Title"),
      place: t("about", "exp2Place"),
      date: t("about", "exp2Date"),
      desc: t("about", "exp2Desc"),
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title */}
        <div className="mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-bold section-title">
            {t("about", "title")}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: Bio + contact info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Avatar placeholder */}
            <div className="relative w-48 h-48 mx-auto lg:mx-0">
              <div className="w-48 h-48 rounded-2xl overflow-hidden border-2 border-[var(--border)] bg-[var(--dark-3)]">
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-display text-5xl gold-text font-bold">IT</span>
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-500 rounded-full border-2 border-[var(--dark)]" />
            </div>

            <div className="space-y-4">
              <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
                {t("about", "p1")}
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed text-sm sm:text-base">
                {t("about", "p2")}
              </p>
            </div>

            {/* Contact info */}
            <div className="space-y-3 pt-2">
              {[
                { icon: <Mail size={15} />, text: "taaliikram@gmail.com" },
                { icon: <Phone size={15} />, text: "0644-298349" },
                { icon: <MapPin size={15} />, text: "Rabat, Maroc" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                  <span className="text-[var(--gold)]">{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Timeline */}
          <div className="lg:col-span-3 space-y-10">
            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <GraduationCap size={20} className="text-[var(--gold)]" />
                <h3 className="font-display text-xl font-semibold">{t("about", "edu")}</h3>
              </div>
              <div className="space-y-4 border-l-2 border-[var(--border)] pl-6 ml-2">
                {education.map((item, i) => (
                  <div
                    key={i}
                    className="relative card-hover bg-[var(--dark-2)] border border-[var(--border)] rounded-xl p-5"
                  >
                    <div className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-[var(--gold)] border-2 border-[var(--dark)]" />
                    <span className="text-xs text-[var(--gold)] font-medium tracking-wider uppercase mb-1 block">
                      {item.date}
                    </span>
                    <h4 className="font-semibold text-[var(--text-primary)] mb-1">{item.title}</h4>
                    <p className="text-sm text-[var(--text-secondary)]">{item.place}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Briefcase size={20} className="text-[var(--gold)]" />
                <h3 className="font-display text-xl font-semibold">{t("about", "exp")}</h3>
              </div>
              <div className="space-y-4 border-l-2 border-[var(--border)] pl-6 ml-2">
                {experience.map((item, i) => (
                  <div
                    key={i}
                    className="relative card-hover bg-[var(--dark-2)] border border-[var(--border)] rounded-xl p-5"
                  >
                    <div className="absolute -left-[33px] top-6 w-4 h-4 rounded-full bg-[var(--dark-3)] border-2 border-[var(--gold)]" />
                    <span className="text-xs text-[var(--gold)] font-medium tracking-wider uppercase mb-1 block">
                      {item.date}
                    </span>
                    <h4 className="font-semibold text-[var(--text-primary)] mb-1">{item.title}</h4>
                    <p className="text-sm text-[var(--gold)] mb-2">{item.place}</p>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
