import React, { useState, useMemo } from 'react';
import { useProcurement } from '../../context/ProcurementContext';
import { useLanguage } from '../../context/LanguageContext';
import { 
  CERTIFIED_SEEDS, 
  FERTILIZER_PRODUCTS, 
  SOIL_PROFILES, 
  AGRI_COMPANIES, 
  calculateAgronomicPlan,
  AdvisoryInput,
  SeedVariety,
  FertilizerProduct
} from '../../data/agriAdvisorData';
import { INDIAN_STATES } from '../../data/allIndiaData';
import { 
  Sprout, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  Calendar, 
  DollarSign, 
  Building2, 
  Printer, 
  TrendingUp, 
  Layers, 
  Droplet, 
  ShieldCheck, 
  Info, 
  RefreshCw, 
  Search, 
  Phone, 
  MapPin, 
  Wheat, 
  Sliders, 
  Check,
  Tag,
  Filter,
  Package,
  BookOpen
} from 'lucide-react';

export const AgriAdvisorPage: React.FC = () => {
  const { activeState } = useProcurement();
  const { t } = useLanguage();

  // -------------------------------------------------------------
  // Form State
  // -------------------------------------------------------------
  const [crop, setCrop] = useState<string>('Wheat');
  const [soilType, setSoilType] = useState<string>('Black Soil');
  const [fieldSize, setFieldSize] = useState<number>(3); // Acres
  const [season, setSeason] = useState<'Kharif' | 'Rabi' | 'Zaid'>('Rabi');
  const [stateName, setStateName] = useState<string>(activeState?.name || 'Maharashtra');
  const [district, setDistrict] = useState<string>('Nagpur');
  const [budget, setBudget] = useState<number>(30000);
  const [selectedVarietyId, setSelectedVarietyId] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'pricelist' | 'seeds' | 'fertilizers' | 'schedule' | 'reminders'>('overview');

  // Price List Tab Internal State
  const [priceListType, setPriceListType] = useState<'seeds' | 'fertilizers'>('seeds');
  const [priceSearch, setPriceSearch] = useState<string>('');
  const [priceCropFilter, setPriceCropFilter] = useState<string>('All');
  const [priceNutrientFilter, setPriceNutrientFilter] = useState<string>('All');

  // Modals
  const [showCompanyCatalog, setShowCompanyCatalog] = useState<boolean>(false);
  const [showPrintModal, setShowPrintModal] = useState<boolean>(false);
  const [companyFilter, setCompanyFilter] = useState<'All' | 'Seed' | 'Fertilizer'>('All');
  const [companySearch, setCompanySearch] = useState<string>('');

  // -------------------------------------------------------------
  // Preset Templates for 1-Click Quick Testing
  // -------------------------------------------------------------
  const PRESETS = [
    { label: '🌾 3 Ac Wheat (Rabi)', crop: 'Wheat', soil: 'Black Soil', size: 3, season: 'Rabi' as const, state: 'Madhya Pradesh', dist: 'Indore', budget: 25000, varietyId: 'wh_01' },
    { label: '🌱 4 Ac Soybean (Kharif)', crop: 'Soybean', soil: 'Black Soil', size: 4, season: 'Kharif' as const, state: 'Maharashtra', dist: 'Akola', budget: 35000, varietyId: 'sb_02' },
    { label: '☁️ 5 Ac Cotton (Kharif)', crop: 'Cotton', soil: 'Black Soil', size: 5, season: 'Kharif' as const, state: 'Gujarat', dist: 'Rajkot', budget: 45000, varietyId: 'ct_01' },
    { label: '🍚 2 Ac Paddy (Kharif)', crop: 'Paddy / Rice', soil: 'Clayey Soil', size: 2, season: 'Kharif' as const, state: 'West Bengal', dist: 'Burdwan', budget: 22000, varietyId: 'pd_03' },
    { label: '🌽 3 Ac Maize (Rabi)', crop: 'Maize / Corn', soil: 'Alluvial Soil', size: 3, season: 'Rabi' as const, state: 'Bihar', dist: 'Begusarai', budget: 28000, varietyId: 'mz_01' },
    { label: '🌻 2 Ac Mustard (Rabi)', crop: 'Mustard', soil: 'Sandy Loam', size: 2, season: 'Rabi' as const, state: 'Rajasthan', dist: 'Bharatpur', budget: 18000, varietyId: 'ms_01' }
  ];

  const applyPreset = (preset: typeof PRESETS[0]) => {
    setCrop(preset.crop);
    setSoilType(preset.soil);
    setFieldSize(preset.size);
    setSeason(preset.season);
    setStateName(preset.state);
    setDistrict(preset.dist);
    setBudget(preset.budget);
    setSelectedVarietyId(preset.varietyId);
  };

  // -------------------------------------------------------------
  // Calculate Agronomic Plan
  // -------------------------------------------------------------
  const advisoryInput: AdvisoryInput = useMemo(() => ({
    crop,
    soilType,
    fieldSizeAcres: fieldSize,
    season,
    state: stateName,
    district,
    availableBudget: budget,
    selectedVarietyId: selectedVarietyId || undefined
  }), [crop, soilType, fieldSize, season, stateName, district, budget, selectedVarietyId]);

  const plan = useMemo(() => calculateAgronomicPlan(advisoryInput), [advisoryInput]);

  // Handle crop change: reset explicit variety selection if it doesn't match new crop
  const handleCropChange = (newCrop: string) => {
    setCrop(newCrop);
    setSelectedVarietyId('');
  };

  const handleSimulateRegenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 400);
  };

  // Filter companies in modal
  const filteredCompanies = useMemo(() => {
    return AGRI_COMPANIES.filter(c => {
      const matchesType = companyFilter === 'All' || c.type === companyFilter || c.type === 'Both';
      const matchesSearch = c.name.toLowerCase().includes(companySearch.toLowerCase()) || 
                            c.popularBrands.some(b => b.toLowerCase().includes(companySearch.toLowerCase()));
      return matchesType && matchesSearch;
    });
  }, [companyFilter, companySearch]);

  // Filter seeds in Price List
  const filteredSeeds = useMemo(() => {
    return CERTIFIED_SEEDS.filter(s => {
      const matchesCrop = priceCropFilter === 'All' || s.crop === priceCropFilter;
      const search = priceSearch.toLowerCase();
      const matchesSearch = s.varietyName.toLowerCase().includes(search) || 
                            s.company.toLowerCase().includes(search) ||
                            s.crop.toLowerCase().includes(search);
      return matchesCrop && matchesSearch;
    });
  }, [priceCropFilter, priceSearch]);

  // Filter fertilizers in Price List
  const filteredFertilizers = useMemo(() => {
    return FERTILIZER_PRODUCTS.filter(f => {
      const matchesNutrient = priceNutrientFilter === 'All' || f.nutrientType === priceNutrientFilter;
      const search = priceSearch.toLowerCase();
      const matchesSearch = f.name.toLowerCase().includes(search) || 
                            f.company.toLowerCase().includes(search) ||
                            f.grade.toLowerCase().includes(search);
      return matchesNutrient && matchesSearch;
    });
  }, [priceNutrientFilter, priceSearch]);

  // Available varieties for active crop
  const availableVarietiesForCrop = useMemo(() => {
    return CERTIFIED_SEEDS.filter(s => 
      s.crop.toLowerCase().includes(crop.toLowerCase()) || 
      crop.toLowerCase().includes(s.crop.toLowerCase())
    );
  }, [crop]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Banner & Title */}
      <div className="bg-gradient-to-r from-[#0F623D] via-[#16784D] to-[#0A4A2D] text-white p-6 sm:p-8 rounded-2xl shadow-xl border border-emerald-600/30 relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute right-12 bottom-0 opacity-10 pointer-events-none hidden md:block">
          <Sprout className="w-48 h-48 text-white" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>{t('aiKrishiAdvisor', 'AI Krishi Advisor')} • {t('smartSeedFertilizer', 'Smart Seed & Fertilizer Guide')}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {t('aiKrishiTitle', 'शेतकरी कृषी मित्र: बियाणे, खते व दर पत्रक सल्ला')}
            </h1>
            <p className="text-emerald-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
              {t('aiKrishiDesc', 'Certified seeds and fertilizers catalog with official market prices, manufacturer company brands, tailored dosages, and week-by-week farming schedule.')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => {
                setActiveTab('pricelist');
                window.scrollTo({ top: 380, behavior: 'smooth' });
              }}
              className="px-4 py-2.5 bg-amber-400 hover:bg-amber-500 text-emerald-950 rounded-xl text-xs font-extrabold flex items-center gap-2 transition-all shadow-md active:scale-95"
            >
              <Tag className="w-4 h-4 text-emerald-950" />
              <span>सर्व बियाणे व खते दर पत्रक (Price List)</span>
            </button>
            <button
              onClick={() => setShowCompanyCatalog(true)}
              className="px-3.5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-sm active:scale-95"
            >
              <Building2 className="w-4 h-4 text-amber-300" />
              <span>{t('brandCatalog', 'कंपन्यांची सूची')}</span>
            </button>
            <button
              onClick={() => setShowPrintModal(true)}
              className="px-3.5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-all shadow-sm active:scale-95"
            >
              <Printer className="w-4 h-4 text-white" />
              <span>{t('printAdvisorySlip', 'पावती छापा')}</span>
            </button>
          </div>
        </div>

        {/* Quick Presets Strip */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 text-xs w-full max-w-full">
          <span className="text-emerald-200 text-[11px] font-semibold flex items-center gap-1 flex-shrink-0">
            <Sliders className="w-3.5 h-3.5 text-amber-300" /> {t('quickPresets', 'झटपट नमुना (Presets):')}
          </span>
          {PRESETS.map((p, idx) => (
            <button
              key={idx}
              onClick={() => applyPreset(p)}
              className="px-2.5 py-1 bg-white/10 hover:bg-white/25 rounded-lg border border-white/15 text-white text-[11px] font-medium whitespace-nowrap transition-colors flex-shrink-0 active:scale-95"
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Input Studio & Interactive Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ========================================================= */}
        {/* LEFT COLUMN: Farmer Input Studio (4 Cols) */}
        {/* ========================================================= */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h2 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#0F623D]" />
                <span>{t('farmerParameters', 'शेत व पिकाचा तपशील (Crop & Land)')}</span>
              </h2>
              <span className="text-[10px] bg-emerald-50 text-emerald-800 font-bold px-2 py-0.5 rounded border border-emerald-200">
                {season}
              </span>
            </div>

            {/* 1. Crop Selection */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center justify-between">
                <span>{t('cropType', 'पिकाचा प्रकार (Crop Type)')}</span>
                <span className="text-[10px] text-gray-400 font-normal">10+ Crops</span>
              </label>
              <select
                value={crop}
                onChange={(e) => handleCropChange(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0F623D] focus:border-transparent outline-none transition"
              >
                <option value="Wheat">गहू (Wheat)</option>
                <option value="Paddy / Rice">भात / धान (Paddy / Rice)</option>
                <option value="Soybean">सोयाबीन (Soybean)</option>
                <option value="Cotton">कापूस (Cotton)</option>
                <option value="Maize / Corn">मका (Maize / Corn)</option>
                <option value="Mustard">मोहरी (Mustard)</option>
                <option value="Gram / Chickpea">हरभरा / चना (Gram / Chickpea)</option>
                <option value="Groundnut">भुईमूग (Groundnut)</option>
                <option value="Bajra / Pearl Millet">बाजरी (Bajra)</option>
                <option value="Sugarcane">ऊस (Sugarcane)</option>
                <option value="Onion">कांदा (Onion)</option>
              </select>
            </div>

            {/* 2. Specific Seed Variety & Price Selector */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-gray-700 mb-1">
                <span>{t('specificVariety', 'बियाणे वाण व कंपनी (Variety & Price)')}</span>
                <span className="text-[10px] text-[#0F623D] font-bold">
                  {availableVarietiesForCrop.length} Available
                </span>
              </div>
              <select
                value={selectedVarietyId || plan.variety.id}
                onChange={(e) => setSelectedVarietyId(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50/40 text-gray-900 focus:bg-white focus:ring-2 focus:ring-[#0F623D] outline-none"
              >
                {availableVarietiesForCrop.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.varietyName} ({v.company}) - ₹{v.pricePerKg}/kg (₹{v.packagePrice} / Pkt)
                  </option>
                ))}
              </select>
              <div className="flex items-center justify-between mt-1 text-[11px] text-emerald-800 font-semibold px-1">
                <span>दर: ₹{plan.variety.pricePerKg} / kg</span>
                <span>पॅकिंग: ₹{plan.variety.packagePrice} ({plan.variety.packageSizeKg}kg)</span>
              </div>
            </div>

            {/* 3. Soil Type */}
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center justify-between">
                <span>{t('soilType', 'जमिनीचा प्रकार (Soil Type)')}</span>
                <span className="text-[10px] text-emerald-700 font-medium">
                  {SOIL_PROFILES.find(s => s.type === soilType)?.fertilityStatus} Fertility
                </span>
              </label>
              <select
                value={soilType}
                onChange={(e) => setSoilType(e.target.value)}
                className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0F623D] focus:border-transparent outline-none transition"
              >
                {SOIL_PROFILES.map((s) => (
                  <option key={s.type} value={s.type}>{s.label}</option>
                ))}
              </select>
              <p className="text-[10px] text-gray-500 mt-1 leading-normal italic">
                {SOIL_PROFILES.find(s => s.type === soilType)?.characteristics.slice(0, 75)}...
              </p>
            </div>

            {/* 4. Field Size (Acres) */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-gray-700 mb-1">
                <span>{t('fieldSize', 'शेती क्षेत्र (Field Size)')}</span>
                <span className="text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-extrabold text-xs">
                  {fieldSize} {t('acres', 'एकर (Acres)')}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="range"
                  min="0.5"
                  max="20"
                  step="0.5"
                  value={fieldSize}
                  onChange={(e) => setFieldSize(parseFloat(e.target.value))}
                  className="w-full accent-[#0F623D] h-2 bg-gray-200 rounded-lg cursor-pointer"
                />
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setFieldSize(Math.max(0.5, fieldSize - 0.5))}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    onClick={() => setFieldSize(fieldSize + 0.5)}
                    className="w-7 h-7 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold text-xs"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex justify-between text-[10px] text-gray-400 mt-1 px-1">
                <span>0.5 Ac</span>
                <span>5 Ac</span>
                <span>10 Ac</span>
                <span>20 Ac</span>
              </div>
            </div>

            {/* 5. Season & Location */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {t('season', 'हंगाम (Season)')}
                </label>
                <div className="grid grid-cols-3 gap-1 p-1 bg-gray-100 rounded-xl">
                  {(['Kharif', 'Rabi', 'Zaid'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSeason(s)}
                      className={`text-[11px] font-bold py-1.5 rounded-lg transition-all ${
                        season === s ? 'bg-[#0F623D] text-white shadow-sm' : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {t('stateLocation', 'राज्य (State)')}
                </label>
                <select
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="w-full text-xs font-semibold px-2.5 py-2 rounded-xl border border-gray-300 bg-gray-50 outline-none"
                >
                  {INDIAN_STATES.map(st => (
                    <option key={st.code} value={st.name}>{st.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* 6. Available Budget */}
            <div>
              <div className="flex items-center justify-between text-xs font-bold text-gray-700 mb-1">
                <span>{t('availableBudget', 'उपलब्ध भांडवल / बजेट (Budget)')}</span>
                <span className="text-[#0F623D] font-extrabold font-mono text-sm">
                  ₹{budget.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="number"
                step="1000"
                min="3000"
                value={budget}
                onChange={(e) => setBudget(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full text-xs font-semibold px-3 py-2 rounded-xl border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0F623D] outline-none"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {[15000, 25000, 40000, 60000, 100000].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBudget(b)}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border transition ${
                      budget === b ? 'bg-emerald-100 text-emerald-900 border-emerald-400 font-bold' : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    ₹{(b / 1000)}k
                  </button>
                ))}
              </div>
            </div>

            {/* Calculate Button */}
            <button
              onClick={handleSimulateRegenerate}
              disabled={isGenerating}
              className="w-full py-3 bg-[#0F623D] hover:bg-[#0C5031] text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-all active:scale-[0.98] mt-2"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-amber-300" />
                  <span>{t('calculating', 'Analyzing Soil & Seeds...')}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>{t('generatePlan', 'Generate AI Farming Plan')}</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Fertilizer Quota Info Box */}
          <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-4 space-y-2 text-xs text-emerald-900">
            <div className="flex items-center gap-2 font-bold text-emerald-950">
              <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0" />
              <span>{t('fcoCertified', 'DBT Subsidy & FCO Certified Guarantee')}</span>
            </div>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              All recommended fertilizers (IFFCO, Coromandel, NFL, RCF, GSFC) conform strictly to the Fertilizer Control Order (FCO). Subsidized prices are calculated as per Direct Benefit Transfer (DBT) guidelines.
            </p>
          </div>
        </div>

        {/* ========================================================= */}
        {/* RIGHT COLUMN: Interactive Agronomy Dashboard (8 Cols) */}
        {/* ========================================================= */}
        <div className="lg:col-span-8 space-y-5">
          {/* Top KPI Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* KPI 1: Estimated Total Cost */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-1">
              <div className="flex items-center justify-between text-gray-500 text-[11px] font-semibold">
                <span>{t('totalInputCost', 'एकूण खर्च (Cost)')}</span>
                <DollarSign className="w-4 h-4 text-[#0F623D]" />
              </div>
              <p className="text-xl font-extrabold text-gray-900 font-mono">
                ₹{plan.totalEstimatedInputCost.toLocaleString('en-IN')}
              </p>
              <div className="flex items-center gap-1.5 text-[10px]">
                <span className={`font-bold px-1.5 py-0.5 rounded ${
                  plan.budgetStatus === 'Comfortably Within Budget' 
                    ? 'bg-emerald-100 text-emerald-800' 
                    : plan.budgetStatus === 'Optimal Balanced Budget' 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'bg-rose-100 text-rose-800'
                }`}>
                  {plan.budgetUsedPercent}% {t('budgetUsed', 'of budget')}
                </span>
              </div>
            </div>

            {/* KPI 2: Seed Recommendation */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-1">
              <div className="flex items-center justify-between text-gray-500 text-[11px] font-semibold">
                <span>{t('recommendedSeed', 'निवडलेले बियाणे')}</span>
                <Sprout className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-sm font-extrabold text-gray-900 truncate" title={plan.variety.varietyName}>
                {plan.variety.varietyName}
              </p>
              <p className="text-[10px] text-emerald-700 font-bold truncate">
                {plan.variety.company} • ₹{plan.variety.pricePerKg}/kg
              </p>
            </div>

            {/* KPI 3: Expected Production */}
            <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-1">
              <div className="flex items-center justify-between text-gray-500 text-[11px] font-semibold">
                <span>{t('expectedYield', 'अपेक्षित उत्पादन')}</span>
                <Wheat className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-xl font-extrabold text-gray-900 font-mono">
                {plan.projectedYieldQuintals} <span className="text-xs font-normal text-gray-500">Qtl</span>
              </p>
              <p className="text-[10px] text-gray-500">
                MSP: ₹{plan.officialMspPerQtl} / Qtl
              </p>
            </div>

            {/* KPI 4: Estimated Revenue at MSP */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-2xl border border-emerald-200 shadow-sm space-y-1">
              <div className="flex items-center justify-between text-emerald-800 text-[11px] font-semibold">
                <span>{t('mspGrossReturn', 'हमीभाव उत्पन्न (MSP)')}</span>
                <TrendingUp className="w-4 h-4 text-emerald-700" />
              </div>
              <p className="text-xl font-extrabold text-emerald-950 font-mono">
                ₹{plan.projectedGrossRevenue.toLocaleString('en-IN')}
              </p>
              <p className="text-[10px] text-emerald-700 font-bold">
                Net Profit: ~₹{plan.projectedNetMargin.toLocaleString('en-IN')}
              </p>
            </div>
          </div>

          {/* Budget Utilization Gauge Bar */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-gray-700 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-[#0F623D]" />
                <span>{t('budgetAnalysis', 'भांडवल विनियोग (Budget Analysis):')}</span>
                <span className="font-normal text-gray-500">
                  ₹{plan.totalEstimatedInputCost.toLocaleString('en-IN')} / ₹{budget.toLocaleString('en-IN')}
                </span>
              </span>
              <span className={`text-[11px] font-extrabold ${
                plan.budgetVariance >= 0 ? 'text-emerald-700' : 'text-rose-600'
              }`}>
                {plan.budgetVariance >= 0 
                  ? `+ ₹${plan.budgetVariance.toLocaleString('en-IN')} ${t('savingsSurplus', 'शिल्लक (Surplus)')}`
                  : `- ₹${Math.abs(plan.budgetVariance).toLocaleString('en-IN')} ${t('deficit', 'तूट (Exceeds Budget)')}`
                }
              </span>
            </div>

            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden flex">
              <div 
                className={`h-full transition-all duration-500 ${
                  plan.budgetUsedPercent > 100 ? 'bg-rose-500' : 'bg-emerald-600'
                }`}
                style={{ width: `${Math.min(100, plan.budgetUsedPercent)}%` }}
              ></div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-gray-200 bg-white rounded-t-2xl px-2 pt-2 gap-1 overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-3.5 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'bg-emerald-50 text-[#0F623D] border-b-2 border-[#0F623D]'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('planOverview', 'आराखडा आढावा (Overview)')}</span>
            </button>

            <button
              onClick={() => setActiveTab('pricelist')}
              className={`px-3.5 py-2.5 text-xs font-extrabold rounded-t-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'pricelist'
                  ? 'bg-amber-100 text-emerald-950 border-b-2 border-amber-500'
                  : 'text-amber-800 bg-amber-50/50 hover:bg-amber-100'
              }`}
            >
              <Tag className="w-3.5 h-3.5 text-amber-600" />
              <span>दर पत्रक (Price List)</span>
              <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.2 rounded font-black">
                {CERTIFIED_SEEDS.length + FERTILIZER_PRODUCTS.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('seeds')}
              className={`px-3.5 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'seeds'
                  ? 'bg-emerald-50 text-[#0F623D] border-b-2 border-[#0F623D]'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Sprout className="w-3.5 h-3.5" />
              <span>{t('seedSelection', 'बियाणे शिफारस (Seeds)')}</span>
            </button>

            <button
              onClick={() => setActiveTab('fertilizers')}
              className={`px-3.5 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'fertilizers'
                  ? 'bg-emerald-50 text-[#0F623D] border-b-2 border-[#0F623D]'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{t('fertilizerPlan', 'खतांचे नियोजन (Fertilizers)')}</span>
            </button>

            <button
              onClick={() => setActiveTab('schedule')}
              className={`px-3.5 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'schedule'
                  ? 'bg-emerald-50 text-[#0F623D] border-b-2 border-[#0F623D]'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{t('farmingSchedule', 'शेती दिनदर्शिका (Timeline)')}</span>
            </button>

            <button
              onClick={() => setActiveTab('reminders')}
              className={`px-3.5 py-2.5 text-xs font-bold rounded-t-xl transition-all flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === 'reminders'
                  ? 'bg-emerald-50 text-[#0F623D] border-b-2 border-[#0F623D]'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{t('precautions', 'सूचना व रोग नियंत्रण')}</span>
            </button>
          </div>

          {/* ========================================================= */}
          {/* TAB: COMPREHENSIVE PRICE LIST (ALL SEEDS & FERTILIZERS) */}
          {/* ========================================================= */}
          {activeTab === 'pricelist' && (
            <div className="bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-5">
              {/* Header & Mode Switcher */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                    <Tag className="w-5 h-5 text-amber-600" />
                    <span>सर्व प्रमाणित बियाणे व खते अधिकृत दर पत्रक (Official Price Catalog)</span>
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Government subsidized DBT rates, FCO certifications, package sizes & MRP across top Indian manufacturers.
                  </p>
                </div>

                <div className="flex items-center p-1 bg-gray-100 rounded-xl">
                  <button
                    onClick={() => setPriceListType('seeds')}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                      priceListType === 'seeds'
                        ? 'bg-[#0F623D] text-white shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Sprout className="w-3.5 h-3.5" />
                    <span>बियाणे दर ({CERTIFIED_SEEDS.length})</span>
                  </button>
                  <button
                    onClick={() => setPriceListType('fertilizers')}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                      priceListType === 'fertilizers'
                        ? 'bg-[#0F623D] text-white shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    <span>खते दर ({FERTILIZER_PRODUCTS.length})</span>
                  </button>
                </div>
              </div>

              {/* Search & Filter Bar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-gray-400" />
                  <input
                    type="text"
                    placeholder={priceListType === 'seeds' ? "Search seed, brand, or crop..." : "Search fertilizer, grade, or brand..."}
                    value={priceSearch}
                    onChange={(e) => setPriceSearch(e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-[#0F623D] outline-none"
                  />
                </div>

                {priceListType === 'seeds' ? (
                  <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1">
                    <span className="text-xs text-gray-500 font-semibold flex items-center gap-1 flex-shrink-0">
                      <Filter className="w-3 h-3 text-gray-400" /> Crop:
                    </span>
                    {['All', 'Wheat', 'Paddy / Rice', 'Soybean', 'Cotton', 'Maize / Corn', 'Mustard', 'Gram / Chickpea', 'Groundnut', 'Onion'].map(cr => (
                      <button
                        key={cr}
                        onClick={() => setPriceCropFilter(cr)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                          priceCropFilter === cr
                            ? 'bg-emerald-800 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {cr}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1">
                    <span className="text-xs text-gray-500 font-semibold flex items-center gap-1 flex-shrink-0">
                      <Filter className="w-3 h-3 text-gray-400" /> Type:
                    </span>
                    {['All', 'Nitrogen', 'Phosphorus', 'Potassium', 'Complex NPK', 'Water Soluble WSF', 'Micronutrient', 'Bio-Fertilizer'].map(nt => (
                      <button
                        key={nt}
                        onClick={() => setPriceNutrientFilter(nt)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition ${
                          priceNutrientFilter === nt
                            ? 'bg-emerald-800 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {nt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* SEEDS PRICE LIST TABLE / CARDS */}
              {priceListType === 'seeds' && (
                <div className="space-y-3">
                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-gray-100 text-gray-700 font-extrabold border-b border-gray-200">
                        <tr>
                          <th className="p-3">पिक व वाण (Crop & Variety)</th>
                          <th className="p-3">कंपनी (Manufacturer)</th>
                          <th className="p-3">प्रकार (Category)</th>
                          <th className="p-3">पॅकिंग साईज (Pack Size)</th>
                          <th className="p-3 text-right">दर प्रति किलो (Price/Kg)</th>
                          <th className="p-3 text-right">पॅकेट/बॅग दर (Total MRP)</th>
                          <th className="p-3 text-center">कृती (Action)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {filteredSeeds.map((seed) => {
                          const isSelected = (selectedVarietyId || plan.variety.id) === seed.id;
                          return (
                            <tr 
                              key={seed.id} 
                              className={`hover:bg-emerald-50/50 transition-colors ${
                                isSelected ? 'bg-emerald-50/80 font-semibold' : ''
                              }`}
                            >
                              <td className="p-3">
                                <div className="font-extrabold text-gray-900">{seed.varietyName}</div>
                                <span className="text-[10px] text-gray-500 font-medium">{seed.crop} • {seed.durationDays} Days</span>
                              </td>
                              <td className="p-3">
                                <span className="text-emerald-800 font-bold flex items-center gap-1">
                                  <Building2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                                  {seed.company}
                                </span>
                              </td>
                              <td className="p-3">
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                  seed.category === 'Hybrid' ? 'bg-amber-100 text-amber-900' : 'bg-blue-100 text-blue-900'
                                }`}>
                                  {seed.category}
                                </span>
                              </td>
                              <td className="p-3 font-mono text-gray-700">
                                {seed.packageSizeKg} kg Bag/Pkt
                              </td>
                              <td className="p-3 text-right font-mono font-extrabold text-gray-900">
                                ₹{seed.pricePerKg.toFixed(2)} / kg
                              </td>
                              <td className="p-3 text-right font-mono font-black text-emerald-950 text-sm">
                                ₹{seed.packagePrice.toLocaleString('en-IN')}
                              </td>
                              <td className="p-3 text-center">
                                {isSelected ? (
                                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#0F623D] bg-emerald-100 px-2.5 py-1 rounded-lg">
                                    <Check className="w-3.5 h-3.5" /> निवडलेले (Active)
                                  </span>
                                ) : (
                                  <button
                                    onClick={() => {
                                      setCrop(seed.crop);
                                      setSelectedVarietyId(seed.id);
                                    }}
                                    className="px-2.5 py-1 text-[11px] font-bold text-gray-700 bg-gray-100 hover:bg-[#0F623D] hover:text-white rounded-lg transition-colors border border-gray-300"
                                  >
                                    आराखड्यात वापरा
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                  <div className="text-[11px] text-gray-500 text-right">
                    Showing {filteredSeeds.length} certified seed varieties with verified pricing.
                  </div>
                </div>
              )}

              {/* FERTILIZERS PRICE LIST TABLE / CARDS */}
              {priceListType === 'fertilizers' && (
                <div className="space-y-3">
                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-gray-100 text-gray-700 font-extrabold border-b border-gray-200">
                        <tr>
                          <th className="p-3">खताचे नाव व ग्रेड (Product & Grade)</th>
                          <th className="p-3">कंपनी (Manufacturer)</th>
                          <th className="p-3">पोषक घटक (Nutrient Type)</th>
                          <th className="p-3">पॅकिंग वजन (Packaging)</th>
                          <th className="p-3">सब्सिडी स्थिती (DBT Status)</th>
                          <th className="p-3 text-right">दर प्रति किलो/लिटर</th>
                          <th className="p-3 text-right">शासकीय अनुदानित दर (Subsidized MRP)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {filteredFertilizers.map((fert) => (
                          <tr key={fert.id} className="hover:bg-emerald-50/50 transition-colors">
                            <td className="p-3">
                              <div className="font-extrabold text-gray-900">{fert.name}</div>
                              <span className="text-[10px] text-gray-500 font-mono">{fert.grade}</span>
                            </td>
                            <td className="p-3">
                              <span className="text-emerald-800 font-bold flex items-center gap-1">
                                <Building2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                                {fert.company}
                              </span>
                            </td>
                            <td className="p-3">
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-800">
                                {fert.nutrientType}
                              </span>
                            </td>
                            <td className="p-3 font-mono text-gray-700">
                              {fert.packageSize}
                            </td>
                            <td className="p-3">
                              <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                                fert.subsidyType === 'Govt. Subsidized (DBT)' 
                                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                                  : 'bg-amber-100 text-amber-900'
                              }`}>
                                {fert.subsidyType}
                              </span>
                            </td>
                            <td className="p-3 text-right font-mono font-semibold text-gray-700">
                              ₹{fert.pricePerKg.toFixed(2)}
                            </td>
                            <td className="p-3 text-right font-mono font-black text-emerald-950 text-sm">
                              ₹{fert.subsidizedPricePerUnit.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="text-[11px] text-gray-500 text-right">
                    Showing {filteredFertilizers.length} authorized fertilizers adhering to Fertilizer Control Order (FCO).
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB 1: OVERVIEW */}
          {/* ========================================================= */}
          {activeTab === 'overview' && (
            <div className="space-y-4">
              {/* Seed Hero Card */}
              <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                  <div>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded uppercase">
                      Selected Certified Seed Match
                    </span>
                    <h3 className="text-base font-extrabold text-gray-900 mt-1">
                      {plan.variety.varietyName}
                    </h3>
                    <p className="text-xs text-emerald-800 font-bold flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-emerald-700" />
                      Manufacturer: {plan.variety.company} • ₹{plan.variety.pricePerKg}/kg
                    </p>
                  </div>
                  <div className="text-right sm:text-right">
                    <span className="text-xs text-gray-500">Seed Quantity Required</span>
                    <p className="text-base font-extrabold text-gray-900">
                      {plan.totalSeedKgNeeded} kg <span className="text-xs text-gray-500">({plan.seedPacketsNeeded} Packets/Bags)</span>
                    </p>
                    <span className="text-xs font-bold text-[#0F623D]">
                      Cost: ₹{plan.seedTotalCost.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div className="bg-gray-50 p-2.5 rounded-xl">
                    <span className="text-[10px] text-gray-400 block">Category</span>
                    <span className="font-bold text-gray-800">{plan.variety.category}</span>
                  </div>
                  <div className="bg-gray-50 p-2.5 rounded-xl">
                    <span className="text-[10px] text-gray-400 block">Duration</span>
                    <span className="font-bold text-gray-800">{plan.variety.durationDays} Days to Harvest</span>
                  </div>
                  <div className="bg-gray-50 p-2.5 rounded-xl">
                    <span className="text-[10px] text-gray-400 block">Sowing Spacing</span>
                    <span className="font-bold text-gray-800">{plan.variety.spacingCm}</span>
                  </div>
                  <div className="bg-gray-50 p-2.5 rounded-xl">
                    <span className="text-[10px] text-gray-400 block">Expected Yield</span>
                    <span className="font-bold text-emerald-800">{plan.variety.expectedYieldQtlPerAcre} Qtl/Acre</span>
                  </div>
                </div>
              </div>

              {/* Fertilizer Quick Breakdown */}
              <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3">
                <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                  <h3 className="font-bold text-sm text-gray-900 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#0F623D]" />
                    <span>{t('fertilizerApplicationPlan', 'खतांची शिफारस व कंपनी ब्रँड्स (Fertilizer Plan)')}</span>
                  </h3>
                  <span className="text-xs font-bold text-[#0F623D]">
                    Total: ₹{plan.fertilizerTotalCost.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {plan.fertilizerSchedule.map((item, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-emerald-50/50 border border-gray-100 transition gap-2">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-extrabold bg-[#0F623D] text-white px-2 py-0.5 rounded">
                            {item.daysAfterSowing}
                          </span>
                          <span className="font-bold text-xs text-gray-900">{item.productName}</span>
                        </div>
                        <p className="text-[11px] text-emerald-800 font-medium">
                          Company: <strong>{item.companyName}</strong> • {item.applicationMethod}
                        </p>
                      </div>
                      <div className="sm:text-right flex items-center sm:flex-col justify-between">
                        <span className="text-xs font-bold text-gray-900">
                          {item.quantityBagsOrBottles} {item.unitType}
                        </span>
                        <span className="text-[11px] font-semibold text-gray-600">
                          ₹{item.estimatedCost.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Soil Specific Care Alert */}
              <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4 flex items-start gap-3">
                <Info className="w-5 h-5 text-amber-700 flex-shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs text-amber-900">
                  <span className="font-bold block">
                    Soil Adjustment Note for {soilType}:
                  </span>
                  <p className="text-[11px] leading-relaxed text-amber-800">
                    {plan.soilAdjustmentNote}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SEED SELECTION & ALTERNATIVES */}
          {activeTab === 'seeds' && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5">
              <div>
                <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                  <Sprout className="w-5 h-5 text-[#0F623D]" />
                  <span>Certified Seeds & Authorized Company Varieties</span>
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  High-yielding certified seed varieties specifically optimized for {crop} in {soilType}.
                </p>
              </div>

              {/* Primary Match */}
              <div className="border-2 border-[#0F623D] rounded-2xl p-5 bg-emerald-50/20 relative space-y-3">
                <div className="flex items-center justify-between">
                  <span className="bg-[#0F623D] text-white text-[11px] font-extrabold px-3 py-1 rounded-full flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Currently Selected Variety
                  </span>
                  <span className="text-xs font-mono font-bold text-[#0F623D]">
                    ₹{plan.variety.pricePerKg} / kg (₹{plan.variety.packagePrice} / Pkt)
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  <div>
                    <h4 className="text-lg font-extrabold text-gray-900">{plan.variety.varietyName}</h4>
                    <p className="text-xs font-bold text-emerald-800 flex items-center gap-1 mt-0.5">
                      <Building2 className="w-3.5 h-3.5" /> Manufacturer: {plan.variety.company}
                    </p>
                    <p className="text-xs text-gray-600 mt-2">
                      <strong>Target Seed Rate:</strong> {plan.variety.seedRateKgPerAcre} kg / acre (Total: {plan.totalSeedKgNeeded} kg for {fieldSize} acres)
                    </p>
                  </div>

                  <div className="space-y-1.5 text-xs text-gray-700">
                    <div>
                      <strong className="text-gray-900">Key Agronomic Traits:</strong>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {plan.variety.keyTraits.map((t, idx) => (
                          <span key={idx} className="bg-white border border-gray-200 text-gray-700 px-2 py-0.5 rounded text-[10px]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="pt-1">
                      <strong className="text-gray-900">Disease Resistance:</strong>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {plan.variety.diseaseResistance.map((d, idx) => (
                          <span key={idx} className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-[10px] font-semibold">
                            ✓ {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Alternative Varieties by Other Reputable Companies */}
              {plan.alternativeVarieties.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                    Alternative Reputable Seed Company Options for {crop}:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {plan.alternativeVarieties.map((alt) => (
                      <div key={alt.id} className="p-4 rounded-xl border border-gray-200 bg-gray-50 hover:bg-white hover:border-[#0F623D] transition space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h5 className="font-bold text-xs text-gray-900">{alt.varietyName}</h5>
                            <p className="text-[11px] text-emerald-700 font-bold flex items-center gap-1">
                              <Building2 className="w-3 h-3" /> {alt.company}
                            </p>
                          </div>
                          <span className="text-[11px] font-bold text-gray-700 font-mono">
                            ₹{alt.pricePerKg}/kg
                          </span>
                        </div>
                        <div className="text-[10px] text-gray-500 space-y-1">
                          <p>Duration: {alt.durationDays} days • Yield: ~{alt.expectedYieldQtlPerAcre} Qtl/Acre</p>
                          <p className="truncate">Traits: {alt.keyTraits.join(', ')}</p>
                        </div>
                        <button
                          onClick={() => setSelectedVarietyId(alt.id)}
                          className="w-full py-1.5 bg-white hover:bg-emerald-50 text-[#0F623D] border border-emerald-300 font-bold text-xs rounded-lg transition"
                        >
                          Select This Variety (₹{alt.packagePrice} / Pkt)
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: DETAILED FERTILIZER SCHEDULE */}
          {activeTab === 'fertilizers' && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                    <Layers className="w-5 h-5 text-[#0F623D]" />
                    <span>Scientific Fertilizer Application Schedule</span>
                  </h3>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Specific dosage, branded formulations, and application technique calculated for {fieldSize} Acres.
                  </p>
                </div>
                <div className="bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 text-right">
                  <span className="text-[10px] text-gray-500 block">Total Fertilizer Cost</span>
                  <span className="text-sm font-extrabold text-emerald-950 font-mono">
                    ₹{plan.fertilizerTotalCost.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {plan.fertilizerSchedule.map((item, idx) => (
                  <div key={idx} className="border border-gray-200 rounded-2xl p-4 bg-white hover:border-[#0F623D]/50 transition space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#0F623D] text-white flex items-center justify-center font-bold text-xs">
                          {idx + 1}
                        </span>
                        <div>
                          <span className="text-xs font-bold text-gray-900">{item.stageName}</span>
                          <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded font-semibold ml-2">
                            {item.daysAfterSowing}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-extrabold text-gray-900">
                          {item.quantityBagsOrBottles} {item.unitType}
                        </span>
                        <span className="text-xs text-[#0F623D] font-bold block font-mono">
                          ₹{item.estimatedCost.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                      <div>
                        <span className="text-[10px] text-gray-400 block">Product</span>
                        <strong className="text-gray-900">{item.productName}</strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block">Manufacturer / Company</span>
                        <strong className="text-emerald-800 flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-emerald-600" />
                          {item.companyName}
                        </strong>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block">Application Method</span>
                        <span className="font-semibold text-gray-700">{item.applicationMethod}</span>
                      </div>
                    </div>

                    <p className="text-[11px] text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100 leading-relaxed">
                      💡 <strong>Agronomic Guidance:</strong> {item.actionInstructions}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: FARMING SCHEDULE & TIMELINE */}
          {activeTab === 'schedule' && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-6">
              <div>
                <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#0F623D]" />
                  <span>Week-by-Week Actionable Crop Calendar (Sowing to Harvest)</span>
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Follow these essential milestones to maximize crop quality and achieve FCI FAQ grade standards.
                </p>
              </div>

              <div className="relative border-l-2 border-emerald-300 ml-4 space-y-6 pb-2">
                {plan.farmingCalendar.map((m, idx) => (
                  <div key={idx} className="relative pl-6 space-y-1.5">
                    <div className="absolute -left-2.5 top-0.5 w-5 h-5 rounded-full bg-[#0F623D] border-4 border-white shadow flex items-center justify-center">
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <span className="text-xs font-extrabold text-[#0F623D] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {m.dayRange}
                      </span>
                      <span className="text-xs font-bold text-gray-800">{m.stageTitle}</span>
                    </div>

                    <p className="text-xs font-medium text-gray-600 italic">
                      Focus: {m.focus}
                    </p>

                    <ul className="text-xs text-gray-700 space-y-1 pt-1">
                      {m.instructions.map((ins, iIdx) => (
                        <li key={iIdx} className="flex items-start gap-1.5">
                          <span className="text-emerald-600 font-bold">•</span>
                          <span>{ins}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11px]">
                      <div className="bg-blue-50 text-blue-900 p-2 rounded-lg border border-blue-200 flex items-center gap-1.5">
                        <Droplet className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        <span>{m.irrigationNotice}</span>
                      </div>
                      <div className="bg-amber-50 text-amber-900 p-2 rounded-lg border border-amber-200 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                        <span>{m.weatherRiskAlert}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: PRECAUTIONS & PEST ALERTS */}
          {activeTab === 'reminders' && (
            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm space-y-5">
              <div>
                <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-[#0F623D]" />
                  <span>Important Agronomy Reminders & Disease Surveillance</span>
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  Critical reminders and proactive protection measures for {crop} in {stateName}.
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                  Critical Advisory Reminders:
                </h4>
                {plan.criticalReminders.map((rem, idx) => (
                  <div key={idx} className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
                    <span>{rem}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                  Pest & Plant Health Watch:
                </h4>
                {plan.pestAndDiseaseWarnings.map((warn, idx) => (
                  <div key={idx} className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                    <span>{warn}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ========================================================= */}
      {/* MODAL 1: Seed & Fertilizer Company Catalog */}
      {/* ========================================================= */}
      {showCompanyCatalog && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-300 max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-scaleIn">
            <div className="bg-[#0F623D] text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-amber-300" />
                <div>
                  <h3 className="font-extrabold text-sm sm:text-base">
                    Authorized Seed & Fertilizer Manufacturer Directory
                  </h3>
                  <p className="text-xs text-emerald-100">
                    Recognized certified brands, headquarters, and farmer helplines
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowCompanyCatalog(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition"
              >
                ✕
              </button>
            </div>

            {/* Filter and Search */}
            <div className="p-4 bg-gray-50 border-b border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-gray-200 w-full sm:w-auto">
                {(['All', 'Seed', 'Fertilizer'] as const).map((type) => (
                  <button
                    key={type}
                    onClick={() => setCompanyFilter(type)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition ${
                      companyFilter === type ? 'bg-[#0F623D] text-white' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {type} Companies
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search company or brand..."
                  value={companySearch}
                  onChange={(e) => setCompanySearch(e.target.value)}
                  className="w-full text-xs pl-9 pr-3 py-2 rounded-xl border border-gray-300 bg-white outline-none focus:ring-2 focus:ring-[#0F623D]"
                />
              </div>
            </div>

            {/* Directory List */}
            <div className="p-5 overflow-y-auto space-y-3 flex-1">
              {filteredCompanies.map((c) => (
                <div key={c.id} className="p-4 rounded-xl border border-gray-200 bg-white hover:border-emerald-300 transition space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-extrabold text-sm text-gray-900">{c.name}</h4>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                          c.type === 'Seed' ? 'bg-amber-100 text-amber-900' : c.type === 'Fertilizer' ? 'bg-emerald-100 text-emerald-900' : 'bg-blue-100 text-blue-900'
                        }`}>
                          {c.type}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" /> {c.headquarters}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-gray-400 block">Farmer Helpline</span>
                      <span className="text-xs font-bold text-[#0F623D] flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {c.helpline}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 block mb-1">Renowned Products / Brands:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {c.popularBrands.map((b, bIdx) => (
                        <span key={bIdx} className="bg-gray-100 text-gray-800 text-[11px] font-medium px-2 py-0.5 rounded-md border border-gray-200">
                          {b}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-[10px] text-gray-400 pt-1 border-t border-gray-100">
                    Certification: {c.certification}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
              <button
                onClick={() => setShowCompanyCatalog(false)}
                className="px-5 py-2 bg-gray-800 hover:bg-gray-900 text-white text-xs font-bold rounded-xl transition"
              >
                Close Directory
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 2: Printable Farmer Advisory Slip */}
      {/* ========================================================= */}
      {showPrintModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-gray-300 max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-scaleIn">
            <div className="bg-[#0F623D] text-white p-4 flex items-center justify-between no-print">
              <div className="flex items-center gap-2">
                <Printer className="w-5 h-5 text-amber-300" />
                <h3 className="font-bold text-sm">Print Official Agronomy Advisory Slip</h3>
              </div>
              <button
                onClick={() => setShowPrintModal(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Printable Document Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-gray-900 print:p-0 flex-1 font-sans">
              {/* Header */}
              <div className="text-center border-b-2 border-dashed border-gray-300 pb-4 space-y-1">
                <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full text-xs font-extrabold mb-1">
                  SHETKARI RAJA • कृषी सल्लागार व दर पत्रिका
                </div>
                <h2 className="text-lg font-extrabold uppercase tracking-wide">
                  Official Farmer Agri-Input & Farming Advisory
                </h2>
                <p className="text-xs text-gray-500">
                  Govt. of India & State APMC Mandi Procurement Ecosystem
                </p>
                <div className="flex justify-center gap-4 text-[11px] text-gray-600 font-mono mt-1">
                  <span>Date: {new Date().toLocaleDateString('en-IN')}</span>
                  <span>Advisory Ref: ADV-{Date.now().toString().slice(-6)}</span>
                </div>
              </div>

              {/* Farmer & Land Particulars */}
              <div className="grid grid-cols-2 gap-3 text-xs bg-gray-50 p-3 rounded-xl border border-gray-200">
                <div>
                  <span className="text-gray-500">Crop:</span> <strong className="text-gray-900">{crop} ({season})</strong>
                </div>
                <div>
                  <span className="text-gray-500">Field Size:</span> <strong className="text-gray-900">{fieldSize} Acres</strong>
                </div>
                <div>
                  <span className="text-gray-500">Soil Type:</span> <strong className="text-gray-900">{soilType}</strong>
                </div>
                <div>
                  <span className="text-gray-500">Location:</span> <strong className="text-gray-900">{district}, {stateName}</strong>
                </div>
              </div>

              {/* Seed Recommendation */}
              <div className="space-y-1 text-xs">
                <h4 className="font-bold text-gray-900 uppercase text-[11px] border-b pb-1">
                  1. Recommended Certified Seed & Price:
                </h4>
                <div className="flex justify-between items-center py-1">
                  <div>
                    <strong className="text-sm">{plan.variety.varietyName}</strong>
                    <p className="text-[11px] text-emerald-800 font-semibold">
                      Company: {plan.variety.company} • Rate: ₹{plan.variety.pricePerKg}/kg
                    </p>
                  </div>
                  <div className="text-right font-mono">
                    <p className="font-bold">{plan.totalSeedKgNeeded} kg ({plan.seedPacketsNeeded} Packets)</p>
                    <p className="text-gray-600">₹{plan.seedTotalCost.toLocaleString('en-IN')}</p>
                  </div>
                </div>
              </div>

              {/* Fertilizer Schedule */}
              <div className="space-y-1 text-xs">
                <h4 className="font-bold text-gray-900 uppercase text-[11px] border-b pb-1">
                  2. Stage-Wise Fertilizer Plan & Subsidized Prices:
                </h4>
                <table className="w-full text-left border-collapse text-[11px]">
                  <thead>
                    <tr className="border-b text-gray-500">
                      <th className="py-1">Stage</th>
                      <th>Product & Company</th>
                      <th className="text-right">Qty</th>
                      <th className="text-right">Est. Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    {plan.fertilizerSchedule.map((f, idx) => (
                      <tr key={idx} className="border-b border-gray-100">
                        <td className="py-1 font-semibold">{f.daysAfterSowing}</td>
                        <td>
                          <div>{f.productName}</div>
                          <span className="text-[10px] text-gray-500 font-medium">({f.companyName})</span>
                        </td>
                        <td className="text-right font-semibold">{f.quantityBagsOrBottles}</td>
                        <td className="text-right font-mono">₹{f.estimatedCost}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary Financials */}
              <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-xs space-y-1">
                <div className="flex justify-between font-bold text-gray-900">
                  <span>Total Input Cost (Seed + Fertilizer):</span>
                  <span className="font-mono text-sm text-[#0F623D]">₹{plan.totalEstimatedInputCost.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Available Farmer Budget:</span>
                  <span className="font-mono">₹{budget.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-emerald-800 font-semibold pt-1 border-t border-emerald-200">
                  <span>Projected Yield @ Official MSP:</span>
                  <span className="font-mono">{plan.projectedYieldQuintals} Qtl (~₹{plan.projectedGrossRevenue.toLocaleString('en-IN')})</span>
                </div>
              </div>

              {/* Authorized Stamp */}
              <div className="pt-4 border-t border-dashed border-gray-300 flex items-center justify-between text-[10px] text-gray-400">
                <div>
                  <p>Certified by AI Krishi Kendra</p>
                  <p>FCO / DBT Compliant Calculation</p>
                </div>
                <div className="text-right border-t border-gray-400 pt-1 w-36">
                  Agronomy Officer Seal / Signature
                </div>
              </div>
            </div>

            {/* Print Action Bar */}
            <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between no-print">
              <button
                onClick={() => setShowPrintModal(false)}
                className="px-4 py-2 text-xs font-bold text-gray-600 hover:bg-gray-200 rounded-xl transition"
              >
                Close
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 bg-[#0F623D] hover:bg-[#0C5031] text-white text-xs font-extrabold rounded-xl shadow flex items-center gap-2 transition"
              >
                <Printer className="w-4 h-4 text-amber-300" />
                <span>Print Document</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
