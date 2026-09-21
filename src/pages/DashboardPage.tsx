import React, { useState, useEffect } from 'react';
import { 
  Filter, 
  Calendar, 
  ArrowUpRight, 
  Package, 
  CheckCircle2, 
  Truck,
  Bookmark,
  Building2,
  FileSpreadsheet,
  Globe,
  Sun,
  Droplets,
  Activity,
  Sparkles,
  Maximize2,
  X,
  Sprout,
  Scale,
  Warehouse,
  Clock,
  Store,
  PackageCheck,
  Bot,
  Radio,
  CreditCard,
  IndianRupee
} from 'lucide-react';
import { useProcurement } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';
import { MandiPriceTicker } from '../components/common/MandiPriceTicker';
import { fetchAgrometData, AgrometData } from '../lib/agrometApi';

export const DashboardPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { tokens, dispatches, activeMandi, activeState, currentUser } = useProcurement();
  const isMerchant = currentUser?.role === 'merchant' || currentUser?.role === 'depot_manager';
  const { t } = useLanguage();
  const [startDate, setStartDate] = useState('03-10-2025');
  const [endDate, setEndDate] = useState('02-11-2025');
  const [agromet, setAgromet] = useState<AgrometData | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50, isHovered: false });
  const [showFull3DModal, setShowFull3DModal] = useState(false);

  useEffect(() => {
    fetchAgrometData('karnal').then(data => setAgromet(data));
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Smooth 3D tilt calculation
    const rotateY = ((x - centerX) / centerX) * 5;
    const rotateX = -((y - centerY) / centerY) * 5;
    const glareX = (x / rect.width) * 100;
    const glareY = (y / rect.height) * 100;

    setTilt({ x: rotateX, y: rotateY, glareX, glareY, isHovered: true });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, glareX: 50, glareY: 50, isHovered: false });
  };

  // Metrics from current state
  const totalTokens = tokens.length;
  const totalDispatches = dispatches.length;
  const totalProcuredQtls = tokens.reduce((acc, t) => acc + (t.weighment?.quantityQtls || 0), 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Shetkari Raja Nature & Farmer 3D Interactive Hero Banner */}
      <div 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="rounded-2xl overflow-hidden shadow-xl text-white relative p-4 sm:p-6 md:p-10 flex flex-col justify-end min-h-[190px] sm:min-h-[220px] transition-all duration-200 ease-out border border-emerald-500/40 group select-none"
        style={{
          transform: tilt.isHovered 
            ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1.012, 1.012, 1.012)`
            : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
          transformStyle: 'preserve-3d',
          backgroundImage: `linear-gradient(to right, rgba(8, 48, 29, 0.90) 0%, rgba(15, 98, 61, 0.65) 50%, rgba(0, 0, 0, 0.25) 100%), url('/images/farmer_nature_3d_bg.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 40%'
        }}
      >
        {/* Dynamic Sunlight 3D Glare */}
        {tilt.isHovered && (
          <div 
            className="absolute inset-0 pointer-events-none transition-opacity duration-300 rounded-2xl"
            style={{
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 235, 160, 0.28) 0%, transparent 60%)`,
              mixBlendMode: 'screen'
            }}
          />
        )}

        {/* Top 3D Floating Controls */}
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex items-center gap-2" style={{ transform: 'translateZ(40px)' }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowFull3DModal(true);
            }}
            className="px-2.5 sm:px-3 py-1 sm:py-1.5 bg-black/40 hover:bg-black/60 text-amber-300 hover:text-amber-200 rounded-full text-xs font-bold transition-all backdrop-blur-md border border-amber-300/40 shadow-lg flex items-center gap-1.5 active:scale-95"
            title="Open Full 3D Panoramic Landscape View"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span className="hidden sm:inline">3D Panoramic View</span>
            <span className="sm:hidden text-[11px]">3D View</span>
            <Maximize2 className="w-3 h-3 ml-0.5" />
          </button>
        </div>

        {/* Content with 3D Depth Layer */}
        <div className="max-w-2xl z-10 transition-transform duration-200" style={{ transform: 'translateZ(30px)' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold bg-amber-400 text-gray-950 uppercase tracking-wide mb-2.5 shadow-md">
            <span className="w-2 h-2 rounded-full bg-emerald-700 animate-ping"></span>
            {t('heroBadge', '🌾 अन्नदाता सुखी भव • शेतकरी राजा')}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight drop-shadow-md">
            {t('heroTitle', 'शेतकरी राजा – समृद्ध शेती, सुरक्षित भारत')}
          </h2>
          <p className="text-xs sm:text-sm text-emerald-50/95 mt-1.5 max-w-xl leading-relaxed drop-shadow-sm font-medium">
            {t('heroSubtitle', 'Transparent Mandi procurement, direct CCEA Minimum Support Price (MSP) grain intake, electronic weighbridge verification, and instant DBT settlements.')}
          </p>
        </div>
      </div>

      {/* Full-Screen 3D Panoramic Landscape Modal */}
      {showFull3DModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-gray-900 border border-emerald-500/50 rounded-2xl overflow-hidden max-w-5xl w-full shadow-2xl relative">
            <div className="p-4 bg-gradient-to-r from-[#0F623D] to-[#072B1A] text-white flex items-center justify-between border-b border-emerald-700/50">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-300" />
                <h3 className="font-extrabold text-sm sm:text-base">
                  3D Cinematic Indian Agriculture & Nature Landscape (शेतकरी राजा 3D निसर्ग दृश्य)
                </h3>
              </div>
              <button
                onClick={() => setShowFull3DModal(false)}
                className="p-1.5 hover:bg-white/20 rounded-full text-white transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative overflow-hidden group">
              <img 
                src="/images/farmer_nature_3d_bg.jpg" 
                alt="3D Cinematic Indian Agriculture Landscape" 
                className="w-full h-auto max-h-[70vh] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 text-white">
                <p className="text-xs sm:text-sm text-amber-300 font-bold mb-1">
                  🌅 3D Ultra-Realistic Procedural Terraced Paddies, Golden Wheat Canopy & Morning Sunbeams
                </p>
                <p className="text-[11px] sm:text-xs text-gray-200 max-w-2xl leading-relaxed">
                  Crafted for Shetkari Raja representing the dignity, resilience, and beauty of Indian agriculture across Western Ghats, Punjab-Haryana plains, and rural APMC Mandi communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Live Mandi Spot Price Ticker */}
      <MandiPriceTicker onNavigate={onNavigate} />

      {/* Live Agrometeorological & Solar Radiation Intelligence Bar */}
      <div 
        onClick={() => onNavigate('/innovation/weatherLogistics')}
        className="bg-white/90 backdrop-blur-sm border border-amber-300/80 hover:border-amber-500 p-3 rounded-xl shadow-xs flex flex-wrap items-center justify-between gap-3 cursor-pointer transition-all hover:shadow-sm group"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-105 transition-transform border border-amber-200">
            <Sun className="w-4 h-4 text-amber-500" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                ECMWF Agromet Feed
              </span>
              <span className="text-xs font-bold text-gray-900">
                {t('mandiSolarRadar', 'Mandi Solar Irradiance & Soil Moisture Radar')}
              </span>
            </div>
            <p className="text-[11px] text-gray-600 mt-0.5">
              {t('currentStation', 'Current Station')}: <strong className="text-gray-900">{agromet?.mandi.name || 'Karnal APMC'}</strong> • Solar Irradiance: <strong className="text-amber-800">{agromet ? Math.round(agromet.current.shortwave_radiation) : '--'} W/m²</strong> • Topsoil Moisture: <strong className="text-blue-800">{agromet ? (agromet.current.soil_moisture_0_to_1cm * 100).toFixed(1) : '--'}% ({agromet?.current.soil_moisture_0_to_1cm} m³/m³)</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs">
            <span className="text-gray-500 text-[11px]">{t('grainSunDrying', 'Grain Sun-Drying')}:</span>
            <span className={`px-2 py-0.5 rounded-full font-black text-[10px] uppercase ${
              agromet?.dryingIndex.status === 'EXCELLENT' ? 'bg-emerald-100 text-emerald-800' :
              agromet?.dryingIndex.status === 'GOOD' ? 'bg-blue-100 text-blue-800' :
              agromet?.dryingIndex.status === 'MODERATE' ? 'bg-amber-100 text-amber-800' :
              'bg-rose-100 text-rose-800'
            }`}>
              {agromet?.dryingIndex.status || 'OPTIMAL'}
            </span>
          </div>

          <div className="flex items-center gap-1 text-[#0F623D] font-bold text-xs group-hover:translate-x-0.5 transition-transform bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
            <span>{t('agrometRadar', 'Agromet Radar')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

      {/* 2 NEW REAL-TIME SERVICES: Live Queue Position & Payment Status / Received */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Widget 1: Live Queue Position */}
        <div 
          onClick={() => onNavigate('/mandiProcurement/liveQueue')}
          className="bg-gradient-to-br from-emerald-900 via-[#0F623D] to-emerald-950 text-white p-4 sm:p-5 rounded-2xl shadow-md border border-emerald-500/40 cursor-pointer hover:shadow-lg transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-red-600 text-white uppercase tracking-wider animate-pulse">
                <Radio className="w-3 h-3 text-white" />
                <span>थेट रांग स्थिती (LIVE QUEUE)</span>
              </span>
              <span className="text-[11px] font-mono text-amber-300 font-bold bg-white/10 px-2 py-0.5 rounded">
                काटा क्र. १ (Scale 1)
              </span>
            </div>
            
            <div className="flex items-baseline justify-between mt-2">
              <div>
                <span className="text-xs text-emerald-200 block">सध्या सुरू टोकन (Serving Now):</span>
                <span className="text-2xl sm:text-3xl font-black text-amber-300 font-mono">
                  #{tokens[0]?.tokenNo || '7'}
                </span>
              </div>
              <div className="text-right">
                <span className="text-xs text-emerald-200 block">अंदाजे वेळ:</span>
                <span className="text-sm font-bold text-white bg-emerald-800/80 px-2.5 py-1 rounded-lg">
                  ~१५ मिनिटे (Wait)
                </span>
              </div>
            </div>

            <p className="text-xs text-emerald-100 mt-2 line-clamp-1">
              {tokens[0]?.farmerName} • {tokens[0]?.commodity} ({activeMandi?.name})
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-emerald-700/60 flex items-center justify-between text-xs font-bold text-amber-300 group-hover:text-white transition-colors">
            <span>तुमचा रांगेतील नंबर तपासा (View Full Queue)</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>

        {/* Widget 2: Payment Status & Received */}
        <div 
          onClick={() => onNavigate('/mandiProcurement/paymentStatus')}
          className="bg-white p-4 sm:p-5 rounded-2xl shadow-md border-2 border-emerald-500/40 cursor-pointer hover:shadow-lg transition-all group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-[#0F623D] uppercase tracking-wider border border-emerald-300">
                <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                <span>पेमेंट स्थिती व जमा (DBT RECEIVED)</span>
              </span>
              <span className="text-[11px] font-mono text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                PFMS Verified
              </span>
            </div>

            <div className="flex items-baseline justify-between mt-2">
              <div>
                <span className="text-xs text-gray-500 block">थेट खात्यात जमा रक्कम:</span>
                <div className="text-2xl sm:text-3xl font-black text-[#0F623D] font-mono flex items-baseline gap-0.5">
                  <span>₹</span>
                  <span>२,४२,५००</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-gray-400 block">स्थिती:</span>
                <span className="text-xs font-black text-white bg-emerald-600 px-2.5 py-1 rounded-lg">
                  ✓ जमा झाले
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-600 mt-2 line-clamp-1">
              बँक: Bank of Maharashtra • UTR: PFMS20260921001
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-[#0F623D] group-hover:text-emerald-700 transition-colors">
            <span>पेमेंट पावती पहा व डाऊनलोड करा (Receipt Slip)</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      </div>

      {/* All-India National Procurement Banner */}
      <div className="bg-gradient-to-r from-[#0F623D] to-[#1E8254] text-white p-4 rounded-lg shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
            <Globe className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm tracking-wide">
                {t('nationalHubTitle', 'अखिल भारतीय शेतकरी खरेदी मंच (All-India Procurement Network)')}
              </span>
              <span className="bg-amber-400 text-gray-950 font-extrabold text-[10px] px-2 py-0.5 rounded">
                15 STATES • 16 MSP CROPS
              </span>
            </div>
            <p className="text-xs text-emerald-100 mt-0.5">
              {t('currentStation', 'Current Station')}: <strong>{activeMandi.name}</strong> ({activeMandi.district}, {activeState.name}) • {t('assignedDepot', 'Assigned Depot')}: <strong>{activeMandi.fciDepot}</strong>
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('/allIndiaProcurement')}
          className="px-3.5 py-1.5 bg-white hover:bg-emerald-50 text-[#0F623D] rounded-md text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
        >
          <span>{t('openNationalHub', 'Open National Hub')}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* AI Krishi Advisor Banner */}
      {isMerchant ? (
        <div 
          onClick={() => onNavigate('/mandiProcurement/stacking')}
          className="bg-gradient-to-r from-amber-900 to-[#0F623D] hover:from-amber-800 hover:to-emerald-800 text-white p-4 rounded-xl shadow-sm flex flex-wrap items-center justify-between gap-3 cursor-pointer transition-all border border-amber-600/40 group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-extrabold flex-shrink-0 shadow-md group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm tracking-wide text-white">
                  {t('merchantHubTitle', 'Merchant Logistics & Storage Hub')} • {t('storageAudit', 'Sheds & Stacks Terminal')}
                </span>
                <span className="bg-amber-300 text-emerald-950 font-black text-[10px] px-2 py-0.5 rounded uppercase">
                  MERCHANT ACCESS
                </span>
              </div>
              <p className="text-xs text-emerald-100 mt-0.5">
                Real-time warehouse capacity, stack allocation across Sheds 01-14, token approval queues, and live APMC spot market feed.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white/15 group-hover:bg-white/25 px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors">
            <span>{t('manageShedsStacks', 'Open Sheds & Stacks')}</span>
            <ArrowUpRight className="w-4 h-4 text-amber-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      ) : (
        <div 
          onClick={() => onNavigate('/innovation/agriAdvisor')}
          className="bg-gradient-to-r from-emerald-800 to-[#0F623D] hover:from-emerald-700 hover:to-emerald-800 text-white p-4 rounded-xl shadow-sm flex flex-wrap items-center justify-between gap-3 cursor-pointer transition-all border border-emerald-600/40 group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-emerald-950 flex items-center justify-center font-extrabold flex-shrink-0 shadow-md group-hover:scale-105 transition-transform">
              <Sprout className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm tracking-wide text-white">
                  {t('aiKrishiAdvisor', 'AI Krishi Advisor')} • {t('smartSeedFertilizer', 'Smart Seed & Fertilizer Guide')}
                </span>
                <span className="bg-amber-300 text-emerald-950 font-black text-[10px] px-2 py-0.5 rounded uppercase">
                  NEW FEATURE
                </span>
              </div>
              <p className="text-xs text-emerald-100 mt-0.5">
                Certified seed selection, branded fertilizer application plans (IFFCO, Coromandel, Mahyco), and week-by-week farming schedule tailored to your soil & budget.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white/15 group-hover:bg-white/25 px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors">
            <span>{t('launchKrishiAdvisor', 'Open Krishi Advisor')}</span>
            <ArrowUpRight className="w-4 h-4 text-amber-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
        </div>
      )}

      {/* All-India Krishi Transport & Logistics Hub Banner (Both Farmer & Merchant) */}
      <div 
        onClick={() => onNavigate('/transport')}
        className="bg-gradient-to-r from-[#1A365D] via-[#0F623D] to-[#0A4A2D] hover:from-[#152e50] hover:to-[#083a23] text-white p-4 rounded-xl shadow-sm flex flex-wrap items-center justify-between gap-3 cursor-pointer transition-all border border-emerald-500/30 group select-none"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400 text-gray-950 flex items-center justify-center font-extrabold flex-shrink-0 shadow-md group-hover:scale-105 transition-transform">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm tracking-wide text-white">
                {t('transportBannerTitle', 'अखिल भारतीय कृषी वाहतूक केंद्र (Agro Transport & Logistics)')}
              </span>
              <span className="bg-amber-300 text-gray-950 font-black text-[10px] px-2 py-0.5 rounded uppercase">
                {isMerchant ? 'घाऊक वहन • FLEET LOGISTICS' : 'शेतशिवार ते मंडी • FARM-GATE PICKUP'}
              </span>
            </div>
            <p className="text-xs text-emerald-100 mt-0.5">
              {isMerchant
                ? 'बाजार समिती शेडमधून केंद्रीय एफसीआय/सीडब्ल्यूसी डेपोसाठी हेवी ट्रक्स, दर निविदा व ई-वे बिल वाहतूक ट्रॅकिंग.'
                : 'आपल्या शेतातून थेट जवळच्या मंडीसाठी ट्रॅक्टर, छोटा हत्ती व पिकअप उपलब्ध. शेतकरी गट वाहतुकीने (Load Pooling) ४०% पर्यंत भाडे वाचवा.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-white/15 group-hover:bg-white/25 px-3.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors">
          <span>{isMerchant ? 'मालवाहतूक केंद्र उघडा' : 'वाहतूक शोधा व बुक करा'}</span>
          <ArrowUpRight className="w-4 h-4 text-amber-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('execDashboardTitle', 'Executive Procurement & Depot Dashboard')}</h1>
          <p className="text-xs text-gray-500">{t('execDashboardSubtitle', 'Real-time surveillance of Mandi inwards, storage utilization & quality analysis')}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 bg-gray-50 px-3 sm:px-4 py-2 rounded-md border border-gray-200 text-xs font-semibold text-gray-700">
          <Calendar className="w-4 h-4 text-[#0F623D] flex-shrink-0" />
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span>{t('startDate', 'Start Date')}: <strong className="text-gray-900">{startDate}</strong></span>
            <span className="text-gray-400">|</span>
            <span>{t('endDate', 'End Date')}: <strong className="text-gray-900">{endDate}</strong></span>
          </div>
          <button 
            className="p-1 hover:bg-gray-200 rounded text-gray-600 transition-colors"
            title={t('filterDateRange', 'Filter Date Range')}
            onClick={() => {
              const newStart = prompt('Enter start date (DD-MM-YYYY):', startDate);
              if (newStart) setStartDate(newStart);
            }}
          >
            <Filter className="w-4 h-4 text-[#0F623D]" />
          </button>
        </div>
      </div>

      {/* Quick Mandi Workflow Navigation Bar */}
      <div className="bg-[#EBF4F0] p-4 rounded-lg border border-[#CFE6D8]">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-bold text-[#0F623D] uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#0F623D]"></span>
            {isMerchant 
              ? t('merchantPipelineTitle', 'Active Merchant Storage, Sheds & Approvals Pipeline')
              : t('pipelineTitle', 'Active Mandi Procurement & Depot Dispatch Workflow Pipeline')
            }
          </h2>
          <span className="text-[11px] text-emerald-800 font-medium">{t('clickStepToLaunch', 'Click any step to launch screen')}</span>
        </div>

        {isMerchant ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            <button
              onClick={() => onNavigate('/allIndiaProcurement')}
              className="bg-white hover:bg-emerald-50 p-3 rounded-lg border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
            >
              <div className="text-[10px] text-gray-400 font-mono">STEP 1</div>
              <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
                {t('allIndiaHub', 'All-India Hub')}
                <Globe className="w-4 h-4 text-amber-500" />
              </div>
              <div className="text-[10px] text-emerald-700 mt-1 font-semibold">15 States • 50 Mandis</div>
            </button>

            <button
              onClick={() => onNavigate('/liveMandiPrices')}
              className="bg-white hover:bg-emerald-50 p-3 rounded-lg border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
            >
              <div className="text-[10px] text-gray-400 font-mono">STEP 2</div>
              <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
                {t('spotPrices', 'Live APMC Spot Rates')}
                <Scale className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-[10px] text-emerald-700 mt-1 font-semibold">Live APMC Feed</div>
            </button>

            <button
              onClick={() => onNavigate('/mandiProcurement/stacking')}
              className="bg-white hover:bg-emerald-50 p-3 rounded-lg border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm ring-1 ring-emerald-200"
            >
              <div className="text-[10px] text-amber-700 font-mono font-bold">STEP 3</div>
              <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
                {t('shedsAndStacks', 'Sheds and Stacks')}
                <Warehouse className="w-4 h-4 text-amber-600" />
              </div>
              <div className="text-[10px] text-emerald-700 mt-1 font-semibold">Sheds 01 - 14 Active</div>
            </button>

            <button
              onClick={() => onNavigate('/mandiProcurement/tokenList')}
              className="bg-white hover:bg-emerald-50 p-3 rounded-lg border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
            >
              <div className="text-[10px] text-gray-400 font-mono">STEP 4</div>
              <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
                {t('pendingApprovalList', 'Pending Approval List')}
                <Clock className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-[10px] text-emerald-700 mt-1 font-semibold">{totalTokens} In Queue</div>
            </button>

            <button
              onClick={() => onNavigate('/reports/depotDSRReport')}
              className="bg-white hover:bg-emerald-50 p-3 rounded-lg border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
            >
              <div className="text-[10px] text-gray-400 font-mono">STEP 5</div>
              <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
                {t('dsrReport', 'DSR Statement')}
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-[10px] text-emerald-700 mt-1 font-semibold">Daily Stock Audit</div>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            <button
              onClick={() => onNavigate('/allIndiaProcurement')}
              className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
            >
              <div className="text-[10px] text-gray-400 font-mono">HUB</div>
              <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
                {t('allIndiaHub', 'All-India Hub')}
                <Globe className="w-3.5 h-3.5 text-amber-500" />
              </div>
              <div className="text-[10px] text-emerald-700 mt-1 font-semibold">15 States</div>
            </button>

            <button
              onClick={() => onNavigate('/liveMandiPrices')}
              className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
            >
              <div className="text-[10px] text-gray-400 font-mono">RATES</div>
              <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
                {t('spotPrices', 'Spot Rates')}
                <Scale className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div className="text-[10px] text-emerald-700 mt-1 font-semibold">Live MSP & APMC</div>
            </button>

            <button
              onClick={() => onNavigate('/mandiProcurement/tokenBooking')}
              className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
            >
              <div className="text-[10px] text-gray-400 font-mono">STEP 1</div>
              <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
                {t('mandiProcurement', 'Mandi Procurement')}
                <Store className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div className="text-[10px] text-emerald-700 mt-1 font-semibold">{totalTokens} {t('booked', 'Booked')}</div>
            </button>

            <button
              onClick={() => onNavigate('/innovation/qualityGrading')}
              className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
            >
              <div className="text-[10px] text-amber-700 font-mono font-bold">AI VISION</div>
              <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
                {t('aiQualityGrader', 'AI Quality Grader')}
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <div className="text-[10px] text-emerald-700 mt-1 font-semibold">FAQ Grade Scanner</div>
            </button>

            <button
              onClick={() => onNavigate('/mandiProcurement/createToken')}
              className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
            >
              <div className="text-[10px] text-gray-400 font-mono">AGENCY</div>
              <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
                {t('depotReceipt', 'Mandi / Agency Receipt')}
                <PackageCheck className="w-3.5 h-3.5 text-emerald-600" />
              </div>
              <div className="text-[10px] text-gray-500 mt-1">Inward & Stacking</div>
            </button>

            <button
              onClick={() => onNavigate('/innovation/agriAdvisor')}
              className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
            >
              <div className="text-[10px] text-amber-700 font-mono font-bold">ADVISORY</div>
              <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
                {t('aiKrishiAdvisor', 'AI Krishi Advisory')}
                <Sprout className="w-3.5 h-3.5 text-amber-600" />
              </div>
              <div className="text-[10px] text-emerald-700 mt-1 font-semibold">Seeds & Fertilizer</div>
            </button>

            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))}
              className="bg-gradient-to-br from-amber-50 to-amber-100/60 hover:from-amber-100 hover:to-amber-200/80 p-2.5 rounded border border-amber-300 text-left transition-all group shadow-sm"
            >
              <div className="text-[10px] text-amber-800 font-mono font-bold">POP CHAT</div>
              <div className="text-xs font-bold text-gray-900 group-hover:text-[#0F623D] flex items-center justify-between">
                <span>AI सहाय्यक</span>
                <Bot className="w-3.5 h-3.5 text-amber-700" />
              </div>
              <div className="text-[10px] text-amber-900 mt-1 font-bold">Ask Anything ➔</div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
