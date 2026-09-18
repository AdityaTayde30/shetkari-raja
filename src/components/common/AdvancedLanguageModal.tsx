import React from 'react';
import { 
  Globe, 
  X, 
  Check, 
  Volume2, 
  VolumeX, 
  Type, 
  Sparkles, 
  Languages, 
  Compass, 
  CheckCircle2,
  Headphones,
  Sliders
} from 'lucide-react';
import { useLanguage, FontScale } from '../../context/LanguageContext';
import { SupportedLanguage } from '../../i18n/translations';

interface AdvancedLanguageModalProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const AdvancedLanguageModal: React.FC<AdvancedLanguageModalProps> = ({ 
  isOpen: propIsOpen, 
  onClose: propOnClose 
}) => {
  const { 
    currentLanguage, 
    setLanguage, 
    supportedLanguages, 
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
  } = useLanguage();

  const isOpen = propIsOpen !== undefined ? propIsOpen : isAdvancedModalOpen;
  const handleClose = () => {
    if (propOnClose) propOnClose();
    setIsAdvancedModalOpen(false);
  };

  if (!isOpen) return null;

  // Regional dialect configurations
  const dialectOptions: Record<string, { id: string; name: string; region: string }[]> = {
    mr: [
      { id: 'standard', name: 'प्रमाण मराठी (Standard Marathi)', region: 'सर्वसाधारण / प्रशासकीय' },
      { id: 'varhadi', name: 'वऱ्हाडी / विदर्भ (Varhadi)', region: 'नागपूर, अमरावती, अकोला' },
      { id: 'khandeshi', name: 'खानदेशी / अहिराणी (Khandeshi)', region: 'जळगाव, धुळे, नंदुरबार' },
      { id: 'marathwada', name: 'मराठवाडी (Marathwadi)', region: 'छ. संभाजीनगर, नांदेड, लातूर' },
      { id: 'paschim', name: 'पश्चिम महाराष्ट्र (Deshi)', region: 'पुणे, सातारा, कोल्हापूर, सांगली' }
    ],
    hi: [
      { id: 'standard', name: 'मानक हिन्दी (Standard Hindi)', region: 'राष्ट्रीय / प्रशासनिक' },
      { id: 'haryanvi', name: 'हरियाणवी (Haryanvi)', region: 'करनाल, कुरुक्षेत्र, रोहतक' },
      { id: 'bhojpuri', name: 'भोजपुरी / पूर्वांचल (Bhojpuri)', region: 'पूर्वी उत्तर प्रदेश, बिहार' },
      { id: 'awadhi', name: 'अवधी (Awadhi)', region: 'मध्य उत्तर प्रदेश, लखनऊ' },
      { id: 'malwi', name: 'मालवी / निमाड़ी (Malwi)', region: 'मध्य प्रदेश, मालवा' }
    ],
    pa: [
      { id: 'standard', name: 'ਮਾਝੀ (Standard Majhi)', region: 'ਅੰਮ੍ਰਿਤਸਰ, ਗੁਰਦਾਸਪੁਰ' },
      { id: 'malwai', name: 'ਮਾਲਵੀ (Malwai)', region: 'ਬਠਿੰਡਾ, ਲੁਧਿਆਣਾ, ਪਟਿਆਲਾ' },
      { id: 'doabi', name: 'ਦੁਆਬੀ (Doabi)', region: 'ਜਲੰਧਰ, ਹੁਸ਼ਿਆਰਪੁਰ' }
    ]
  };

  const sampleGreetings: Record<SupportedLanguage, string> = {
    mr: 'शेतकरी राजा पोर्टलवर आपले सहर्ष स्वागत आहे. समृद्ध शेती, सुरक्षित भारत.',
    hi: 'शेतकरी राजा पोर्टल में आपका स्वागत है। समृद्ध कृषि, सुरक्षित भारत।',
    pa: 'ਸ਼ੇਤਕਰੀ ਰਾਜਾ ਪੋਰਟਲ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ। ਖੁਸ਼ਹਾਲ ਖੇਤੀ, ਸੁਰੱਖਿਅਤ ਭਾਰਤ।',
    gu: 'શેતકરી રાજા પોર્ટલમાં આપનું સ્વાગત છે. સમૃદ્ધ ખેતી, સુરક્ષિત ભારત.',
    te: 'షెత్కారీ రాజా పోర్టల్‌కు స్వాగతం. సమృద్ధి వ్యవసాయం, సురక్షిత భారతం.',
    ta: 'ஷேத்காரி ராஜா தளத்திற்கு வரவேற்கிறோம். வளமான விவசாயம், பாதுகாப்பான இந்தியா.',
    kn: 'ಶೇತ್ಕರಿ ರಾಜಾ ಪೋರ್ಟಲ್‌ಗೆ ಸುಸ್ವಾಗತ. ಸಮೃದ್ಧ ಕೃಷಿ, ಸುರಕ್ಷಿತ ಭಾರತ.',
    ml: 'ഷേത്കരി രാജ പോർട്ടലിലേക്ക് സ്വാഗതം. സമൃദ്ധമായ കൃഷി, സുരക്ഷിതമായ ഭാരതം.',
    bn: 'শেতকারী রাজা পোর্টালে স্বাগতম। সমৃদ্ধ কৃষি, নিরাপদ ভারত।',
    or: 'ଶେତକରୀ ରାଜା ପୋର୍ଟାଲକୁ ସ୍ୱାଗତ। ସମୃଦ୍ଧ କୃଷି, ସୁରକ୍ଷିତ ଭାରତ।',
    as: 'শেতকাৰী ৰাজা পৰ্টেললৈ স্বাগতম। সমৃদ্ধ কৃষি, সুৰক্ষিত ভাৰত।',
    en: 'Welcome to Shetkari Raja Portal. Prosperous Agriculture, Secure India.'
  };

  const currentDialects = dialectOptions[currentLanguage] || [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in select-none">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden text-gray-800"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#0F623D] via-[#157A4C] to-[#0A4A2D] text-white px-5 py-4 flex items-center justify-between border-b border-emerald-800 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center border border-white/20 shadow-inner">
              <Globe className="w-5 h-5 text-amber-300 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-extrabold tracking-wide">
                  प्रगत भाषा व व्हॉइस नियंत्रण केंद्र
                </h2>
                <span className="text-[10px] bg-amber-400 text-gray-950 font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                  ADVANCED MULTILINGUAL
                </span>
              </div>
              <p className="text-xs text-emerald-100/90 font-medium">
                १२ अधिकृत भारतीय भाषा • व्हॉइस वाचन सहाय्यक • शेतकरी दृष्टी फॉन्ट
              </p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-2 hover:bg-white/15 rounded-lg text-white/90 hover:text-white transition-colors"
            title="बंद करा (Close)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-6 bg-gray-50/50">
          {/* Quick Voice Bar & Active Summary */}
          <div className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                <Headphones className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-950">
                  ऑडिओ स्क्रीन वाचन (Audio Screen Speaker)
                </p>
                <p className="text-[11px] text-emerald-800">
                  सध्याच्या स्क्रीनची माहिती व आजचे हमीभाव निवडून थेट ऐका
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={readCurrentScreen}
                className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-sm ${
                  isSpeaking
                    ? 'bg-red-600 hover:bg-red-700 text-white ring-2 ring-red-300 animate-pulse'
                    : 'bg-emerald-700 hover:bg-emerald-800 text-white'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <VolumeX className="w-4 h-4" />
                    <span>वाचन थांबवा (Stop Voice)</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-amber-300" />
                    <span>स्क्रीन ऐका (Listen to Screen)</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setVoiceAssistEnabled(!voiceAssistEnabled)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                  voiceAssistEnabled
                    ? 'bg-amber-400 border-amber-500 text-gray-950 font-bold shadow-sm'
                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-100'
                }`}
                title="भाषा बदलताच ऑडिओ घोषणा सुरू/बंद करा"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>{voiceAssistEnabled ? 'ऑडिओ: चालू' : 'ऑडिओ: बंद'}</span>
              </button>
            </div>
          </div>

          {/* Section 1: 12 Official Indian Languages Grid */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs sm:text-sm font-bold text-gray-800 flex items-center gap-2">
                <Languages className="w-4 h-4 text-[#0F623D]" />
                <span>१२ अधिकृत भारतीय भाषा निवडा (Select Indian Language)</span>
              </h3>
              <span className="text-[11px] font-semibold text-gray-500">
                सक्रिय: <strong className="text-[#0F623D]">{supportedLanguages.find(l => l.code === currentLanguage)?.nativeName}</strong>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
              {supportedLanguages.map(lang => {
                const isSelected = lang.code === currentLanguage;
                return (
                  <div
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`relative p-3 rounded-xl border text-left cursor-pointer transition-all duration-150 flex flex-col justify-between group ${
                      isSelected
                        ? 'bg-emerald-50/90 border-[#0F623D] shadow-md ring-2 ring-emerald-500/20'
                        : 'bg-white border-gray-200 hover:border-emerald-300 hover:bg-emerald-50/30'
                    }`}
                  >
                    {/* Top Row: Flag & Selected Check */}
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xl leading-none">{lang.flag}</span>
                      {isSelected ? (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[9px] font-bold flex items-center gap-0.5 shadow-sm">
                          <Check className="w-2.5 h-2.5" />
                          <span>सक्रिय</span>
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={e => {
                            e.stopPropagation();
                            speakText(sampleGreetings[lang.code] || lang.nativeName, lang.code);
                          }}
                          className="p-1 rounded text-gray-400 hover:text-emerald-700 hover:bg-emerald-100/50 transition-colors opacity-0 group-hover:opacity-100"
                          title="नमुना आवाज ऐका (Listen to sample)"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Native Script Name */}
                    <p className={`text-sm font-extrabold leading-tight ${isSelected ? 'text-emerald-950' : 'text-gray-900'}`}>
                      {lang.nativeName}
                    </p>

                    {/* Subtitle / Region */}
                    <p className="text-[10px] text-gray-500 truncate mt-0.5 font-medium">
                      {lang.name} • {lang.state}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: Farmer Readability & Font Scale */}
          <div className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs sm:text-sm font-bold text-gray-800 flex items-center gap-2">
                <Type className="w-4 h-4 text-[#0F623D]" />
                <span>शेतकरी दृष्टी साहाय्य: फॉन्ट आकार (Readability & Sunlight Font Scale)</span>
              </h3>
              <span className="text-[11px] text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                शेतातील उन्हात स्पष्ट वाचनासाठी
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mt-3">
              {[
                { id: 'normal', label: 'सामान्य (100%)', desc: 'डिफॉल्ट संगणक आकार' },
                { id: 'large', label: 'मोठे अक्षर (110%)', desc: 'शेतकरी दृष्टीस अनुकूल (शिफारस)' },
                { id: 'xlarge', label: 'खूप मोठे (120%)', desc: 'मोबाईल सूर्यप्रकाश स्पष्टता' }
              ].map(scaleOpt => {
                const isActive = fontScale === scaleOpt.id;
                return (
                  <button
                    key={scaleOpt.id}
                    type="button"
                    onClick={() => setFontScale(scaleOpt.id as FontScale)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isActive
                        ? 'bg-emerald-50 border-[#0F623D] text-emerald-950 font-bold ring-2 ring-emerald-500/20 shadow-sm'
                        : 'bg-gray-50/50 border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{scaleOpt.label}</span>
                      {isActive && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />}
                    </div>
                    <p className="text-[10px] text-gray-500 mt-1">{scaleOpt.desc}</p>
                  </button>
                );
              })}
            </div>

            {/* Live Sample Text Preview */}
            <div className="mt-3.5 p-3 rounded-lg bg-emerald-900 text-white flex items-center justify-between text-xs shadow-inner">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-300 flex-shrink-0" />
                <span className="font-semibold">
                  थेट नमुना: गहू हमीभाव ₹२,२७५/क्विंटल • ऑनलाइन टोकन व थेट DBT बँक खात्यात जमा
                </span>
              </div>
              <span className="text-[10px] font-mono bg-white/20 px-2 py-0.5 rounded text-emerald-100">
                {fontScale === 'normal' ? '16px' : fontScale === 'large' ? '17.5px' : '19px'}
              </span>
            </div>
          </div>

          {/* Section 3: Regional Dialect Selection (If applicable) */}
          {currentDialects.length > 0 && (
            <div className="p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xs sm:text-sm font-bold text-gray-800 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#0F623D]" />
                  <span>प्रादेशिक बोलीभाषा निवड (Regional Dialect Accent)</span>
                </h3>
                <span className="text-[10px] text-gray-400">स्थानिक भाषा शैली</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2.5">
                {currentDialects.map(dia => {
                  const isDiaSelected = selectedDialect === dia.id;
                  return (
                    <button
                      key={dia.id}
                      type="button"
                      onClick={() => {
                        setSelectedDialect(dia.id);
                        if (voiceAssistEnabled) {
                          speakText(`बोलीभाषा निवडली: ${dia.name}`);
                        }
                      }}
                      className={`p-2.5 rounded-lg border text-left transition-all flex items-center justify-between ${
                        isDiaSelected
                          ? 'bg-emerald-50 border-[#0F623D] text-emerald-950 font-bold ring-1 ring-emerald-500/30'
                          : 'bg-gray-50/50 border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-bold">{dia.name}</p>
                        <p className="text-[10px] text-gray-500">{dia.region}</p>
                      </div>
                      {isDiaSelected && <Check className="w-4 h-4 text-emerald-700" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-gray-100 px-5 py-3 border-t border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>१२ अधिकृत भारतीय भाषा • शेतकरी राजा बहुभाषिक इंजिन</span>
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="px-5 py-2 bg-[#0F623D] hover:bg-[#0A4A2D] text-white font-bold rounded-lg text-xs transition-colors shadow-sm active:scale-95"
          >
            पूर्ण झाले (Done)
          </button>
        </div>
      </div>
    </div>
  );
};
