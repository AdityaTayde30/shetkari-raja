import React, { useState, useEffect, useMemo } from 'react';
import { 
  Users, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  Volume2, 
  VolumeX, 
  RefreshCw, 
  Truck, 
  Scale, 
  ArrowRight, 
  Compass, 
  Building2, 
  ShieldCheck, 
  ChevronRight, 
  Sparkles, 
  Radio, 
  Bell, 
  Phone,
  Layers,
  Zap,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { useProcurement } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';
import { MandiToken } from '../types';

export const LiveQueuePositionPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { tokens, activeMandi, currentUser } = useProcurement();
  const { t } = useLanguage();

  // Selected token for the user (defaults to token 7 or first token)
  const [selectedTokenNo, setSelectedTokenNo] = useState<string>(() => {
    return tokens[0]?.tokenNo || '7';
  });

  // Current active serving token index (for simulation)
  const [currentServingIndex, setCurrentServingIndex] = useState<number>(0);
  const [autoSimulate, setAutoSimulate] = useState<boolean>(false);
  const [lastAnnouncedToken, setLastAnnouncedToken] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'queue' | 'stages' | 'gates'>('queue');

  // Build sorted queue list from procurement tokens
  const queueList = useMemo(() => {
    return tokens.map((token, index) => {
      // Determine simulated queue status
      let queueStatus: 'SERVING' | 'NEXT' | 'WAITING' | 'COMPLETED' = 'WAITING';
      if (index < currentServingIndex) {
        queueStatus = 'COMPLETED';
      } else if (index === currentServingIndex) {
        queueStatus = 'SERVING';
      } else if (index === currentServingIndex + 1) {
        queueStatus = 'NEXT';
      }

      // Stage progression based on token data or queue position
      let stage: 'BOOKED' | 'GATE' | 'QUALITY' | 'WEIGHMENT' | 'PAYMENT' = 'BOOKED';
      if (token.payment?.status === 'Success') {
        stage = 'PAYMENT';
      } else if (token.weighment) {
        stage = 'PAYMENT';
      } else if (token.quality) {
        stage = 'WEIGHMENT';
      } else if (queueStatus === 'SERVING' || queueStatus === 'NEXT') {
        stage = 'QUALITY';
      } else if (index === currentServingIndex + 2) {
        stage = 'GATE';
      }

      return {
        ...token,
        queueNumber: index + 1,
        queueStatus,
        stage,
        gateNo: `गेट क्र. ${(index % 3) + 1} (Gate ${(index % 3) + 1})`,
        scaleNo: `काटा क्र. ${(index % 2) + 1} (Scale ${(index % 2) + 1})`,
        vehicleNo: `MH-12-FK-${1000 + (index * 137) % 9000}`,
        estimatedMinutes: Math.max(2, (index - currentServingIndex) * 8)
      };
    });
  }, [tokens, currentServingIndex]);

  // Active serving token
  const activeServing = queueList[currentServingIndex] || queueList[0];

  // User's selected token details
  const userTokenData = queueList.find(q => q.tokenNo === selectedTokenNo) || queueList[0];
  const userIndexInQueue = queueList.findIndex(q => q.tokenNo === selectedTokenNo);
  const vehiclesAhead = Math.max(0, userIndexInQueue - currentServingIndex);
  const isUserCurrentlyServing = userIndexInQueue === currentServingIndex;
  const isUserCompleted = userIndexInQueue < currentServingIndex;

  // Auto-simulation timer
  useEffect(() => {
    if (!autoSimulate) return;
    const interval = setInterval(() => {
      setCurrentServingIndex(prev => (prev + 1) % queueList.length);
    }, 12000);
    return () => clearInterval(interval);
  }, [autoSimulate, queueList.length]);

  // Voice Announcement Buzzer using SpeechSynthesis
  const announceCurrentToken = (tokenToAnnounce = activeServing) => {
    if (!('speechSynthesis' in window) || !tokenToAnnounce) return;
    window.speechSynthesis.cancel();

    const text = `लक्ष द्या! शेतकरी राजा खरेदी केंद्र ${activeMandi?.name || 'मंडी'}. टोकन क्रमांक ${tokenToAnnounce.tokenNo}, शेतकरी ${tokenToAnnounce.farmerName}, कृपया ${tokenToAnnounce.scaleNo} वर वाहन घेऊन यावे.`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'mr-IN'; // Marathi, fallbacks smoothly
    utterance.rate = 0.92;
    utterance.pitch = 1.05;

    utterance.onstart = () => {
      setSpeaking(true);
      setLastAnnouncedToken(tokenToAnnounce.tokenNo);
    };
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      {/* 1. Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 bg-red-100 text-red-700 text-[10px] font-extrabold rounded-full flex items-center gap-1.5 uppercase tracking-wider animate-pulse border border-red-200">
              <Radio className="w-3 h-3 text-red-600 animate-ping" />
              <span>LIVE QUEUE TRACKER</span>
            </span>
            <span className="px-2.5 py-0.5 bg-emerald-100 text-[#0F623D] text-[10px] font-bold rounded-full border border-emerald-200">
              {activeMandi?.name || 'Karnal Central Yard'}
            </span>
            <span className="px-2.5 py-0.5 bg-gray-100 text-gray-700 text-[10px] font-medium rounded-full">
              एकूण वाहने: {queueList.length}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <span>थेट रांगेतील नंबर व स्थिती</span>
            <span className="text-sm font-normal text-gray-500 hidden sm:inline">(Live Mandi Queue Position)</span>
          </h1>
          <p className="text-xs text-gray-500 max-w-2xl mt-0.5">
            शेतकऱ्यांसाठी वजनकाटा व धान्य तपासणी रांगेतील थेट क्रमांक, आधी असणारी वाहने आणि अंदाजे वेळ.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => announceCurrentToken()}
            disabled={speaking}
            className="px-3.5 py-2 bg-amber-400 hover:bg-amber-300 active:scale-95 text-gray-950 rounded-xl text-xs font-black shadow-sm transition-all flex items-center gap-1.5 border border-amber-500/40"
            title="ऑडिओ घोषणा ऐका (Play Audio Announcement)"
          >
            <Volume2 className={`w-4 h-4 ${speaking ? 'animate-bounce text-red-700' : 'text-gray-900'}`} />
            <span>{speaking ? 'घोषणा सुरू आहे...' : '📢 आवाज घोषणा (Listen)'}</span>
          </button>

          <button
            onClick={() => setAutoSimulate(!autoSimulate)}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
              autoSimulate
                ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border-gray-300'
            }`}
            title="रांग ऑटो-सिम्युलेशन (Auto Advance Queue every 12s)"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${autoSimulate ? 'animate-spin' : ''}`} />
            <span>{autoSimulate ? 'ऑटो-रिफ्रेश सुरू' : 'सिम्युलेशन'}</span>
          </button>
        </div>
      </div>

      {/* 2. Top Grid: Live Serving Now vs Your Token Status */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        
        {/* Left: Active Serving Token at Mandi (5 cols) */}
        <div className="md:col-span-5 bg-gradient-to-br from-[#093D25] via-[#0F623D] to-emerald-900 text-white p-5 rounded-3xl shadow-xl border border-emerald-500/30 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-emerald-400/10 pointer-events-none blur-2xl" />
          
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black bg-amber-400 text-gray-950 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                सध्या सुरू असलेला नंबर (SERVING NOW)
              </span>
              <span className="text-[11px] font-mono bg-white/10 px-2.5 py-0.5 rounded-lg border border-white/10">
                {activeServing?.scaleNo}
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-4xl sm:text-5xl font-black text-amber-300 tracking-tight font-mono">
                #{activeServing?.tokenNo}
              </span>
              <span className="text-xs text-emerald-200 font-medium">
                (रांगेतील क्र. {activeServing?.queueNumber})
              </span>
            </div>

            <div className="mt-3 bg-white/10 backdrop-blur-sm p-3.5 rounded-2xl border border-white/15 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-emerald-200">शेतकरी नाव:</span>
                <span className="font-bold text-white truncate max-w-[180px]">{activeServing?.farmerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-200">धान्य / जात:</span>
                <span className="font-semibold text-white">{activeServing?.commodity} ({activeServing?.variety})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-200">वाहन क्रमांक:</span>
                <span className="font-mono text-amber-200 font-bold">{activeServing?.vehicleNo}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-emerald-200">सध्याचा टप्पा:</span>
                <span className="bg-emerald-400/20 text-amber-300 font-bold px-2 py-0.5 rounded text-[11px]">
                  ⚖️ वजनकाटा नोंद (Gross Weighment)
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-emerald-700/50 flex items-center justify-between text-xs">
            <span className="text-emerald-200 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>पुढील टोकन: <strong>#{queueList[currentServingIndex + 1]?.tokenNo || 'पूर्ण'}</strong></span>
            </span>
            <button
              onClick={() => announceCurrentToken(activeServing)}
              className="text-amber-300 hover:text-white font-bold flex items-center gap-1 transition-colors underline text-[11px]"
            >
              पुन्हा पुकारा (Re-Announce)
            </button>
          </div>
        </div>

        {/* Right: Farmer's Selected Token & Position (7 cols) */}
        <div className="md:col-span-7 bg-white p-5 rounded-3xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            {/* Token Selector Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#0F623D]" />
                <span className="text-xs font-bold text-gray-700">तुमचा टोकन क्रमांक निवडा:</span>
              </div>
              <select
                value={selectedTokenNo}
                onChange={e => setSelectedTokenNo(e.target.value)}
                className="fci-select text-xs font-black text-[#0F623D] bg-emerald-50 border-emerald-300 py-1.5 px-3 rounded-xl cursor-pointer"
              >
                {tokens.map((tok, idx) => (
                  <option key={tok.id} value={tok.tokenNo}>
                    टोकन #{tok.tokenNo} - {tok.farmerName} ({tok.commodity})
                  </option>
                ))}
              </select>
            </div>

            {/* Main Status Display */}
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
              {/* Box 1: Position in Queue */}
              <div className={`p-3.5 rounded-2xl border text-center transition-all ${
                isUserCurrentlyServing
                  ? 'bg-emerald-500 text-white border-emerald-600 shadow-md'
                  : 'bg-emerald-50/70 border-emerald-200 text-gray-800'
              }`}>
                <span className={`text-[10px] font-bold block uppercase tracking-wider ${isUserCurrentlyServing ? 'text-emerald-100' : 'text-emerald-700'}`}>
                  रांगेतील क्रमांक
                </span>
                <span className="text-3xl sm:text-4xl font-black block my-0.5">
                  {isUserCompleted ? '✅ पूर्ण' : isUserCurrentlyServing ? 'आता तुमचा नंबर!' : `#${vehiclesAhead + 1}`}
                </span>
                <span className={`text-[10px] font-semibold ${isUserCurrentlyServing ? 'text-amber-200' : 'text-gray-500'}`}>
                  {isUserCompleted ? 'व्यवहार पूर्ण झाला' : isUserCurrentlyServing ? 'कृपया काट्यावर या' : 'तुमचा क्रमांक'}
                </span>
              </div>

              {/* Box 2: Vehicles Ahead */}
              <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-center">
                <span className="text-[10px] font-bold text-amber-800 block uppercase tracking-wider">
                  तुमच्या आधी वाहने
                </span>
                <span className="text-3xl sm:text-4xl font-black text-amber-900 block my-0.5">
                  {isUserCompleted ? '०' : vehiclesAhead}
                </span>
                <span className="text-[10px] text-amber-700 font-semibold">
                  {vehiclesAhead === 0 ? 'रांगेत पुढचे तुम्हीच' : `${vehiclesAhead} ट्रॅक्टर / वाहने बाकी`}
                </span>
              </div>

              {/* Box 3: Estimated Time */}
              <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-indigo-50/70 border border-indigo-200 text-center">
                <span className="text-[10px] font-bold text-indigo-800 block uppercase tracking-wider">
                  अंदाजे वेळ (WAIT)
                </span>
                <span className="text-3xl sm:text-4xl font-black text-indigo-900 block my-0.5">
                  {isUserCompleted ? '० मिनिटे' : isUserCurrentlyServing ? '० मिनिटे' : `~${vehiclesAhead * 8} मि.`}
                </span>
                <span className="text-[10px] text-indigo-700 font-semibold">
                  {isUserCompleted ? 'वेळ पूर्ण' : isUserCurrentlyServing ? 'सध्या सुरू आहे' : 'प्रति वाहन ~८ मिनिटे'}
                </span>
              </div>
            </div>

            {/* Yard Assignment Info Strip */}
            <div className="mt-3 p-3 bg-gray-50 rounded-2xl border border-gray-200 flex flex-wrap items-center justify-between text-xs text-gray-700 gap-2">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>नियुक्त गेट: <strong>{userTokenData?.gateNo}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Scale className="w-4 h-4 text-[#0F623D] flex-shrink-0" />
                <span>वजनकाटा: <strong>{userTokenData?.scaleNo}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span>वाहन: <strong className="font-mono">{userTokenData?.vehicleNo}</strong></span>
              </div>
            </div>
          </div>

          {/* Quick Action Navigation */}
          <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] text-gray-500 font-medium">
              टोकन शेड्युल: <strong>{userTokenData?.scheduleDate} • {userTokenData?.scheduledTime}</strong>
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('/mandiProcurement/paymentStatus')}
                className="px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-[#0F623D] rounded-xl text-xs font-bold transition flex items-center gap-1"
              >
                <span>पेमेंट स्थिती तपासा</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Five-Stage Mandi Process Progress Bar */}
      <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black text-gray-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#0F623D]" />
            <span>मंडी खरेदी प्रक्रिया प्रगती (Token Lifecycle Tracker)</span>
          </h3>
          <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
            टोकन #{userTokenData?.tokenNo} साठी
          </span>
        </div>

        {/* 5 Stages Horizontal Stepper */}
        <div className="grid grid-cols-5 gap-1.5 sm:gap-2 pt-2 text-center select-none">
          {[
            { id: 'BOOKED', num: '१', title: 'टोकन बुक', sub: 'नोंदणी मंजूर', icon: '🎫' },
            { id: 'GATE', num: '२', title: 'गेट आगमन', sub: 'वाहन इनवर्ड', icon: '🚜' },
            { id: 'QUALITY', num: '३', title: 'AI प्रतवारी', sub: 'FAQ तपासणी', icon: '🔍' },
            { id: 'WEIGHMENT', num: '४', title: 'वजनकाटा', sub: 'काट्यावर मोजणी', icon: '⚖️' },
            { id: 'PAYMENT', num: '५', title: 'पेमेंट व DBT', sub: 'खात्यात जमा', icon: '💰' }
          ].map((stageItem, idx) => {
            const stagesOrder = ['BOOKED', 'GATE', 'QUALITY', 'WEIGHMENT', 'PAYMENT'];
            const currentStageIndex = stagesOrder.indexOf(userTokenData?.stage || 'BOOKED');
            const isCompleted = idx < currentStageIndex || (idx === currentStageIndex && isUserCompleted);
            const isCurrent = idx === currentStageIndex && !isUserCompleted;

            return (
              <div 
                key={stageItem.id}
                className={`p-2.5 sm:p-3 rounded-2xl border transition-all flex flex-col items-center justify-between ${
                  isCurrent 
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-md ring-2 ring-emerald-400/40 scale-102' 
                    : isCompleted
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-gray-50 border-gray-200 text-gray-400'
                }`}
              >
                <div className="text-base sm:text-xl mb-1">{stageItem.icon}</div>
                <strong className="text-[11px] sm:text-xs font-black leading-tight block">
                  {stageItem.title}
                </strong>
                <span className={`text-[9px] sm:text-[10px] mt-0.5 ${isCurrent ? 'text-amber-200' : 'opacity-80'}`}>
                  {isCurrent ? '● सध्या सुरू' : isCompleted ? '✓ पूर्ण' : stageItem.sub}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Complete Live Queue Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3 bg-gray-50/60">
          <div>
            <h3 className="text-sm sm:text-base font-black text-gray-900 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#0F623D]" />
              <span>मंडी यार्ड प्रत्यक्ष रांग यादी (Live Queue Feed)</span>
            </h3>
            <p className="text-xs text-gray-500">
              प्रत्येक वाहनाचा रांगेतील नंबर, वजनकाटा काउंटर आणि थेट स्थिती.
            </p>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-semibold">
            <span className="flex items-center gap-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-lg text-[10px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping"></span>
              सध्या सुरू ({queueList.filter(q => q.queueStatus === 'SERVING').length})
            </span>
            <span className="flex items-center gap-1 px-2.5 py-1 bg-amber-100 text-amber-800 rounded-lg text-[10px] font-bold">
              प्रतीक्षेत ({queueList.filter(q => q.queueStatus === 'WAITING' || q.queueStatus === 'NEXT').length})
            </span>
          </div>
        </div>

        {/* Responsive Queue Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-700">
            <thead className="bg-gray-100/80 text-[11px] font-black text-gray-600 uppercase border-b border-gray-200">
              <tr>
                <th className="py-3 px-4">रांग क्र. (Pos)</th>
                <th className="py-3 px-4">टोकन क्र.</th>
                <th className="py-3 px-4">शेतकरी नाव</th>
                <th className="py-3 px-4">धान्य / जात</th>
                <th className="py-3 px-4">वाहन क्र.</th>
                <th className="py-3 px-4">वजनकाटा</th>
                <th className="py-3 px-4">स्थिती</th>
                <th className="py-3 px-4 text-right">कृती</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {queueList.map((item, idx) => {
                const isSelected = item.tokenNo === selectedTokenNo;
                const isServing = item.queueStatus === 'SERVING';
                const isNext = item.queueStatus === 'NEXT';
                const isDone = item.queueStatus === 'COMPLETED';

                return (
                  <tr 
                    key={item.id}
                    className={`transition-colors ${
                      isSelected
                        ? 'bg-amber-50/80 font-semibold'
                        : isServing
                          ? 'bg-emerald-50/60'
                          : 'hover:bg-gray-50'
                    }`}
                  >
                    {/* Position */}
                    <td className="py-3 px-4">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black font-mono ${
                        isServing 
                          ? 'bg-[#0F623D] text-white shadow-sm ring-2 ring-emerald-400' 
                          : isNext 
                            ? 'bg-amber-400 text-gray-950 font-bold'
                            : isDone
                              ? 'bg-gray-200 text-gray-500'
                              : 'bg-gray-100 text-gray-700'
                      }`}>
                        {item.queueNumber}
                      </span>
                    </td>

                    {/* Token No */}
                    <td className="py-3 px-4 font-mono font-black text-gray-900">
                      <div className="flex items-center gap-1.5">
                        <span>#{item.tokenNo}</span>
                        {isSelected && (
                          <span className="px-1.5 py-0.2 bg-amber-400 text-gray-950 text-[9px] font-black rounded">YOU</span>
                        )}
                      </div>
                    </td>

                    {/* Farmer Name */}
                    <td className="py-3 px-4">
                      <div className="font-bold text-gray-800">{item.farmerName}</div>
                      <div className="text-[10px] text-gray-400 font-mono">{item.farmerMobile || '9876543210'}</div>
                    </td>

                    {/* Commodity */}
                    <td className="py-3 px-4">
                      <span className="font-semibold text-gray-800">{item.commodity}</span>
                      <span className="block text-[10px] text-gray-500">{item.variety}</span>
                    </td>

                    {/* Vehicle */}
                    <td className="py-3 px-4 font-mono text-[11px] text-gray-700">
                      {item.vehicleNo}
                    </td>

                    {/* Scale */}
                    <td className="py-3 px-4 text-[11px]">
                      <span className="font-medium text-gray-800">{item.scaleNo}</span>
                      <span className="block text-[10px] text-gray-400">{item.gateNo}</span>
                    </td>

                    {/* Status Badge */}
                    <td className="py-3 px-4">
                      {isServing ? (
                        <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full font-black text-[10px] flex items-center gap-1 w-fit border border-emerald-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping"></span>
                          सध्या सुरू (NOW)
                        </span>
                      ) : isNext ? (
                        <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full font-bold text-[10px] w-fit block border border-amber-300">
                          पुढील नंबर (NEXT)
                        </span>
                      ) : isDone ? (
                        <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full font-medium text-[10px] w-fit block">
                          ✓ पूर्ण झाले (DONE)
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full font-medium text-[10px] w-fit block">
                          प्रतीक्षेत (~{item.estimatedMinutes} मि.)
                        </span>
                      )}
                    </td>

                    {/* Action */}
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelectedTokenNo(item.tokenNo)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                          isSelected
                            ? 'bg-[#0F623D] text-white'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                        }`}
                      >
                        {isSelected ? 'निवडले आहे' : 'ट्रॅक करा'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Help Strip for Farmers */}
      <div className="bg-gradient-to-r from-amber-500/10 via-emerald-500/10 to-amber-500/10 p-4 rounded-2xl border border-amber-300/40 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-[#0F623D]" />
          <span className="text-gray-800 font-medium">
            रांगेबाबत काही अडचण असल्यास मंडी हेल्पलाईन: <strong className="font-mono text-[#0F623D]">१८००-२३३-१९४७</strong> वर संपर्क करा.
          </span>
        </div>
        <button
          onClick={() => onNavigate('/mandiProcurement/paymentStatus')}
          className="fci-btn-primary py-1.5 px-3 text-xs flex items-center gap-1 font-bold"
        >
          <span>थेट पेमेंट स्थितीकडे जा</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
