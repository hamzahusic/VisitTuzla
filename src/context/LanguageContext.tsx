import React, { createContext, useState, useContext, useEffect } from "react";
import i18n from '../i18n';
import type { ReactNode } from "react";


type Language = "english" | "german" | "bosnian";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>("english");

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    void i18n.changeLanguage(lang); 
  };

  useEffect(() => {
    const savedLang = localStorage.getItem("appLanguage") as Language;
    if (savedLang) setLanguage(savedLang);
  }, []);

  useEffect(() => {
    localStorage.setItem("appLanguage", language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
};
