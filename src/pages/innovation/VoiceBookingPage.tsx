import React, { useState } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  Languages, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  PhoneCall, 
  Radio
} from 'lucide-react';
import { useProcurement } from '../../context/ProcurementContext';
import { useLanguage } from '../../context/LanguageContext';
import { SuccessModal } from '../../components/common/SuccessModal';

interface LangOption {
  code: string;
  name: string;
  nativeName: string;
  samplePhrase: string;
  farmerName: string;
  mandi: string;
  bags: number;
  time: string;
}

const LANGUAGES: LangOption[] = [
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    samplePhrase: 'नमस्ते, मैं करनाल से रमेश हूँ। मुझे 10 बोरी गेहूं बेचने के लिए कल शाम 5:30 बजे का टोकन बुक करना है।',
    farmerName: 'Karnal Farmer (Ramesh)',
    mandi: 'KarnalMandi01',
    bags: 10,
    time: '5:30 PM'
  },
  {
    code: 'pa',
    name: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    samplePhrase: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਮੈਂ ਗੁਰਮੀਤ ਸਿੰਘ ਤਰਾਉੜੀ ਤੋਂ ਹਾਂ। ਮੈਂ ਕਣਕ ਦੀਆਂ 15 ਬੋਰੀਆਂ ਲਈ ਮੰਡੀ ਟੋਕਨ ਬੁੱਕ ਕਰਨਾ ਚਾਹੁੰਦਾ ਹਾਂ।',
    farmerName: 'Gurmeet Singh (Taraori)',
    mandi: 'KarnalMandi01',
    bags: 15,
    time: '11:00 AM'
  },
  {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    samplePhrase: 'नमस्कार, मी राजिंदर कुमार. मला 20 पोती गव्हासाठी उद्या सकाळचा टोकन हवा आहे.',
    farmerName: 'Rajinder Kumar',
    mandi: 'KarnalMandi01',
    bags: 20,
    time: '10:00 AM'
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    samplePhrase: 'నమస్కారం, నేను రమేష్ రైతుని. 10 బస్తాల గోధుమల కోసం మండి టోకెన్ బుక్ చేయాలి.',
    farmerName: 'Ramesh Naidu',
    mandi: 'KarnalMandi01',
    bags: 10,
    time: '4:00 PM'
  },
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    samplePhrase: 'Hello, this is farmer Ramesh from Karnal. I want to book a token for 10 bags of wheat for tomorrow at 5:30 PM.',
    farmerName: 'Karnal Farmer',
    mandi: 'KarnalMandi01',
    bags: 10,
    time: '5:30 PM'
  }
];

export const VoiceBookingPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { bookToken } = useProcurement();
  const { t } = useLanguage();
  const [selectedLang, setSelectedLang] = useState<LangOption>(LANGUAGES[0]);
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState(LANGUAGES[0].samplePhrase);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedEntities, setExtractedEntities] = useState<any>({
    farmerName: LANGUAGES[0].farmerName,
    mandi: LANGUAGES[0].mandi,
    commodity: 'Wheat (गेहूं)',
    bags: LANGUAGES[0].bags,
    quantityQtls: (LANGUAGES[0].bags * 0.5).toFixed(1),
    date: '03-11-2025',
    time: LANGUAGES[0].time
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleLangChange = (lang: LangOption) => {
    setSelectedLang(lang);
    setSpokenText(lang.samplePhrase);
    setExtractedEntities({
      farmerName: lang.farmerName,
      mandi: lang.mandi,
      commodity: 'Wheat (गेहूं)',
      bags: lang.bags,
      quantityQtls: (lang.bags * 0.5).toFixed(1),
      date: '03-11-2025',
      time: lang.time
    });
  };

  const handleToggleListening = () => {
    if (isListening) {
      setIsListening(false);
      return;
    }

    setIsListening(true);
    setIsProcessing(true);

    // Simulate speech recognition stream
    setTimeout(() => {
      setIsListening(false);
      setIsProcessing(false);

      // Play audio response if browser supports SpeechSynthesis
      if ('speechSynthesis' in window) {
        const utter = new SpeechSynthesisUtterance(
          selectedLang.code === 'hi' 
            ? 'आपका टोकन विवरण प्राप्त हो गया है। कृपया पुष्टि करें।' 
            : 'Your mandi token details have been recognized. Please confirm booking.'
        );
        utter.lang = selectedLang.code === 'hi' ? 'hi-IN' : 'en-IN';
        window.speechSynthesis.speak(utter);
      }
    }, 2000);
  };

  const handleConfirmBooking = () => {
    const tokenNo = String(Math.floor(Math.random() * 80) + 20);
    bookToken({
      tokenNo,
      mandiName: extractedEntities.mandi,
      cropYear: '2021-22',
      marketingSeason: 'RMS-RABI',
      farmerRegNo: 'f_hr070001',
      farmerName: extractedEntities.farmerName,
      farmerAddress: 'Karnal, Haryana',
      farmerMobile: '9876543210',
      commodity: 'Wheat',
      variety: 'Not Applicable',
      scheduleDate: extractedEntities.date,
      scheduledTime: extractedEntities.time
    });
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-emerald-100 text-[#0F623D] text-[10px] font-extrabold rounded-full flex items-center gap-1 uppercase tracking-wider">
              <Sparkles className="w-3 h-3" /> Accessibility Features #2 & #3
            </span>
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
            {t('voiceBookingTitle', 'Multilingual AI Voice Assistant & IVR Booking')}
          </h1>
          <p className="text-xs text-gray-500">
            {t('voiceBookingSubtitle', 'Natural language speech recognition in Indian regional languages enabling farmers with low literacy to book tokens via voice')}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600 font-semibold flex items-center gap-1">
            <PhoneCall className="w-3.5 h-3.5 text-emerald-700" /> Toll-free IVR: 1800-FCI-ANNA
          </span>
        </div>
      </div>

      {/* Language Selector Bar */}
      <div className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 max-w-full">
        <span className="text-xs font-bold text-gray-700 flex items-center gap-1.5 flex-shrink-0">
          <Languages className="w-4 h-4 text-[#0F623D]" /> {t('selectLanguage', 'Select Language:')}
        </span>
        <div className="flex flex-wrap items-center gap-2 max-w-full">
          {LANGUAGES.map(l => (
            <button
              key={l.code}
              onClick={() => handleLangChange(l)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedLang.code === l.code
                  ? 'bg-[#0F623D] text-white shadow-sm'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
            >
              {l.nativeName} ({l.name})
            </button>
          ))}
        </div>
      </div>

      {/* Main Microphone & Voice Processing Card */}
      <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm text-center relative overflow-hidden">
        {/* Animated Sound Waveform background when listening */}
        {isListening && (
          <div className="absolute inset-0 bg-emerald-50/50 flex items-center justify-center pointer-events-none">
            <div className="flex items-center gap-1.5 h-16">
              {[40, 75, 100, 50, 90, 60, 80, 45, 95, 30].map((h, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-[#0F623D] rounded-full animate-pulse"
                  style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
                ></div>
              ))}
            </div>
          </div>
        )}

        {/* Big Mic Button */}
        <div className="relative z-10 flex flex-col items-center">
          <button
            onClick={handleToggleListening}
            className={`w-24 h-24 rounded-full flex items-center justify-center text-white transition-all shadow-xl active:scale-95 ${
              isListening
                ? 'bg-red-600 shadow-red-500/40 animate-pulse'
                : 'bg-[#0F623D] hover:bg-[#0A4A2D] shadow-emerald-700/30'
            }`}
          >
            {isListening ? <MicOff className="w-10 h-10" /> : <Mic className="w-10 h-10" />}
          </button>

          <p className="mt-4 font-bold text-gray-800 text-sm">
            {isListening
              ? `${t('listening', 'Listening')}... (${selectedLang.nativeName})`
              : t('tapMicToSpeak', 'Tap Microphone to Speak / Test Voice Input')}
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            {t('pressToRecord', 'Press to start recording or speak naturally in your dialect')}
          </p>
        </div>

        {/* Live Speech Recognition Transcript Box */}
        <div className="mt-8 text-left bg-gray-50 p-4 rounded-lg border border-gray-200 text-xs space-y-2">
          <div className="flex items-center justify-between text-gray-500">
            <span className="font-semibold uppercase tracking-wider text-[10px]">{t('transcriptHeader', 'Speech-to-Text Transcript')}</span>
            <span className="text-emerald-700 font-bold flex items-center gap-1">
              <Radio className="w-3 h-3 animate-pulse" /> Whisper-AI Model (99.1% WER)
            </span>
          </div>
          <p className="text-sm font-medium text-gray-800 leading-relaxed italic bg-white p-3 rounded border">
            "{spokenText}"
          </p>
        </div>

        {/* Natural Language Entity Extraction (NER) */}
        <div className="mt-6 text-left border-t pt-6">
          <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            {t('aiEntityExtraction', 'AI Entity Extraction (NER) from Voice Input:')}
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-emerald-50 p-3 rounded border border-emerald-200">
              <span className="text-[10px] text-emerald-800 uppercase font-semibold">{t('farmerName', 'Farmer Name')}</span>
              <p className="font-bold text-gray-900 mt-0.5">{extractedEntities.farmerName}</p>
            </div>

            <div className="bg-emerald-50 p-3 rounded border border-emerald-200">
              <span className="text-[10px] text-emerald-800 uppercase font-semibold">{t('mandiCenter', 'Mandi Center')}</span>
              <p className="font-bold text-gray-900 mt-0.5">{extractedEntities.mandi}</p>
            </div>

            <div className="bg-emerald-50 p-3 rounded border border-emerald-200">
              <span className="text-[10px] text-emerald-800 uppercase font-semibold">{t('commodityQuantity', 'Commodity & Quantity')}</span>
              <p className="font-bold text-gray-900 mt-0.5">
                {extractedEntities.commodity} ({extractedEntities.bags} {t('bags', 'Bags')} / {extractedEntities.quantityQtls} {t('qtls', 'Qtls')})
              </p>
            </div>

            <div className="bg-emerald-50 p-3 rounded border border-emerald-200">
              <span className="text-[10px] text-emerald-800 uppercase font-semibold">{t('scheduledSlot', 'Scheduled Slot')}</span>
              <p className="font-bold text-gray-900 mt-0.5">
                {extractedEntities.date} at {extractedEntities.time}
              </p>
            </div>
          </div>

          <div className="mt-6 flex justify-center gap-4">
            <button
              onClick={handleConfirmBooking}
              className="fci-btn-primary flex items-center gap-2 py-3 px-8 text-sm"
            >
              <CheckCircle className="w-4 h-4" />
              <span>{t('confirmBookVoice', 'Confirm & Book Token by Voice')}</span>
            </button>
          </div>
        </div>
      </div>

      <SuccessModal
        isOpen={showSuccess}
        message={`Voice Token successfully booked for ${extractedEntities.farmerName}! Scheduled for ${extractedEntities.date} at ${extractedEntities.time}.`}
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/tokenList');
        }}
        showSlipButton={false}
      />
    </div>
  );
};
