import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  SupportedLanguage, 
  LanguageMeta, 
  SUPPORTED_LANGUAGES, 
  TRANSLATIONS 
} from '../i18n/translations';
import { AGRI_TRANSLATIONS } from '../i18n/agriTranslations';
import { translatePhrase, runUniversalDomTranslation } from '../i18n/universalTranslator';

interface LanguageContextType {
  currentLanguage: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string, fallback?: string) => string;
  supportedLanguages: LanguageMeta[];
  currentLanguageMeta: LanguageMeta;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'shetkari_raja_language_preference_v1';

declare global {
  interface Window {
    google?: any;
    googleTranslateElementInit?: () => void;
  }
}

/**
 * Purge any Google Translate cookies or lingering widgets
 */
function clearGoogleTranslateArtifacts() {
  try {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    if (window.location.hostname) {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=" + window.location.hostname + "; path=/;";
    }

    const banners = document.querySelectorAll(
      '.goog-te-banner-frame, iframe.skiptranslate, body > .skiptranslate, .VIpgJd-ZVi9od-ORHb-OEVmcd, .VIpgJd-ZVi9od-aZ2wEe-wOHMyf, #google_translate_element'
    );
    banners.forEach(b => {
      try {
        b.remove();
      } catch {
        (b as HTMLElement).style.display = 'none';
      }
    });
    if (document.body && document.body.style.top && document.body.style.top !== '0px') {
      document.body.style.top = '0px';
    }
  } catch (e) {}
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguageState] = useState<SupportedLanguage>(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as SupportedLanguage;
    if (saved && TRANSLATIONS[saved]) {
      return saved;
    }
    return 'mr'; // Default to Marathi / Shetkari Raja native language
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, currentLanguage);
    document.documentElement.lang = currentLanguage;
    clearGoogleTranslateArtifacts();
    runUniversalDomTranslation(currentLanguage);
  }, [currentLanguage]);

  const setLanguage = (lang: SupportedLanguage) => {
    if (TRANSLATIONS[lang]) {
      setCurrentLanguageState(lang);
      document.documentElement.lang = lang;
      clearGoogleTranslateArtifacts();
      runUniversalDomTranslation(lang);
    }
  };

  const t = (key: string, fallback?: string): string => {
    if (!key && !fallback) return '';

    const effectiveKey = key || fallback || '';

    if (currentLanguage === 'en') {
      const enAgriDict = AGRI_TRANSLATIONS['en'];
      if (enAgriDict && enAgriDict[effectiveKey]) return enAgriDict[effectiveKey];
      const enDict = TRANSLATIONS['en'];
      if (enDict && enDict[effectiveKey]) return enDict[effectiveKey];
      if (fallback) return fallback;
      return translatePhrase(effectiveKey, 'en');
    }

    // 1. Check specialized agricultural dictionary
    const agriDict = AGRI_TRANSLATIONS[currentLanguage];
    if (agriDict) {
      if (agriDict[effectiveKey]) return agriDict[effectiveKey];
      const lower = effectiveKey.toLowerCase().trim();
      if (agriDict[lower]) return agriDict[lower];
    }

    // 2. Check general portal dictionary
    const langDict = TRANSLATIONS[currentLanguage];
    if (langDict) {
      if (langDict[effectiveKey]) return langDict[effectiveKey];
      const lower = effectiveKey.toLowerCase().trim();
      if (langDict[lower]) return langDict[lower];
    }

    // 3. Check Universal dynamic dictionary for key
    const universalMatch = translatePhrase(effectiveKey, currentLanguage);
    if (universalMatch !== effectiveKey) {
      return universalMatch;
    }

    // 4. Check fallback string
    if (fallback) {
      const fallbackMatch = translatePhrase(fallback, currentLanguage);
      if (fallbackMatch !== fallback) {
        return fallbackMatch;
      }
    }

    return fallback !== undefined ? fallback : key;
  };

  const currentLanguageMeta = SUPPORTED_LANGUAGES.find(l => l.code === currentLanguage) || SUPPORTED_LANGUAGES[0];

  return (
    <LanguageContext.Provider
      value={{
        currentLanguage,
        setLanguage,
        t,
        supportedLanguages: SUPPORTED_LANGUAGES,
        currentLanguageMeta
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
