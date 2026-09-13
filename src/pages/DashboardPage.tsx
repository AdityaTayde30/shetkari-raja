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
  Activity
} from 'lucide-react';
import { useProcurement } from '../context/ProcurementContext';
import { MandiPriceTicker } from '../components/common/MandiPriceTicker';
import { fetchAgrometData, AgrometData } from '../lib/agrometApi';

export const DashboardPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { tokens, dispatches, activeMandi, activeState } = useProcurement();
  const [startDate, setStartDate] = useState('03-10-2025');
  const [endDate, setEndDate] = useState('02-11-2025');
  const [agromet, setAgromet] = useState<AgrometData | null>(null);

  useEffect(() => {
    fetchAgrometData('karnal').then(data => setAgromet(data));
  }, []);

  // Metrics from current state
  const totalTokens = tokens.length;
  const totalDispatches = dispatches.length;
  const totalProcuredQtls = tokens.reduce((acc, t) => acc + (t.weighment?.quantityQtls || 0), 0);

  return (
    <div className="space-y-6 pb-12">
      {/* Shetkari Raja Nature & Farmer Hero Banner */}
      <div 
        className="rounded-xl overflow-hidden shadow-sm text-white relative p-6 sm:p-8 flex flex-col justify-end min-h-[160px] bg-cover bg-center border border-emerald-900/40"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(8, 48, 29, 0.92) 0%, rgba(15, 98, 61, 0.78) 55%, rgba(0, 0, 0, 0.35) 100%), url('/images/farmer_nature_bg.jpg')`
        }}
      >
        <div className="max-w-2xl z-10">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-400 text-gray-950 uppercase tracking-wide mb-2 shadow-sm">
            🌾 अन्नदाता सुखी भव • शेतकरी राजा
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            शेतकरी राजा – समृद्ध शेती, सुरक्षित भारत
          </h2>
          <p className="text-xs text-emerald-100/90 mt-1 max-w-xl leading-relaxed">
            Transparent Mandi procurement, direct CCEA Minimum Support Price (MSP) grain intake, electronic weighbridge verification, and instant DBT settlements.
          </p>
        </div>
      </div>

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
                Mandi Solar Irradiance & Soil Moisture Radar
              </span>
            </div>
            <p className="text-[11px] text-gray-600 mt-0.5">
              Station: <strong className="text-gray-900">{agromet?.mandi.name || 'Karnal APMC'}</strong> • Solar Irradiance: <strong className="text-amber-800">{agromet ? Math.round(agromet.current.shortwave_radiation) : '--'} W/m²</strong> • Topsoil Moisture: <strong className="text-blue-800">{agromet ? (agromet.current.soil_moisture_0_to_1cm * 100).toFixed(1) : '--'}% ({agromet?.current.soil_moisture_0_to_1cm} m³/m³)</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 text-xs">
            <span className="text-gray-500 text-[11px]">Grain Sun-Drying:</span>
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
            <span>Agromet Radar</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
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
                अखिल भारतीय शेतकरी खरेदी मंच (All-India Procurement Network)
              </span>
              <span className="bg-amber-400 text-gray-950 font-extrabold text-[10px] px-2 py-0.5 rounded">
                15 STATES • 16 MSP CROPS
              </span>
            </div>
            <p className="text-xs text-emerald-100 mt-0.5">
              Current Station: <strong>{activeMandi.name}</strong> ({activeMandi.district}, {activeState.name}) • Assigned Depot: <strong>{activeMandi.fciDepot}</strong>
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('/allIndiaProcurement')}
          className="px-3.5 py-1.5 bg-white hover:bg-emerald-50 text-[#0F623D] rounded-md text-xs font-bold transition-all shadow-sm flex items-center gap-1.5"
        >
          <span>Open National Hub</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Top Filter Bar (matching frame_030s.jpg) */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">Executive Procurement & Depot Dashboard</h1>
          <p className="text-xs text-gray-500">Real-time surveillance of Mandi inwards, storage utilization & quality analysis</p>
        </div>

        <div className="flex items-center gap-3 bg-gray-50 px-4 py-2 rounded-md border border-gray-200 text-xs font-semibold text-gray-700">
          <Calendar className="w-4 h-4 text-[#0F623D]" />
          <div className="flex items-center gap-2">
            <span>Start Date: <strong className="text-gray-900">{startDate}</strong></span>
            <span className="text-gray-400">|</span>
            <span>End Date: <strong className="text-gray-900">{endDate}</strong></span>
          </div>
          <button 
            className="p-1 hover:bg-gray-200 rounded text-gray-600 transition-colors"
            title="Filter Date Range"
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
            Active Mandi Procurement & Depot Dispatch Workflow Pipeline
          </h2>
          <span className="text-[11px] text-emerald-800 font-medium">Click any step to launch screen</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          <button
            onClick={() => onNavigate('/mandiProcurement/tokenBooking')}
            className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
          >
            <div className="text-[10px] text-gray-400 font-mono">STEP 1</div>
            <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
              Token Booking
              <Bookmark className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-[10px] text-emerald-700 mt-1 font-semibold">{totalTokens} Booked</div>
          </button>

          <button
            onClick={() => onNavigate('/mandiProcurement/qualityCheck')}
            className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
          >
            <div className="text-[10px] text-gray-400 font-mono">STEP 2</div>
            <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
              Quality Check
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-[10px] text-gray-500 mt-1">FAQ Analysis</div>
          </button>

          <button
            onClick={() => onNavigate('/mandiProcurement/updateWeighment')}
            className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
          >
            <div className="text-[10px] text-gray-400 font-mono">STEP 3</div>
            <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
              Weighment
              <Package className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-[10px] text-emerald-700 mt-1 font-semibold">{totalProcuredQtls} Qtls</div>
          </button>

          <button
            onClick={() => onNavigate('/mandiProcurement/paymentDetails')}
            className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
          >
            <div className="text-[10px] text-gray-400 font-mono">STEP 4</div>
            <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
              Farmer Pay & Slip
              <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-[10px] text-gray-500 mt-1">DBT / MSP</div>
          </button>

          <button
            onClick={() => onNavigate('/mandiProcurement/viewMandiBalance')}
            className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
          >
            <div className="text-[10px] text-gray-400 font-mono">STEP 5</div>
            <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
              Mandi Stock
              <Building2 className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-[10px] text-emerald-700 mt-1 font-semibold">10 Bags (5 Qtl)</div>
          </button>

          <button
            onClick={() => onNavigate('/mandiProcurement/dispatchToDepot')}
            className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
          >
            <div className="text-[10px] text-gray-400 font-mono">STEP 6</div>
            <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
              Truck Chit
              <Truck className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-[10px] text-emerald-700 mt-1 font-semibold">{totalDispatches} Dispatched</div>
          </button>

          <button
            onClick={() => onNavigate('/mandiProcurement/inWeight')}
            className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
          >
            <div className="text-[10px] text-gray-400 font-mono">STEP 7</div>
            <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
              Depot In-Weight
              <Package className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-[10px] text-gray-500 mt-1">1000 Qtls Gross</div>
          </button>

          <button
            onClick={() => onNavigate('/reports/depotDSRReport')}
            className="bg-white hover:bg-emerald-50 p-2.5 rounded border border-gray-200 text-left transition-all hover:border-[#0F623D] group shadow-sm"
          >
            <div className="text-[10px] text-gray-400 font-mono">STEP 8</div>
            <div className="text-xs font-bold text-gray-800 group-hover:text-[#0F623D] flex items-center justify-between">
              DSR Report
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            </div>
            <div className="text-[10px] text-emerald-700 mt-1 font-semibold">Shed 3 Stacks</div>
          </button>
        </div>
      </div>
    </div>
  );
};
