import React, { useState, useEffect } from 'react';
import { 
  Smartphone, 
  Download, 
  X, 
  QrCode, 
  Share2, 
  CheckCircle2, 
  ExternalLink, 
  Wifi, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Check, 
  Copy,
  Info
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const PwaInstallModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [deviceTab, setDeviceTab] = useState<'android' | 'ios' | 'qr'>('android');

  const localNetworkUrl = typeof window !== 'undefined'
    ? (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' 
        ? 'http://30.0.30.58:3000' 
        : window.location.origin)
    : 'http://30.0.30.58:3000';

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Detect if already launched as PWA
    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone) {
      setIsInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  if (!isOpen) return null;

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
        onClose();
      }
    } else {
      setDeviceTab('android');
    }
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(localNetworkUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-gray-200 space-y-5 animate-in fade-in zoom-in duration-200 text-gray-800">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#0F623D] flex items-center justify-center shadow-lg border border-amber-400/40 p-2">
              <img src="/pwa-192x192.png" alt="Shetkari Raja App Icon" className="w-full h-full object-contain rounded-xl" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-black text-lg text-gray-900 leading-tight">
                  शेतकरी राजा मोबाईल अ‍ॅप
                </h2>
                <span className="bg-emerald-100 text-[#0F623D] text-[10px] font-black px-2 py-0.5 rounded-full border border-emerald-300">
                  PWA APP
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                Install as Android / iPhone App on your Phone
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1-Click Native Install Button (if supported by browser) */}
        {deferredPrompt ? (
          <div className="bg-gradient-to-r from-emerald-800 to-[#0F623D] text-white p-4 rounded-2xl shadow-md space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-black text-amber-300 uppercase tracking-wide">
              <Sparkles className="w-4 h-4" />
              <span>थेट १-क्लिक इन्स्टॉलेशन उपलब्ध!</span>
            </div>
            <p className="text-xs text-emerald-100">
              आपल्या फोनवर किंवा कॉम्प्युटरवर 'शेतकरी राजा' थेट स्वतंत्र अ‍ॅप म्हणून स्थापित करा. प्ले स्टोअरशिवाय थेट इन्स्टॉल होईल!
            </p>
            <button
              onClick={handleInstallClick}
              className="w-full py-3 bg-amber-400 hover:bg-amber-300 text-gray-950 rounded-xl font-black text-xs shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>आताच मोबाईल अ‍ॅप इन्स्टॉल करा (Install Now)</span>
            </button>
          </div>
        ) : null}

        {/* Device Mode Switcher */}
        <div className="flex items-center justify-center gap-1 bg-gray-100 p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => setDeviceTab('android')}
            className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              deviceTab === 'android'
                ? 'bg-white text-gray-950 shadow-sm font-black'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span>🤖</span>
            <span>Android (Chrome)</span>
          </button>
          <button
            onClick={() => setDeviceTab('ios')}
            className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              deviceTab === 'ios'
                ? 'bg-white text-gray-950 shadow-sm font-black'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <span>🍎</span>
            <span>iPhone (Safari)</span>
          </button>
          <button
            onClick={() => setDeviceTab('qr')}
            className={`flex-1 py-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              deviceTab === 'qr'
                ? 'bg-white text-gray-950 shadow-sm font-black'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <QrCode className="w-3.5 h-3.5 text-[#0F623D]" />
            <span>फोनवर उघडा (Link / QR)</span>
          </button>
        </div>

        {/* Tab 1: Android Instructions */}
        {deviceTab === 'android' && (
          <div className="space-y-3 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200/60 text-xs">
            <h4 className="font-extrabold text-[#0F623D] flex items-center gap-1.5">
              <span>🤖 Android फोनवर अ‍ॅप इन्स्टॉल कसे करावे (Steps):</span>
            </h4>
            <ol className="space-y-2.5 text-gray-700">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#0F623D] text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                  १
                </span>
                <div>
                  आपल्या मोबाईलमधील <strong>Google Chrome</strong> ब्राउझरमध्ये ही वेबसाइट उघडा.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#0F623D] text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                  २
                </span>
                <div>
                  स्क्रीनच्या वरच्या उजव्या कोपऱ्यातील <strong>तीन ठिपके (⋮ Menu)</strong> वर टॅप करा.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#0F623D] text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                  ३
                </span>
                <div>
                  सूचीमधून <strong>'Install app' (अ‍ॅप इन्स्टॉल करा)</strong> किंवा <strong>'Add to Home screen' (होम स्क्रीनवर जोडा)</strong> निवडा.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-[#0F623D] text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                  ४
                </span>
                <div>
                  <strong>'Install'</strong> बटनावर दाबा. 'शेतकरी राजा'चे चिन्ह (Icon) थेट आपल्या मोबाईलच्या ॲप्स यादीमध्ये येईल!
                </div>
              </li>
            </ol>
          </div>
        )}

        {/* Tab 2: iPhone / iOS Instructions */}
        {deviceTab === 'ios' && (
          <div className="space-y-3 bg-amber-50/60 p-4 rounded-2xl border border-amber-200 text-xs">
            <h4 className="font-extrabold text-amber-900 flex items-center gap-1.5">
              <span>🍎 iPhone / iPad वर अ‍ॅप इन्स्टॉल कसे करावे (Steps):</span>
            </h4>
            <ol className="space-y-2.5 text-gray-700">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                  १
                </span>
                <div>
                  आपल्या iPhone मधील <strong>Safari</strong> ब्राउझरमध्ये वेबसाइट उघडा.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                  २
                </span>
                <div>
                  स्क्रीनच्या तळाशी असलेल्या <strong>Share बटणावर (चौकोनात वर जाणारा बाण ⎋)</strong> टॅप करा.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                  ३
                </span>
                <div>
                  खाली स्क्रोल करून <strong>'Add to Home Screen' (होम स्क्रीनवर जोडा)</strong> निवडा.
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0 mt-0.5">
                  ४
                </span>
                <div>
                  उजव्या कोपऱ्यातील <strong>'Add'</strong> दाबा. अ‍ॅप थेट होम स्क्रीनवर स्थापित होईल!
                </div>
              </li>
            </ol>
          </div>
        )}

        {/* Tab 3: Open on Mobile Phone Right Now */}
        {deviceTab === 'qr' && (
          <div className="space-y-3 bg-gray-50 p-4 rounded-2xl border border-gray-200 text-xs">
            <div className="text-center space-y-2">
              <div className="inline-block p-3 bg-white rounded-xl shadow-md border border-gray-200">
                {/* Visual Scannable QR Code Display */}
                <div className="w-40 h-40 mx-auto bg-white flex flex-col items-center justify-center rounded-xl p-1 relative overflow-hidden border border-emerald-300 shadow-inner">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(localNetworkUrl)}`}
                    alt="Scan QR to open app on mobile" 
                    className="w-full h-full object-contain rounded-lg"
                    loading="lazy"
                  />
                </div>
              </div>
              <p className="text-[11px] text-gray-600 font-semibold">
                आपल्या मोबाईल कॅमेऱ्याने किंवा गुगल लेन्सने (Google Lens) हा QR कोड स्कॅन करा आणि थेट उघडा
              </p>
            </div>

            {/* Direct Local Link */}
            <div className="bg-white p-2.5 rounded-xl border border-gray-300 flex items-center justify-between gap-2">
              <div className="truncate font-mono text-[11px] text-gray-800">
                {localNetworkUrl}
              </div>
              <button
                onClick={copyUrl}
                className="px-2.5 py-1.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-colors flex-shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-amber-300" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'कॉपी झाले!' : 'कॉपी करा'}</span>
              </button>
            </div>
            <p className="text-[10px] text-gray-500 italic text-center">
              * मोबाईल आणि लॅपटॉप एकाच वायफाय (Wi-Fi) किंवा मोबाईल हॉटस्पॉटवर जोडलेले असावेत.
            </p>
          </div>
        )}

        {/* Features Highlights */}
        <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-gray-600 pt-1">
          <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-base block mb-0.5">⚡</span>
            <strong className="block text-gray-800">अतिजलद गती</strong>
            <span>कमी इंटरनेटवरही चालते</span>
          </div>
          <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-base block mb-0.5">📦</span>
            <strong className="block text-gray-800">० एमबी जागा</strong>
            <span>मेमरी फुल होत नाही</span>
          </div>
          <div className="p-2 bg-gray-50 rounded-xl border border-gray-100">
            <span className="text-base block mb-0.5">🔔</span>
            <strong className="block text-gray-800">थेट सूचना</strong>
            <span>बाजार भाव व टोकन अलर्ट</span>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 flex items-center justify-between border-t border-gray-100">
          <div className="text-[11px] text-gray-500 flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>अधिकृत शासकीय सुरक्षित PWA</span>
          </div>
          <button
            onClick={onClose}
            className="py-2 px-5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold rounded-xl text-xs transition-colors"
          >
            समजले (Got it)
          </button>
        </div>
      </div>
    </div>
  );
};
