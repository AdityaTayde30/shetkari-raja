import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  SupportedLanguage, 
  LanguageMeta, 
  SUPPORTED_LANGUAGES, 
  TRANSLATIONS 
} from '../i18n/translations';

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
 * Sync with Google Translate Element script if available
 */
function syncGoogleTranslateDOM(langCode: SupportedLanguage) {
  try {
    const val = langCode === 'en' ? '/auto/en' : `/auto/${langCode}`;
    
    // Set standard Google Translate cookie
    document.cookie = `googtrans=${val}; path=/;`;
    if (window.location.hostname) {
      document.cookie = `googtrans=${val}; domain=${window.location.hostname}; path=/;`;
    }

    // Programmatically select and dispatch change event on Google Translate combo
    const combo = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
    if (combo) {
      combo.value = langCode;
      combo.dispatchEvent(new Event('change', { bubbles: true }));
    }

    // Completely delete any Google Translate banner/toolbar iframes and lock body.top to 0px
    const banners = document.querySelectorAll(
      '.goog-te-banner-frame, iframe.skiptranslate, body > .skiptranslate, .VIpgJd-ZVi9od-ORHb-OEVmcd, .VIpgJd-ZVi9od-aZ2wEe-wOHMyf'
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
  } catch (e) {
    console.warn('Google translate sync info:', e);
  }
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
    syncGoogleTranslateDOM(currentLanguage);

    // Multiple attempts to ensure late-loading Google Translate widget captures the language
    const t1 = setTimeout(() => syncGoogleTranslateDOM(currentLanguage), 500);
    const t2 = setTimeout(() => syncGoogleTranslateDOM(currentLanguage), 1500);
    const t3 = setTimeout(() => syncGoogleTranslateDOM(currentLanguage), 3000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [currentLanguage]);

  const setLanguage = (lang: SupportedLanguage) => {
    if (TRANSLATIONS[lang]) {
      setCurrentLanguageState(lang);
      syncGoogleTranslateDOM(lang);
    }
  };

  const t = (key: string, fallback?: string): string => {
    if (!key) return fallback || '';

    const langDict = TRANSLATIONS[currentLanguage];
    if (langDict) {
      if (langDict[key]) return langDict[key];
      const lower = key.toLowerCase().trim();
      if (langDict[lower]) return langDict[lower];
    }

    // Fallback to English dictionary
    const enDict = TRANSLATIONS['en'];
    if (enDict) {
      if (enDict[key]) return enDict[key];
      const lower = key.toLowerCase().trim();
      if (enDict[lower]) return enDict[lower];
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
