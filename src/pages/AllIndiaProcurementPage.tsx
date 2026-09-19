import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  TrendingUp, 
  CheckCircle2, 
  Filter, 
  Search, 
  ExternalLink,
  Layers,
  Phone,
  Mail,
  ShieldCheck,
  ChevronRight,
  Globe
} from 'lucide-react';
import { useProcurement } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';
import { MandiHub, MspCommodity } from '../data/allIndiaData';

export const AllIndiaProcurementPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { 
    activeMandi, 
    setActiveMandi, 
    activeState, 
    allIndiaMandis, 
    allIndiaStates, 
    mspCommodities 
  } = useProcurement();
  const { t, currentLanguageMeta } = useLanguage();

  const [selectedZone, setSelectedZone] = useState<string>('All');
  const [searchMandi, setSearchMandi] = useState<string>('');
  const [commodityCategory, setCommodityCategory] = useState<string>('All');
  const [showSwitchConfirmation, setShowSwitchConfirmation] = useState<MandiHub | null>(null);

  // Filtered Mandis
  const filteredMandis = allIndiaMandis.filter(mandi => {
    const state = allIndiaStates.find(s => s.code === mandi.stateCode);
    const matchesZone = selectedZone === 'All' || state?.zone === selectedZone;
    const matchesSearch = 
      mandi.name.toLowerCase().includes(searchMandi.toLowerCase()) ||
      mandi.stateName.toLowerCase().includes(searchMandi.toLowerCase()) ||
      mandi.district.toLowerCase().includes(searchMandi.toLowerCase()) ||
      mandi.primaryCommodity.toLowerCase().includes(searchMandi.toLowerCase());
    return matchesZone && matchesSearch;
  });

  // Filtered MSP Commodities
  const filteredCommodities = mspCommodities.filter(c => {
    return commodityCategory === 'All' || c.category === commodityCategory;
  });

  // Aggregate stats
  const totalTargetLakhMT = allIndiaStates.reduce((acc, s) => acc + s.procurementTargetLakhMT, 0);
  const totalAchievedLakhMT = allIndiaStates.reduce((acc, s) => acc + s.procurementAchievedLakhMT, 0);
  const nationalProgressPct = ((totalAchievedLakhMT / totalTargetLakhMT) * 100).toFixed(1);

  const handleSelectMandi = (mandi: MandiHub) => {
    setActiveMandi(mandi);
    setShowSwitchConfirmation(mandi);
    setTimeout(() => {
      setShowSwitchConfirmation(null);
    }, 2500);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-[#0F623D] via-[#157A4C] to-[#0A4A2D] text-white p-6 sm:p-8 rounded-xl shadow-md relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-xs font-semibold text-emerald-200 mb-3 border border-white/20">
                <Globe className="w-3.5 h-3.5 text-amber-300" />
                <span>अखिल भारतीय शेतकरी खरेदी मंच (All-India Procurement Portal)</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                National Mandi & MSP Procurement Command Center
              </h1>
              <p className="text-xs sm:text-sm text-emerald-100 max-w-2xl mt-1 font-light">
                Unified surveillance, MSP price stabilization, and multi-state grain intake across 15 agricultural states, 50+ APMC mandis, and 16 MSP commodities.
              </p>
            </div>

            {/* Current Active Mandi Capsule */}
            <div className="bg-white/15 backdrop-blur-sm p-4 rounded-xl border border-white/25 flex flex-col gap-1 min-w-[240px]">
              <span className="text-[10px] uppercase font-bold text-amber-300 tracking-wider flex items-center gap-1">
                <MapPin className="w-3 h-3" /> Current Operational Mandi:
              </span>
              <span className="text-base font-extrabold text-white leading-tight">
                {activeMandi.name}
              </span>
              <div className="flex items-center justify-between text-xs text-emerald-100 mt-1">
                <span>{activeMandi.district}, {activeState.name}</span>
                <span className="bg-emerald-700/80 px-2 py-0.5 rounded text-[10px] font-bold">
                  {activeMandi.stateCode}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-white/15">
            <div className="bg-black/20 p-3 rounded-lg">
              <span className="text-[11px] text-emerald-200">Participating States</span>
              <p className="text-xl font-bold text-white">15 States / UTs</p>
            </div>
            <div className="bg-black/20 p-3 rounded-lg">
              <span className="text-[11px] text-emerald-200">Total Mandi Yards</span>
              <p className="text-xl font-bold text-white">50+ Integrated APMCs</p>
            </div>
            <div className="bg-black/20 p-3 rounded-lg">
              <span className="text-[11px] text-emerald-200">National Target</span>
              <p className="text-xl font-bold text-white">{totalTargetLakhMT.toFixed(1)} Lakh MT</p>
            </div>
            <div className="bg-black/20 p-3 rounded-lg">
              <span className="text-[11px] text-emerald-200">National Intake Progress</span>
              <p className="text-xl font-bold text-amber-300">{nationalProgressPct}% ({totalAchievedLakhMT.toFixed(1)} LMT)</p>
            </div>
          </div>
        </div>

        {/* Decorative backdrop glow */}
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* Switch Confirmation Alert */}
      {showSwitchConfirmation && (
        <div className="bg-emerald-50 border border-emerald-300 p-4 rounded-lg flex items-center justify-between shadow-sm animate-fade-in">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <div>
              <h4 className="text-xs font-bold text-emerald-900">
                Operational Mandi Successfully Switched!
              </h4>
              <p className="text-xs text-emerald-700">
                Active center set to <strong>{showSwitchConfirmation.name}</strong> ({showSwitchConfirmation.district}, {showSwitchConfirmation.stateName}). All token booking and weighment operations will now record to this mandi.
              </p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('/mandiProcurement/tokenBooking')}
            className="px-3 py-1.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white text-xs font-bold rounded transition-colors"
          >
            Start Token Booking →
          </button>
        </div>
      )}

      {/* SECTION 1: All-India Mandi Directory & Instant Switcher */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-gray-800 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#0F623D]" />
              All-India Mandi Switcher & Procurement Hub Directory
            </h2>
            <p className="text-xs text-gray-500">
              Select any regional mandi below to switch your operational workstation across India
            </p>
          </div>

          {/* Search & Zone Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text"
                placeholder="Search state, mandi, crop..."
                value={searchMandi}
                onChange={(e) => setSearchMandi(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-gray-50 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-[#0F623D] w-52"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1 bg-gray-100 p-1 rounded-md text-xs font-medium max-w-full">
              {['All', 'North', 'West', 'South', 'Central', 'East'].map(zone => (
                <button
                  key={zone}
                  onClick={() => setSelectedZone(zone)}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    selectedZone === zone ? 'bg-[#0F623D] text-white font-bold' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {zone}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mandis Grid */}
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto">
          {filteredMandis.map(mandi => {
            const isSelected = activeMandi.id === mandi.id;
            return (
              <div 
                key={mandi.id}
                className={`p-4 rounded-lg border transition-all flex flex-col justify-between ${
                  isSelected 
                    ? 'border-[#0F623D] bg-emerald-50/50 shadow-sm ring-2 ring-[#0F623D]/20' 
                    : 'border-gray-200 bg-white hover:border-emerald-300 hover:shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700">
                      {mandi.stateName} ({mandi.stateCode})
                    </span>
                    <span className="text-[10px] text-emerald-800 font-semibold flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-emerald-600" />
                      {mandi.district}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-gray-900 leading-snug">
                    {mandi.name}
                  </h3>

                  <div className="mt-2 space-y-1 text-xs text-gray-600">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Primary Crop:</span>
                      <span className="font-semibold text-emerald-700">{mandi.primaryCommodity}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Assigned Depot:</span>
                      <span className="font-medium text-gray-800 text-[11px] truncate max-w-[150px]" title={mandi.fciDepot}>
                        {mandi.fciDepot}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Daily Intake:</span>
                      <span className="font-semibold text-gray-800">{mandi.dailyCapacityMT.toLocaleString()} MT/day</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[11px] text-gray-500 font-mono">
                    PIN: {mandi.pincode}
                  </span>

                  {isSelected ? (
                    <span className="px-3 py-1 bg-emerald-600 text-white rounded text-xs font-bold flex items-center gap-1 shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Active Center
                    </span>
                  ) : (
                    <button
                      onClick={() => handleSelectMandi(mandi)}
                      className="px-3 py-1 bg-white hover:bg-emerald-50 text-[#0F623D] border border-[#0F623D] rounded text-xs font-bold transition-colors hover:shadow-sm flex items-center gap-1"
                    >
                      <span>Switch Here</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2: Official Government MSP Rate Card (2024-25 / 2025-26) */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-gray-800 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#0F623D]" />
              Official Government Minimum Support Price (MSP) Rate Board
            </h2>
            <p className="text-xs text-gray-500">
              Cabinet Committee on Economic Affairs (CCEA) approved procurement floor prices for Kharif & Rabi seasons
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-gray-100 p-1 rounded-md text-xs font-medium max-w-full">
            {['All', 'Cereal', 'Pulse', 'Oilseed', 'Commercial'].map(cat => (
              <button
                key={cat}
                onClick={() => setCommodityCategory(cat)}
                className={`px-3 py-1 rounded transition-colors ${
                  commodityCategory === cat ? 'bg-[#0F623D] text-white font-bold' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-[#CFE6D8] text-[#0F623D] font-bold text-[11px] uppercase tracking-wider border-y border-[#A8D5BC]">
                <th className="py-3 px-4">Commodity / पीक</th>
                <th className="py-3 px-4">Hindi / हिन्दी</th>
                <th className="py-3 px-4">Marathi / मराठी</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Season</th>
                <th className="py-3 px-4 text-right">Official MSP (₹/Qtl)</th>
                <th className="py-3 px-4 text-right">Increase (+₹)</th>
                <th className="py-3 px-4 text-center">FAQ Moisture</th>
                <th className="py-3 px-4 text-center">Standard Bag</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredCommodities.map((crop, idx) => {
                const hike = crop.mspPerQtl - crop.prevYearMsp;
                return (
                  <tr key={crop.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50 hover:bg-emerald-50/40'}>
                    <td className="py-3 px-4 font-bold text-gray-900">
                      {crop.name}
                    </td>
                    <td className="py-3 px-4 text-gray-700">
                      {crop.nameHindi}
                    </td>
                    <td className="py-3 px-4 font-medium text-emerald-800">
                      {crop.nameMarathi}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        crop.category === 'Cereal' ? 'bg-blue-50 text-blue-700' :
                        crop.category === 'Pulse' ? 'bg-amber-50 text-amber-800' :
                        crop.category === 'Oilseed' ? 'bg-emerald-50 text-emerald-800' :
                        'bg-purple-50 text-purple-700'
                      }`}>
                        {crop.category}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      {crop.season}
                    </td>
                    <td className="py-3 px-4 text-right font-extrabold text-[#0F623D] text-sm">
                      ₹{crop.mspPerQtl.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold text-emerald-600">
                      +{hike > 0 ? `₹${hike}` : '–'}
                    </td>
                    <td className="py-3 px-4 text-center text-gray-700 font-mono">
                      ≤ {crop.faqMoistureLimit}%
                    </td>
                    <td className="py-3 px-4 text-center text-gray-600">
                      {crop.standardBagKg} kg
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => onNavigate('/mandiProcurement/tokenBooking')}
                        className="px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-[#0F623D] border border-emerald-300 rounded text-[11px] font-bold transition-colors"
                      >
                        Book Token
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* SECTION 3: State-by-State Procurement Progress Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
        <div className="mb-4">
          <h2 className="text-base font-bold text-gray-800 flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#0F623D]" />
            State-by-State Target vs Actual Procurement Surveillance
          </h2>
          <p className="text-xs text-gray-500">
            Real-time procurement progress monitored under National Food Security Mission
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allIndiaStates.map(state => {
            const pct = ((state.procurementAchievedLakhMT / state.procurementTargetLakhMT) * 100).toFixed(1);
            const isTop = Number(pct) >= 95;
            return (
              <div key={state.code} className="p-4 rounded-lg border border-gray-200 bg-gray-50/50 hover:bg-white hover:border-[#0F623D] transition-all">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-sm text-gray-900">{state.name}</h3>
                    <span className="text-[10px] text-gray-500">{state.nameMarathi} | {state.nameHindi}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    isTop ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {pct}% Achieved
                  </span>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-gray-200 rounded-full h-2 mb-3 overflow-hidden">
                  <div 
                    className={`h-2 rounded-full ${isTop ? 'bg-emerald-600' : 'bg-amber-500'}`} 
                    style={{ width: `${Math.min(100, Number(pct))}%` }}
                  ></div>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-600 mb-2">
                  <span>Target: <strong>{state.procurementTargetLakhMT} LMT</strong></span>
                  <span>Intake: <strong className="text-[#0F623D]">{state.procurementAchievedLakhMT} LMT</strong></span>
                </div>

                <div className="pt-2 border-t border-gray-200 flex flex-wrap gap-1">
                  {state.primaryCrops.map(crop => (
                    <span key={crop} className="text-[10px] px-1.5 py-0.5 bg-white border border-gray-200 rounded text-gray-600">
                      {crop}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
