"use client";
import { useState } from "react";
import { useLang } from "@/lib/LangContext";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

export default function Contact() {
  const { t } = useLang();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate send
    setTimeout(() => setSent(true), 600);
  };

  const info = [
    { icon: <Mail size={18} />, label: t("contact", "emailLabel"), value: "taaliikram@gmail.com" },
    { icon: <Phone size={18} />, label: t("contact", "phone"), value: "0644-298349" },
    { icon: <MapPin size={18} />, label: t("contact", "location"), value: "Rabat, Maroc" },
  ];

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[var(--dark-2)] relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-bold section-title">
            {t("contact", "title")}
          </h2>
          <p className="text-[var(--text-secondary)] mt-6 text-base max-w-xl">
            {t("contact", "subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            {info.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-[var(--dark)] border border-[var(--border)] rounded-xl p-5 card-hover"
              >
                <div className="w-10 h-10 rounded-lg bg-[rgba(201,168,76,0.1)] border border-[var(--border)] flex items-center justify-center text-[var(--gold)] flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-[var(--text-secondary)] uppercase tracking-wider mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-sm text-[var(--text-primary)] font-medium">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 bg-[var(--dark)] border border-[rgba(201,168,76,0.3)] rounded-2xl p-12">
                <CheckCircle size={48} className="text-[var(--gold)]" />
                <p className="font-display text-xl text-[var(--text-primary)]">Message envoyé !</p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
                  className="text-sm text-[var(--text-secondary)] hover:text-[var(--gold)] transition-colors"
                >
                  ← Envoyer un autre
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[var(--dark)] border border-[var(--border)] rounded-2xl p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-[var(--text-secondary)] uppercase tracking-wider mb-2">
                      {t("contact", "name")}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-[var(--dark-3)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--gold)] transition-colors"
                      placeholder="Ikram TAALI"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[var(--text-secondary)] uppercase tracking-wider mb-2">
                      {t("contact", "email")}
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-[var(--dark-3)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--gold)] transition-colors"
                      placeholder="exemple@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs text-[var(--text-secondary)] uppercase tracking-wider mb-2">
                    {t("contact", "message")}
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-[var(--dark-3)] border border-[var(--border)] rounded-xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--gold)] transition-colors resize-none"
                    placeholder="Bonjour Ikram..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-[var(--gold)] text-[var(--dark)] font-semibold py-3.5 rounded-xl text-sm tracking-wide hover:bg-[var(--gold-light)] transition-all duration-300 hover:shadow-lg hover:shadow-[rgba(201,168,76,0.25)]"
                >
                  <Send size={15} />
                  {t("contact", "send")}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
