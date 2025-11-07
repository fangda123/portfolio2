import React, { createContext, useState, useContext, useEffect } from 'react';
import enTranslations from '../translations/personalInfo/en';
import thTranslations from '../translations/personalInfo/th';
import zhTranslations from '../translations/personalInfo/zh';
import arTranslations from '../translations/personalInfo/ar';
import ruTranslations from '../translations/personalInfo/ru';

const translations = {
  en: enTranslations,
  th: thTranslations,
  zh: zhTranslations,
  ar: arTranslations,
  ru: ruTranslations
};

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Load from localStorage or default to 'th'
    return localStorage.getItem('portfolio_language') || 'th';
  });

  useEffect(() => {
    // Save to localStorage whenever language changes
    localStorage.setItem('portfolio_language', language);
    
    // Update document direction for RTL languages
    if (language === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = language;
    }
  }, [language]);

  const t = translations[language] || translations.en;

  const value = {
    language,
    setLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};


