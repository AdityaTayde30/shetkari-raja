import React, { useState, useEffect } from 'react';
import { 
  CloudRain, 
  Sun, 
  Wind, 
  Truck, 
  AlertTriangle, 
  CheckCircle, 
  Phone, 
  MapPin, 
  Sparkles, 
  Clock,
  Gauge,
  Droplets,
  Thermometer,
  RefreshCw,
  Activity,
  Layers,
  ShieldCheck,
  Compass,
  ArrowUpRight,
  TrendingDown
} from 'lucide-react';
import { 
  SUPPORTED_MANDI_LOCATIONS, 
  fetchAgrometData, 
  AgrometData, 
  MandiLocation 
} from '../../lib/agrometApi';
import { useLanguage } from '../../context/LanguageContext';

export const WeatherLogisticsPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedMandiId, setSelectedMandiId] = useState<string>('karnal');
  const [agromet, setAgromet] = useState<AgrometData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [bookedTruckId, setBookedTruckId] = useState<string | null>(null);
  const [selectedHourTab, setSelectedHourTab] = useState<'solar' | 'soil' | 'temp'>('solar');

  useEffect(() => {
    loadAgromet(selectedMandiId);
  }, [selectedMandiId]);

  const loadAgromet = async (mandiId: string) => {
    setLoading(true);
    try {
      const data = await fetchAgrometData(mandiId);
      setAgromet(data);
    } catch (err) {
      console.error('Failed to load agromet data:', err);
    } finally {
      setLoading(false);
    }
  };

  const selectedMandi = SUPPORTED_MANDI_LOCATIONS.find(m => m.id === selectedMandiId) || SUPPORTED_MANDI_LOCATIONS[0];

  const availableTransporters = [
    {
      id: 't_01',
      transporterName: 'Gurdeep Mini-Truck Transport',
      vehicleType: 'Mahindra Bolero Pickup (Max 2.5 MT)',
      ratePerKm: '₹22/km',
      rating: 4.9,
      phone: '+91 98765 12345',
      location: `Taraori (8 km from ${selectedMandi.name})`,
      eta: '20 mins'
    },
    {
      id: 't_02',
      transporterName: 'Kisan Ekta Trolley Aggregator',
      vehicleType: 'John Deere Heavy Tractor Trolley (5 MT)',
      ratePerKm: '₹35/km',
      rating: 4.8,
      phone: '+91 98123 67890',
      location: `${selectedMandi.district} Sector 4`,
      eta: '15 mins'
    },
    {
      id: 't_03',
      transporterName: 'State Road Carrier Express',
      vehicleType: 'Tata 407 Cargo (4 MT)',
      ratePerKm: '₹30/km',
      rating: 4.7,
      phone: '+91 94160 55443',
      location: `${selectedMandi.district} Highway Exit`,
      eta: '35 mins'
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0F623D] via-[#0A4A2D] to-[#042817] text-white p-6 rounded-2xl shadow-lg flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-amber-400 text-gray-950 text-[10px] font-black rounded-full flex items-center gap-1 uppercase tracking-wider">
              <Activity className="w-3 h-3 text-emerald-950" /> ECMWF Agromet & Solar Radiation API
            </span>
            <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-[10px] font-bold rounded-full">
              Live Mandi Grid Coordinates
            </span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2 pt-1">
            {t('weatherRadarTitle', 'हवामान, सौर ऊर्जा आणि वाहतूक रडार (Agromet, Solar & Logistics Radar)')}
          </h1>
          <p className="text-xs text-emerald-100/80 leading-relaxed">
            {t('weatherRadarSubtitle', 'Highly granular predictive agrometeorology, surface solar irradiance (W/m²), dual-depth soil moisture (m³/m³), grain sun-drying suitability, and verified local tractor/truck haulage.')}
          </p>
        </div>

        {/* Mandi Selector */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 bg-white/10 p-2 rounded-xl backdrop-blur-sm border border-white/20 max-w-full">
          <MapPin className="w-4 h-4 text-amber-300" />
          <div className="min-w-0 flex-1">
            <span className="block text-[9px] uppercase tracking-wider text-emerald-200 font-bold">{t('selectMandiYard', 'Select Mandi Yard')}:</span>
            <select
              value={selectedMandiId}
              onChange={e => setSelectedMandiId(e.target.value)}
              className="bg-transparent text-white font-bold text-sm outline-none cursor-pointer pr-4 max-w-[200px] sm:max-w-none truncate w-full"
            >
              {SUPPORTED_MANDI_LOCATIONS.map(m => (
                <option key={m.id} value={m.id} className="text-gray-900 bg-white font-medium">
                  {m.name} ({m.state})
                </option>
              ))}
            </select>
          </div>
          <button 
            onClick={() => loadAgromet(selectedMandiId)} 
            disabled={loading}
            className="p-2 hover:bg-white/10 rounded-lg text-emerald-200 transition-colors"
            title="Refresh Live Met Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mandi GPS & Source Meta Strip */}
      <div className="bg-white border border-gray-200 px-4 py-3 rounded-xl shadow-sm flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="font-semibold text-gray-700 flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-emerald-700" />
            <strong>Location:</strong> {selectedMandi.name}, {selectedMandi.district} ({selectedMandi.state})
          </span>
          <span className="text-gray-500 font-mono text-[11px] bg-gray-100 px-2 py-0.5 rounded border">
            GPS: {selectedMandi.latitude.toFixed(4)}° N, {selectedMandi.longitude.toFixed(4)}° E
          </span>
          <span className="text-gray-500">
            Source: <strong className="text-emerald-800">{agromet?.modelSource || 'Open-Meteo ECMWF'}</strong>
          </span>
        </div>
        <div className="text-gray-400 text-[11px]">
          Synced: <span className="font-semibold text-gray-700">{agromet?.fetchedAt || 'Just now'}</span>
        </div>
      </div>

      {/* 4 Primary Granular Agromet Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Solar Irradiance & Grain Drying */}
        <div className="bg-white rounded-2xl p-5 border border-amber-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -right-3 -top-3 w-20 h-20 bg-amber-100/50 rounded-full blur-xl pointer-events-none" />
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase font-black tracking-wider text-amber-700 flex items-center gap-1">
                <Sun className="w-3.5 h-3.5 text-amber-500" /> {t('solarRadiation', 'Solar Radiation')}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                agromet?.dryingIndex.status === 'EXCELLENT' ? 'bg-emerald-100 text-emerald-800' :
                agromet?.dryingIndex.status === 'GOOD' ? 'bg-blue-100 text-blue-800' :
                agromet?.dryingIndex.status === 'MODERATE' ? 'bg-amber-100 text-amber-800' :
                'bg-rose-100 text-rose-800'
              }`}>
                {agromet?.dryingIndex.status || 'ANALYZING'}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-gray-900">
                {agromet?.current.shortwave_radiation !== undefined ? Math.round(agromet.current.shortwave_radiation) : '--'}
              </span>
              <span className="text-xs font-bold text-gray-500">W/m² Irradiance</span>
            </div>

            <div className="mt-2 space-y-1 text-[11px] text-gray-600">
              <div className="flex justify-between">
                <span>Direct Normal (DNI):</span>
                <span className="font-semibold text-gray-900">{agromet?.current.direct_normal_irradiance || 0} W/m²</span>
              </div>
              <div className="flex justify-between">
                <span>Grain Drying Rate:</span>
                <span className="font-semibold text-emerald-700">{agromet?.dryingIndex.dryingRate}</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-amber-100 text-[10px] text-amber-900 bg-amber-50/70 p-2 rounded-lg leading-snug">
            💡 {agromet?.dryingIndex.advisory}
          </div>
        </div>

        {/* Card 2: Soil Moisture Profile */}
        <div className="bg-white rounded-2xl p-5 border border-blue-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase font-black tracking-wider text-blue-700 flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5 text-blue-500" /> {t('granularSoilMoisture', 'Granular Soil Moisture')}
              </span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                agromet?.trafficability.status === 'OPTIMAL' ? 'bg-emerald-100 text-emerald-800' :
                agromet?.trafficability.status === 'MODERATE_SLIP' ? 'bg-amber-100 text-amber-800' :
                'bg-rose-100 text-rose-800'
              }`}>
                {agromet?.trafficability.label || 'OPTIMAL'}
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-gray-900">
                {agromet?.current.soil_moisture_0_to_1cm !== undefined 
                  ? (agromet.current.soil_moisture_0_to_1cm * 100).toFixed(1) 
                  : '--'}%
              </span>
              <span className="text-xs font-bold text-gray-500">
                ({agromet?.current.soil_moisture_0_to_1cm} m³/m³)
              </span>
            </div>

            <div className="mt-2 space-y-1 text-[11px] text-gray-600">
              <div className="flex justify-between">
                <span>Topsoil Layer (0–1 cm):</span>
                <span className="font-semibold text-gray-900">{agromet?.current.soil_moisture_0_to_1cm} m³/m³</span>
              </div>
              <div className="flex justify-between">
                <span>Seedbed Depth (1–3 cm):</span>
                <span className="font-semibold text-gray-900">{agromet?.current.soil_moisture_1_to_3cm} m³/m³</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-blue-100 text-[10px] text-blue-900 bg-blue-50/70 p-2 rounded-lg leading-snug">
            🚜 <strong>Tractor Haulage:</strong> {agromet?.trafficability.description}
          </div>
        </div>

        {/* Card 3: Dual-Depth Soil Temperature */}
        <div className="bg-white rounded-2xl p-5 border border-emerald-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase font-black tracking-wider text-emerald-700 flex items-center gap-1">
                <Thermometer className="w-3.5 h-3.5 text-emerald-600" /> {t('soilTemperature', 'Soil Temperature')}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-100 text-emerald-800">
                Dual Probe
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-gray-900">
                {agromet?.current.soil_temperature_0cm !== undefined ? agromet.current.soil_temperature_0cm.toFixed(1) : '--'}°C
              </span>
              <span className="text-xs font-bold text-gray-500">Surface (0 cm)</span>
            </div>

            <div className="mt-2 space-y-1 text-[11px] text-gray-600">
              <div className="flex justify-between">
                <span>Sub-surface (6 cm depth):</span>
                <span className="font-semibold text-emerald-900">{agromet?.current.soil_temperature_6cm?.toFixed(1) || '--'}°C</span>
              </div>
              <div className="flex justify-between">
                <span>Thermal Dissipation:</span>
                <span className="font-semibold text-gray-900">
                  {agromet ? Math.abs((agromet.current.soil_temperature_0cm || 0) - (agromet.current.soil_temperature_6cm || 0)).toFixed(1) : 0}°C Δ
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-emerald-100 text-[10px] text-emerald-900 bg-emerald-50/70 p-2 rounded-lg leading-snug">
            🌱 <strong>Floor Unloading:</strong> Produce unloaded directly onto yard slabs absorbs thermal floor heat. Optimal unloading &lt; 32°C.
          </div>
        </div>

        {/* Card 4: Atmospheric & Evapotranspiration */}
        <div className="bg-white rounded-2xl p-5 border border-purple-200 shadow-sm relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase font-black tracking-wider text-purple-700 flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-purple-600" /> {t('faoEvapotranspiration', 'Crop ET0 & Atmosphere')}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-purple-100 text-purple-800">
                FAO-56 Standard
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-gray-900">
                {agromet?.current.et0_fao_evapotranspiration !== undefined 
                  ? agromet.current.et0_fao_evapotranspiration.toFixed(2) 
                  : '--'}
              </span>
              <span className="text-xs font-bold text-gray-500">mm ET0 / hour</span>
            </div>

            <div className="mt-2 space-y-1 text-[11px] text-gray-600">
              <div className="flex justify-between">
                <span>Ambient Air Temp:</span>
                <span className="font-semibold text-gray-900">{agromet?.current.temperature_2m || '--'}°C</span>
              </div>
              <div className="flex justify-between">
                <span>Relative Air Humidity:</span>
                <span className="font-semibold text-gray-900">{agromet?.current.relative_humidity_2m || '--'}%</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-purple-100 text-[10px] text-purple-900 bg-purple-50/70 p-2 rounded-lg leading-snug">
            💧 <strong>Atmospheric Demand:</strong> High ET0 indicates rapid ambient moisture extraction from unsealed gunny bags.
          </div>
        </div>
      </div>

      {/* 24-Hour Agromet Timeline Visualizer */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
          <div>
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0F623D]" />
              {t('timeline24Hr', '24-Hour Predictive Agrometeorological & Solar Timeline')}
            </h3>
            <p className="text-xs text-gray-500">Hourly ECMWF forecast to plan optimal threshing, open-air sun drying, and dispatch times</p>
          </div>

          <div className="flex bg-gray-100 p-1 rounded-lg text-xs font-bold">
            <button
              onClick={() => setSelectedHourTab('solar')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                selectedHourTab === 'solar' ? 'bg-white text-amber-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              ☀️ Solar Irradiance (W/m²)
            </button>
            <button
              onClick={() => setSelectedHourTab('soil')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                selectedHourTab === 'soil' ? 'bg-white text-blue-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              💧 Soil Moisture (m³/m³)
            </button>
            <button
              onClick={() => setSelectedHourTab('temp')}
              className={`px-3 py-1.5 rounded-md transition-all ${
                selectedHourTab === 'temp' ? 'bg-white text-emerald-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🌡️ Soil vs Air Temp (°C)
            </button>
          </div>
        </div>

        {/* Timeline Horizontal Scrollable Bars */}
        <div className="overflow-x-auto pb-2">
          <div className="min-w-[760px] grid grid-cols-12 gap-2 pt-2">
            {agromet?.hourly.time.slice(0, 12).map((timeStr, idx) => {
              const hourLabel = timeStr.includes('T') ? timeStr.split('T')[1].slice(0, 5) : timeStr;
              const solarVal = agromet.hourly.shortwave_radiation[idx] || 0;
              const soilMoist = agromet.hourly.soil_moisture_0_to_1cm[idx] || 0;
              const airTemp = agromet.hourly.temperature_2m[idx] || 0;
              const soilTemp = agromet.hourly.soil_temperature_0cm[idx] || 0;

              return (
                <div key={idx} className="bg-gray-50 p-3 rounded-xl border border-gray-200 flex flex-col items-center justify-between text-center min-h-[140px] hover:border-emerald-400 transition-all">
                  <span className="text-[11px] font-mono font-bold text-gray-500">{hourLabel}</span>

                  {selectedHourTab === 'solar' && (
                    <div className="my-auto space-y-1 w-full flex flex-col items-center">
                      <div 
                        className="w-4 rounded-t bg-amber-400 transition-all"
                        style={{ height: `${Math.max(8, Math.min(60, (solarVal / 1000) * 60))}px` }}
                      />
                      <span className="text-xs font-black text-gray-900">{Math.round(solarVal)}</span>
                      <span className="text-[9px] text-gray-400 uppercase">W/m²</span>
                    </div>
                  )}

                  {selectedHourTab === 'soil' && (
                    <div className="my-auto space-y-1 w-full flex flex-col items-center">
                      <div 
                        className="w-4 rounded-t bg-blue-500 transition-all"
                        style={{ height: `${Math.max(8, Math.min(60, soilMoist * 150))}px` }}
                      />
                      <span className="text-xs font-black text-blue-900">{soilMoist.toFixed(2)}</span>
                      <span className="text-[9px] text-gray-400 uppercase">m³/m³</span>
                    </div>
                  )}

                  {selectedHourTab === 'temp' && (
                    <div className="my-auto space-y-1 text-xs">
                      <div className="text-emerald-700 font-black">{Math.round(soilTemp)}°C <span className="text-[9px] text-gray-400">soil</span></div>
                      <div className="text-gray-700 font-semibold">{Math.round(airTemp)}°C <span className="text-[9px] text-gray-400">air</span></div>
                    </div>
                  )}

                  <span className="text-[9px] font-bold text-gray-400">
                    {solarVal > 500 ? '☀️ Peak Sun' : solarVal > 150 ? '⛅ Diffuse' : '🌙 Night/Low'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1 border-t">
          <span>🕒 Showing next 12 hourly intervals from current ECMWF IFS model run</span>
          <span className="font-semibold text-emerald-800">Optimal Grain Sun Drying Window: 10:00 AM – 03:30 PM (&gt;500 W/m²)</span>
        </div>
      </div>

      {/* Yard Congestion & Queue Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-400">Current Mandi Yard Queue</span>
            <p className="text-2xl font-black text-gray-900 mt-1">4 Tractors</p>
            <p className="text-xs text-emerald-700 font-semibold mt-1">Normal inflow • No yard bottleneck</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Gauge className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-400">Weighbridge Wait Time</span>
            <p className="text-2xl font-black text-emerald-800 mt-1">12 Mins</p>
            <p className="text-xs text-gray-500 mt-1">Digital Scales #1, #2 & #3 Online</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-400">Smart Arrival Recommendation</span>
            <p className="text-lg font-black text-indigo-700 mt-1">Tomorrow 10:15 AM</p>
            <p className="text-xs text-indigo-600 font-semibold mt-1">Matches peak solar drying window</p>
          </div>
          <div className="w-12 h-12 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Verified Local Transporter Aggregator */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3">
          <div>
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <Truck className="w-4 h-4 text-[#0F623D]" />
              Verified Local Transporter Aggregator (On-Demand Mandi Haulage)
            </h3>
            <p className="text-xs text-gray-500">Government capped rates for marginal farmers with no personal tractors or vehicles</p>
          </div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Govt Subsidized Rate Cap
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {availableTransporters.map(t => (
            <div 
              key={t.id} 
              className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                bookedTruckId === t.id
                  ? 'border-emerald-600 bg-emerald-50/70 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-gray-900 text-xs">{t.transporterName}</h4>
                  <span className="px-1.5 py-0.5 bg-amber-100 text-amber-900 rounded text-[10px] font-bold">
                    ★ {t.rating}
                  </span>
                </div>

                <p className="text-[11px] text-gray-600 font-medium">{t.vehicleType}</p>
                
                <div className="mt-3 text-xs space-y-1.5 text-gray-500 border-t pt-2">
                  <div className="flex justify-between">
                    <span>Govt Approved Rate:</span>
                    <span className="font-bold text-gray-900">{t.ratePerKm}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Location / ETA:</span>
                    <span className="font-semibold text-emerald-800">{t.eta}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Driver Contact:</span>
                    <span className="font-mono text-gray-700">{t.phone}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setBookedTruckId(t.id)}
                className={`w-full mt-4 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  bookedTruckId === t.id
                    ? 'bg-emerald-700 text-white shadow'
                    : 'bg-[#0F623D] hover:bg-[#0A4A2D] text-white'
                }`}
              >
                {bookedTruckId === t.id ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5" /> Vehicle Dispatched!
                  </>
                ) : (
                  <>
                    <Phone className="w-3.5 h-3.5" /> Book Vehicle Haulage
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
