import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  SupportedLanguage, 
  LanguageMeta, 
  SUPPORTED_LANGUAGES, 
  TRANSLATIONS 
} from '../i18n/translations';
import { AGRI_TRANSLATIONS } from '../i18n/agriTranslations';
import { translatePhrase, runUniversalDomTranslation } from '../i18n/universalTranslator';

export type FontScale = 'normal' | 'large' | 'xlarge';

interface LanguageContextType {
  currentLanguage: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string, fallback?: string) => string;
  supportedLanguages: LanguageMeta[];
  currentLanguageMeta: LanguageMeta;
  // Advanced Multilingual Features
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  voiceAssistEnabled: boolean;
  setVoiceAssistEnabled: (enabled: boolean) => void;
  speakText: (text: string, customLang?: SupportedLanguage) => void;
  stopSpeaking: () => void;
  isSpeaking: boolean;
  selectedDialect: string;
  setSelectedDialect: (dialect: string) => void;
  isAdvancedModalOpen: boolean;
  setIsAdvancedModalOpen: (open: boolean) => void;
  readCurrentScreen: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'shetkari_raja_language_preference_v1';
const FONT_SCALE_KEY = 'shetkari_font_scale_v1';
const VOICE_ASSIST_KEY = 'shetkari_voice_assist_v1';
const DIALECT_KEY = 'shetkari_dialect_preference_v1';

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

  const [fontScale, setFontScaleState] = useState<FontScale>(() => {
    const saved = localStorage.getItem(FONT_SCALE_KEY) as FontScale;
    return saved === 'large' || saved === 'xlarge' ? saved : 'normal';
  });

  const [voiceAssistEnabled, setVoiceAssistEnabledState] = useState<boolean>(() => {
    return localStorage.getItem(VOICE_ASSIST_KEY) === 'true';
  });

  const [selectedDialect, setSelectedDialectState] = useState<string>(() => {
    return localStorage.getItem(DIALECT_KEY) || 'standard';
  });

  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isAdvancedModalOpen, setIsAdvancedModalOpen] = useState(false);

  // Sync font size to root HTML document for true farmer-friendly accessibility
  useEffect(() => {
    localStorage.setItem(FONT_SCALE_KEY, fontScale);
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (fontScale === 'large') {
        root.style.fontSize = '17.5px';
      } else if (fontScale === 'xlarge') {
        root.style.fontSize = '19px';
      } else {
        root.style.fontSize = '16px';
      }
    }
  }, [fontScale]);

  useEffect(() => {
    localStorage.setItem(VOICE_ASSIST_KEY, voiceAssistEnabled ? 'true' : 'false');
  }, [voiceAssistEnabled]);

  useEffect(() => {
    localStorage.setItem(DIALECT_KEY, selectedDialect);
  }, [selectedDialect]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, currentLanguage);
    document.documentElement.lang = currentLanguage;
    clearGoogleTranslateArtifacts();
    runUniversalDomTranslation(currentLanguage);
  }, [currentLanguage]);

  // Speech Synthesis Engine for Indian Regional Accents
  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const speakText = (text: string, customLang?: SupportedLanguage) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const targetLang = customLang || currentLanguage;
      const cleanText = text.replace(/[*_#`➔•]/g, '').trim();
      if (!cleanText) return;

      const utterance = new SpeechSynthesisUtterance(cleanText);

      // BCP 47 mapping for Indian locales
      const bcpMap: Record<SupportedLanguage, string> = {
        mr: 'mr-IN',
        hi: 'hi-IN',
        pa: 'pa-IN',
        gu: 'gu-IN',
        te: 'te-IN',
        ta: 'ta-IN',
        kn: 'kn-IN',
        ml: 'ml-IN',
        bn: 'bn-IN',
        or: 'or-IN',
        as: 'as-IN',
        en: 'en-IN'
      };

      utterance.lang = bcpMap[targetLang] || 'hi-IN';
      utterance.rate = 0.95; // Steady pace for rural comprehension
      utterance.pitch = 1.0;

      // Select matching regional voice if installed
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find(v => v.lang.toLowerCase().replace('_', '-').startsWith(targetLang));
      if (match) {
        utterance.voice = match;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('SpeechSynthesis error:', e);
      setIsSpeaking(false);
    }
  };

  const setLanguage = (lang: SupportedLanguage) => {
    if (TRANSLATIONS[lang]) {
      setCurrentLanguageState(lang);
      document.documentElement.lang = lang;
      clearGoogleTranslateArtifacts();
      runUniversalDomTranslation(lang);

      if (voiceAssistEnabled) {
        const announcements: Record<SupportedLanguage, string> = {
          mr: 'भाषा बदलली: मराठी. शेतकरी राजा पोर्टलमध्ये आपले स्वागत आहे.',
          hi: 'भाषा बदली गई: हिन्दी। शेतकरी राजा पोर्टल में आपका स्वागत है।',
          pa: 'ਭਾਸ਼ਾ ਬਦਲੀ ਗਈ: ਪੰਜਾਬੀ। ਸ਼ੇਤਕਰੀ ਰਾਜਾ ਪੋਰਟਲ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ।',
          gu: 'ભાષા બદલાઈ: ગુજરાતી. શેતકરી રાજા પોર્ટલમાં આપનું સ્વાગત છે.',
          te: 'భాష మార్చబడింది: తెలుగు. షెత్కారీ రాజా పోర్టల్‌కు స్వాగతం.',
          ta: 'மொழி மாற்றப்பட்டது: தமிழ். ஷேத்காரி ராஜா தளத்திற்கு வரவேற்கிறோம்.',
          kn: 'ಭಾಷೆ ಬದಲಾಯಿಸಲಾಗಿದೆ: ಕನ್ನಡ. ಶೇತ್ಕರಿ ರಾಜಾ ಪೋರ್ಟಲ್‌ಗೆ ಸುಸ್ವಾಗತ.',
          ml: 'ഭാഷ മാറ്റി: മലയാളം. ഷേത്കരി രാജ പോർട്ടലിലേക്ക് സ്വാഗതം.',
          bn: 'ভাষা পরিবর্তন করা হয়েছে: বাংলা। শেতকারী রাজা পোর্টালে স্বাগতম।',
          or: 'ଭାଷା ପରିବର୍ତ୍ତନ ହୋଇଛି: ଓଡ଼ିଆ। ଶେତକରୀ ରାଜା ପୋର୍ଟାଲକୁ ସ୍ୱାଗତ।',
          as: 'ভাষা সলনি কৰা হৈছে: অসমীয়া। শেতকাৰী ৰাজা পৰ্টেললৈ স্বাগতম।',
          en: 'Language switched to English. Welcome to Shetkari Raja Portal.'
        };
        speakText(announcements[lang] || 'Language updated', lang);
      }
    }
  };

  const setFontScale = (scale: FontScale) => {
    setFontScaleState(scale);
  };

  const setVoiceAssistEnabled = (enabled: boolean) => {
    setVoiceAssistEnabledState(enabled);
    if (enabled) {
      speakText('व्हॉइस वाचन सहाय्यक सक्रिय करण्यात आला आहे.');
    } else {
      stopSpeaking();
    }
  };

  const setSelectedDialect = (dialect: string) => {
    setSelectedDialectState(dialect);
  };

  const readCurrentScreen = () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    const summaries: Record<SupportedLanguage, string> = {
      mr: 'शेतकरी राजा पोर्टल. हमीभाव, थेट APMC बाजार भाव आणि पारदर्शक खरेदी व्यवस्थापन. आजचा गव्हाचा हमीभाव २ हजार २७५ रुपये प्रति क्विंटल आहे.',
      hi: 'शेतकरी राजा पोर्टल। न्यूनतम समर्थन मूल्य (MSP), लाइव एपीएमसी मंडी भाव एवं पारदर्शी खरीद। आज का गेहूं समर्थन मूल्य ₹२,२७५ प्रति क्विंटल है।',
      pa: 'ਸ਼ੇਤਕਰੀ ਰਾਜਾ ਪੋਰਟਲ। ਸਰਕਾਰੀ ਖਰੀਦ, ਲਾਈਵ ਮੰਡੀ ਭਾਅ ਅਤੇ ਟੋਕਨ ਬੁਕਿੰਗ। ਅੱਜ ਦਾ ਕਣਕ ਦਾ ਐਮਐਸਪੀ ₹੨,੨੭੫ ਪ੍ਰਤੀ ਕੁਇੰਟਲ ਹੈ।',
      gu: 'શેતકરી રાજા પોર્ટલ. ટેકાના ભાવ (MSP), લાઈવ માર્કેટ યાર્ડ ભાવ અને પારદર્શક ખરીદી. ઘઉંનો ટેકાનો ભાવ ₹૨,૨૭૫ પ્રતિ ક્વિન્ટલ છે.',
      te: 'షెత్కారీ రాజా పోర్టల్. కనీస మద్దతు ధర (MSP) మరియు ప్రత్యక్ష మండి సేకరణ. గోధుమల నేటి MSP క్వింటాలుకు ₹2,275.',
      ta: 'ஷேத்காரி ராஜா தளம். குறைந்தபட்ச ஆதரவு விலை மற்றும் நேரடி கொள்முதல்.',
      kn: 'ಶೇತ್ಕರಿ ರಾಜಾ ಪೋರ್ಟಲ್. ಕನಿಷ್ಠ ಬೆಂಬಲ ಬೆಲೆ ಮತ್ತು ನೇರ ಮಂಡಿ ಖರೀದಿ.',
      ml: 'ഷേത്കരി രാജ പോർട്ടൽ. താങ്ങുവിലയും തത്സമയ സംഭരണവും.',
      bn: 'শেতকারী রাজা পোর্টাল। ন্যূনতম সহায়ক মূল্য ও সরাসরি মান্ডি সংগ্রহ।',
      or: 'ଶେତକରୀ ରାଜା ପୋର୍ଟାଲ। ସର୍ବନିମ୍ନ ସହାୟକ ମୂଲ୍ୟ ଏବଂ ମଣ୍ଡି କ୍ରୟ।',
      as: 'শেতকাৰী ৰাজা পৰ্টেল। চৰকাৰী ন্যূনতম সমৰ্থন মূল্য আৰু মণ্ডী ক্ৰয়।',
      en: 'Welcome to Shetkari Raja Portal. Real-time MSP procurement, live APMC spot rates, and farmer DBT payments. Today Wheat MSP is 2,275 Rupees per quintal.'
    };
    const textToRead = summaries[currentLanguage] || summaries.mr;
    speakText(textToRead);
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
        currentLanguageMeta,
        fontScale,
        setFontScale,
        voiceAssistEnabled,
        setVoiceAssistEnabled,
        speakText,
        stopSpeaking,
        isSpeaking,
        selectedDialect,
        setSelectedDialect,
        isAdvancedModalOpen,
        setIsAdvancedModalOpen,
        readCurrentScreen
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
