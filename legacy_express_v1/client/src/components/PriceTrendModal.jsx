import React, { useState, useEffect } from 'react';
import { 
  X, 
  TrendingUp, 
  TrendingDown, 
  Sparkles, 
  Calendar, 
  ShieldCheck, 
  ArrowRight,
  Database
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ReferenceLine,
  Legend 
} from 'recharts';
import { translations } from '../translations';

export default function PriceTrendModal({ 
  isOpen, 
  onClose, 
  commodity, 
  mandi, 
  lang,
  onProceedToBook 
}) {
  const t = translations[lang] || translations.en;
  const [days, setDays] = useState(14);
  const [loading, setLoading] = useState(true);
  const [trendData, setTrendData] = useState(null);

  useEffect(() => {
    if (isOpen && commodity) {
      loadPriceTrend();
    }
  }, [isOpen, commodity, mandi, days]);

  const loadPriceTrend = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/prices/trend?commodity=${encodeURIComponent(commodity?.name || 'Soyabean')}&mandi=${encodeURIComponent(mandi?.name || 'Pune APMC')}&days=${days}`);
      const data = await res.json();
      if (data.success) {
        setTrendData(data);
      }
    } catch (err) {
      console.error('Failed to load price trend:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !commodity) return null;

  const rec = trendData?.recommendation;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-emerald-800 to-teal-800 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-2xl shadow-inner">
              {commodity.icon || '🌾'}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-xl font-bold font-['Mukta']">
                  {lang === 'mr' ? commodity.name_mr : commodity.name}
                </h3>
                <span className="text-xs bg-emerald-500/30 text-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-400/30 font-semibold">
                  {mandi?.name?.split('(')[0] || 'Pune APMC'}
                </span>
              </div>
              <p className="text-xs text-emerald-100 flex items-center space-x-1.5 mt-0.5">
                <Database className="w-3.5 h-3.5" />
                <span>Agmarknet & data.gov.in Live Price Intelligence</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Days Switcher & Price Highlights */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-2 border-b border-slate-100">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Duration:</span>
              <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
                <button
                  onClick={() => setDays(7)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                    days === 7 ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  7 Days
                </button>
                <button
                  onClick={() => setDays(14)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                    days === 14 ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  15 Days
                </button>
              </div>
            </div>

            {/* Quick Metrics */}
            {rec && (
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-[11px] text-slate-400 font-medium">Latest Modal Price</p>
                  <p className="text-lg font-extrabold text-slate-900">
                    ₹{rec.currentModal?.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-normal text-slate-500">/ Qtl</span>
                  </p>
                </div>
                <div className="text-right pl-3 border-l border-slate-200">
                  <p className="text-[11px] text-slate-400 font-medium">{t.mspBenchmark}</p>
                  <p className="text-lg font-bold text-emerald-700">
                    ₹{rec.msp?.toLocaleString('en-IN')}{' '}
                    <span className="text-xs font-normal text-slate-500">/ Qtl</span>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* AI Selling Recommendation Banner */}
          {rec && (
            <div className={`p-4 rounded-xl border transition-all ${
              rec.pctChange >= 0
                ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
                : 'bg-amber-50/80 border-amber-200 text-amber-900'
            }`}>
              <div className="flex items-start space-x-3">
                <div className={`p-2 rounded-lg ${rec.pctChange >= 0 ? 'bg-emerald-500 text-white' : 'bg-amber-500 text-white'}`}>
                  {rec.pctChange >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-sm">
                      {rec.pctChange >= 0 ? '🚀 High Selling Recommendation' : '⚖️ Market Stability Notice'}
                    </span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      rec.pctChange >= 0 ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900'
                    }`}>
                      {rec.pctChange >= 0 ? `+${rec.pctChange}% Rise` : `${rec.pctChange}%`}
                    </span>
                  </div>
                  <p className="text-xs mt-1 leading-relaxed font-['Mukta'] text-base">
                    {lang === 'mr' ? rec.text_mr : rec.text_en}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Chart Section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-bold uppercase tracking-wider">Agmarknet Price Trend (₹ / Quintal)</span>
              <span className="flex items-center space-x-2 text-[11px]">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 inline-block"></span> Modal Price
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block ml-2"></span> Govt MSP
              </span>
            </div>

            <div className="h-64 w-full bg-slate-50 p-2 rounded-xl border border-slate-200">
              {loading ? (
                <div className="h-full flex items-center justify-center text-slate-400 text-xs">
                  Loading Agmarknet price trends...
                </div>
              ) : trendData?.trend ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData.trend} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="displayDate" tick={{ fontSize: 11 }} stroke="#64748b" />
                    <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11 }} stroke="#64748b" />
                    <Tooltip 
                      formatter={(val) => [`₹${val}/Qtl`]}
                      labelFormatter={(label) => `Date: ${label}`}
                      contentStyle={{ borderRadius: '10px', fontSize: '12px', border: '1px solid #cbd5e1' }}
                    />
                    <ReferenceLine y={rec?.msp} stroke="#f59e0b" strokeDasharray="4 4" label={{ value: `MSP: ₹${rec?.msp}`, fill: '#b45309', fontSize: 10, position: 'top' }} />
                    <Line type="monotone" dataKey="max" stroke="#94a3b8" strokeWidth={1} dot={false} name="Max Price" />
                    <Line type="monotone" dataKey="modal" stroke="#059669" strokeWidth={3} dot={{ r: 4, fill: '#059669' }} activeDot={{ r: 6 }} name="Modal Price" />
                    <Line type="monotone" dataKey="min" stroke="#cbd5e1" strokeWidth={1} dot={false} name="Min Price" />
                  </LineChart>
                </ResponsiveContainer>
              ) : null}
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-200 text-xs font-semibold"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              if (onProceedToBook) onProceedToBook(commodity, mandi);
            }}
            className="px-5 py-2.5 rounded-xl bg-farmer-600 hover:bg-farmer-700 text-white text-xs sm:text-sm font-semibold shadow-md shadow-farmer-600/20 flex items-center space-x-2 transition-all"
          >
            <span>{lang === 'mr' ? 'हा दर लॉक करून स्लॉट बुक करा' : 'Lock Price & Book Slot'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}
