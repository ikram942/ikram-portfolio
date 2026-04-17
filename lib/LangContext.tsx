"use client";
import React, { createContext, useContext, useState } from "react";
import { Lang, translations } from "@/lib/i18n";

interface LangContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (section: string, key: string) => string;
  isRtl: boolean;
}

const LangContext = createContext<LangContextType>({
  lang: "fr",
  setLang: () => {},
  t: () => "",
  isRtl: false,
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");
  const isRtl = lang === "ar";

  const t = (section: string, key: string): string => {
    return translations[lang]?.[section]?.[key] ?? key;
  };

  return (
    <LangContext.Provider value={{ lang, setLang, t, isRtl }}>
      <div dir={isRtl ? "rtl" : "ltr"} className={isRtl ? "rtl" : ""}>
        {children}
      </div>
    </LangContext.Provider>
  );
}

export const useLang = () => useContext(LangContext);
