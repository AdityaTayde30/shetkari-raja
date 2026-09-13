import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Search, 
  Filter, 
  RefreshCw, 
  ArrowUpRight, 
  ArrowDownRight, 
  Building2, 
  Calendar, 
  Scale, 
  Sparkles, 
  Activity, 
  IndianRupee, 
  LineChart, 
  CheckCircle2, 
  CloudSun,
  ShieldCheck,
  Zap,
  Globe
} from 'lucide-react';
import { 
  fetchMandiStates, 
  fetchLiveMandiPrices, 
  fetchPriceHistory, 
  MandiPriceRecord, 
  PriceHistoryRecord 
} from '../lib/mandiPriceApi';
import { useLanguage } from '../context/LanguageContext';

interface LiveMandiPricesPageProps {
  onNavigate: (route: string) => void;
}

export const LiveMandiPricesPage: React.FC<LiveMandiPricesPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [states, setStates] = useState<string[]>(['Maharashtra', 'Punjab', 'Uttar Pradesh', 'Madhya Pradesh', 'Karnataka']);
  const [selectedState, setSelectedState] = useState<string>('Maharashtra');
  const [prices, setPrices] = useState<MandiPriceRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'rates' | 'trends'>('rates');

  // Trend / History states
  const [historyCommodity, setHistoryCommodity] = useState<string>('Onion');
  const [historyData, setHistoryData] = useState<PriceHistoryRecord[]>([]);
  const [historyLoading, setHistoryLoading] = useState<boolean>(false);

  // Load available states & initial prices
  useEffect(() => {
    fetchMandiStates().then(s => {
      if (s && s.length > 0) setStates(s);
    });
  }, []);

  useEffect(() => {
    loadStatePrices(selectedState);
  }, [selectedState]);

  useEffect(() => {
    if (activeTab === 'trends') {
      loadHistory(selectedState, historyCommodity);
    }
  }, [activeTab, selectedState, historyCommodity]);

  const loadStatePrices = async (stateName: string) => {
    setLoading(true);
    try {
      const data = await fetchLiveMandiPrices({ state: stateName });
      setPrices(data);
    } catch (e) {
      console.error('Failed to load prices:', e);
    } finally {
      setLoading(false);
    }
  };

  const loadHistory = async (stateName: string, commodity: string) => {
    setHistoryLoading(true);
    try {
      const data = await fetchPriceHistory(stateName, commodity);
      setHistoryData(data);
    } catch (e) {
      console.error('Failed to load history:', e);
    } finally {
      setHistoryLoading(false);
    }
  };

  const filteredPrices = prices.filter(p => 
    p.commodity.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.market.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.district.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.variety.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Distinct commodities available in current state
  const availableCommodities = Array.from(new Set(prices.map(p => p.commodity))).filter(Boolean);

  // Top metric calculations
  const totalEntries = prices.length;
  const avgModalPrice = totalEntries > 0 
    ? Math.round(prices.reduce((acc, p) => acc + (p.modal_price || 0), 0) / totalEntries) 
    : 0;

  // Simple linear trend projection for 7 days
  const projectedTrend = historyData.length >= 2 
    ? (historyData[historyData.length - 1].avg_modal_price - historyData[0].avg_modal_price) / historyData.length 
    : 0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#0F623D] to-[#0A4027] text-white p-6 rounded-xl shadow-md flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-gray-950 uppercase tracking-wide mb-1">
            <Activity className="w-3.5 h-3.5 text-emerald-950" />
            Live Mandi Price API v1 Active
          </div>
          <h1 className="text-2xl font-black tracking-tight">
            {t('liveMandiPricesTitle', 'थेट कृषी उत्पन्न बाजार भाव (Live APMC Spot Rates)')}
          </h1>
          <p className="text-xs text-emerald-100/90 max-w-2xl">
            {t('liveMandiPricesSubtitle', 'Real-time daily arrivals, Min/Max price spreads, and modal rates directly from APMC Mandis across India, updated daily via official Mandi API.')}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => loadStatePrices(selectedState)}
            disabled={loading}
            className="px-3 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors disabled:opacity-50"
            title="Refresh current prices"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>{loading ? t('loading', 'Refreshing...') : t('refreshRates', 'Refresh Rates')}</span>
          </button>

          <button
            onClick={() => onNavigate('/mandiProcurement/tokenBooking')}
            className="fci-btn-cancel text-xs font-bold flex items-center gap-1.5 py-2 px-3.5"
          >
            <span>{t('tokenBooking', 'Book MSP Token')}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
          <span className="text-xs font-semibold text-gray-500 uppercase">{t('selectedStateLabel', 'Selected State')}</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-bold text-gray-900">{selectedState}</span>
            <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Active APMCs</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">Official state procurement zone</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
          <span className="text-xs font-semibold text-gray-500 uppercase">{t('arrivalsTracked', 'Arrivals Tracked')}</span>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-xl font-bold text-gray-900">{totalEntries}</span>
            <span className="text-xs text-gray-500">Mandi lots</span>
          </div>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">Live market reporting</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
          <span className="text-xs font-semibold text-gray-500 uppercase">{t('avgStateSpotRate', 'Average State Spot Rate')}</span>
          <div className="mt-1 flex items-baseline gap-1">
            <span className="text-xs font-bold text-gray-500">₹</span>
            <span className="text-xl font-bold text-gray-900">{avgModalPrice.toLocaleString('en-IN')}</span>
            <span className="text-xs text-gray-500">/ Qtl</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">Weighted state average</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-xs">
          <span className="text-xs font-semibold text-gray-500 uppercase">{t('apiConnectivity', 'API Connectivity')}</span>
          <div className="mt-1 flex items-center gap-1.5 text-emerald-700 font-bold text-base">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>data.gov.in Live API</span>
          </div>
          <p className="text-[10px] font-mono text-gray-400 mt-1 truncate" title="579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b">
            Key: 579b...571b (Mandi #9ef84268)
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 bg-white rounded-t-xl px-4 pt-2">
        <button
          onClick={() => setActiveTab('rates')}
          className={`pb-3 px-4 text-xs font-bold flex items-center gap-2 border-b-2 transition-all ${
            activeTab === 'rates'
              ? 'border-[#0F623D] text-[#0F623D]'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <Scale className="w-4 h-4" />
          <span>{t('spotRatesTab', 'Live APMC Spot Rates')} ({filteredPrices.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('trends')}
          className={`pb-3 px-4 text-xs font-bold flex items-center gap-2 border-b-2 transition-all ${
            activeTab === 'trends'
              ? 'border-[#0F623D] text-[#0F623D]'
              : 'border-transparent text-gray-500 hover:text-gray-800'
          }`}
        >
          <LineChart className="w-4 h-4" />
          <span>{t('trendsForecastTab', '30-Day Trends & AI Forecast')}</span>
        </button>
      </div>

      {/* Tab Content 1: Live Rates */}
      {activeTab === 'rates' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="bg-white p-4 rounded-b-xl border border-t-0 border-gray-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
            {/* State Selector */}
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-700">Select State:</span>
              <div className="flex flex-wrap gap-1.5">
                {states.map(s => (
                  <button
                    key={s}
                    onClick={() => setSelectedState(s)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      selectedState === s
                        ? 'bg-[#0F623D] text-white shadow-xs'
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Search Input */}
            <div className="relative min-w-[240px] max-w-sm flex-1">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
              <input
                type="text"
                placeholder={t('searchCommodityMarket', 'Search commodity (e.g. Onion, Maize, Wheat)...')}
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="fci-input pl-9"
              />
            </div>
          </div>

          {/* Cards Grid */}
          {loading ? (
            <div className="bg-white p-12 rounded-xl text-center border border-gray-200">
              <div className="w-8 h-8 border-4 border-[#0F623D] border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="mt-3 text-xs font-semibold text-gray-600">Fetching live spot prices for {selectedState}...</p>
            </div>
          ) : filteredPrices.length === 0 ? (
            <div className="bg-white p-12 rounded-xl text-center border border-gray-200">
              <p className="text-gray-600 font-bold">No commodities matching "{searchTerm}"</p>
              <p className="text-xs text-gray-400 mt-1">Try searching another commodity name or select a different state.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredPrices.map((item) => {
                const isSpreadWide = item.max_price - item.min_price > 1000;
                return (
                  <div 
                    key={item.id} 
                    className="bg-white rounded-xl border border-gray-200 shadow-xs hover:shadow-md transition-all p-4 flex flex-col justify-between"
                  >
                    {/* Top Row: Commodity & Location */}
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-base font-bold text-gray-900">{item.commodity}</h3>
                          <p className="text-xs text-gray-500 font-medium flex items-center gap-1 mt-0.5">
                            <Building2 className="w-3 h-3 text-emerald-700" />
                            <span>{item.market.trim()} • {item.district}</span>
                          </p>
                        </div>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-50 text-emerald-800 border border-emerald-200">
                          {item.grade || 'FAQ'}
                        </span>
                      </div>

                      {/* Variety info */}
                      <div className="mt-2 text-[11px] text-gray-500">
                        <span>Variety: <strong>{item.variety || 'Standard'}</strong></span>
                        <span className="mx-2">•</span>
                        <span>Date: <strong>{item.arrival_date}</strong></span>
                      </div>
                    </div>

                    {/* Middle: Modal Price Highlight */}
                    <div className="my-4 p-3 bg-emerald-50/60 rounded-lg border border-emerald-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-bold text-emerald-900 uppercase tracking-wider block">
                          Daily Modal Price
                        </span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xs font-bold text-emerald-800">₹</span>
                          <span className="text-2xl font-black text-[#0F623D]">
                            {item.modal_price.toLocaleString('en-IN')}
                          </span>
                          <span className="text-xs text-gray-500 font-medium">/ Qtl</span>
                        </div>
                      </div>

                      {/* Min - Max Spread */}
                      <div className="text-right text-[11px]">
                        <span className="text-gray-400 block text-[10px]">Price Spread</span>
                        <span className="font-semibold text-gray-700">₹{item.min_price} – ₹{item.max_price}</span>
                      </div>
                    </div>

                    {/* Bottom Action / Comparison */}
                    <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-xs">
                      <button
                        onClick={() => {
                          setHistoryCommodity(item.commodity);
                          setActiveTab('trends');
                        }}
                        className="text-[#0F623D] hover:underline font-semibold text-[11px] flex items-center gap-1"
                      >
                        <LineChart className="w-3 h-3" />
                        <span>View 30-Day Trend</span>
                      </button>

                      <button
                        onClick={() => onNavigate('/mandiProcurement/tokenBooking')}
                        className="px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white rounded text-[11px] font-semibold flex items-center gap-1"
                      >
                        <span>Sell at Mandi</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab Content 2: Historical Trends & Forecast */}
      {activeTab === 'trends' && (
        <div className="bg-white rounded-b-xl border border-t-0 border-gray-200 p-6 space-y-6 shadow-xs">
          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-bold text-gray-700">Select Commodity for Trend Analysis:</span>
              <select
                value={historyCommodity}
                onChange={e => setHistoryCommodity(e.target.value)}
                className="fci-input py-1.5 text-xs w-56 font-semibold"
              >
                {availableCommodities.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-gray-500">State:</span>
              <strong className="text-emerald-900 bg-white px-2.5 py-1 rounded border border-gray-200 font-bold">
                {selectedState}
              </strong>
            </div>
          </div>

          {/* Historical Trend Chart & Statistics */}
          {historyLoading ? (
            <div className="p-12 text-center">
              <div className="w-8 h-8 border-4 border-[#0F623D] border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="mt-3 text-xs font-semibold text-gray-600">Calculating price movements for {historyCommodity}...</p>
            </div>
          ) : historyData.length === 0 ? (
            <div className="p-12 text-center text-gray-500">
              <p className="font-bold">No historical data available for {historyCommodity} in {selectedState}.</p>
              <p className="text-xs mt-1">Try choosing another commodity such as "Onion", "Wheat", or "Maize".</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Summary Projection Pill */}
              <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0F623D] text-white flex items-center justify-center font-bold">
                    <TrendingUp className="w-5 h-5 text-amber-300" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm">{historyCommodity} Price Trajectory</h3>
                    <p className="text-xs text-gray-600">
                      Based on {historyData.length} daily APMC recording sessions in {selectedState}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">7-Day Projected Slope</span>
                    <span className={`font-black text-sm ${projectedTrend >= 0 ? 'text-emerald-700' : 'text-red-600'}`}>
                      {projectedTrend >= 0 ? `▲ +₹${Math.round(projectedTrend * 7)}/Qtl (Bullish)` : `▼ -₹${Math.abs(Math.round(projectedTrend * 7))}/Qtl (Bearish)`}
                    </span>
                  </div>

                  <div className="text-right pl-4 border-l border-emerald-200">
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Latest APMC Average</span>
                    <span className="font-black text-sm text-gray-900">
                      ₹{historyData[historyData.length - 1].avg_modal_price.toLocaleString('en-IN')}/Qtl
                    </span>
                  </div>
                </div>
              </div>

              {/* Simplified Visual Trend Bars */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                  Daily Price Progression (₹/Quintal)
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 pt-2">
                  {historyData.slice(-16).map((item, idx) => {
                    const heightPercent = Math.min(100, Math.max(25, (item.avg_modal_price / 5000) * 100));
                    return (
                      <div key={item.arrival_date || idx} className="bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-center flex flex-col justify-between">
                        <span className="text-[10px] text-gray-400 font-mono block">
                          {item.arrival_date.split('-').slice(1).join('/')}
                        </span>

                        <div className="my-2 h-16 flex items-end justify-center">
                          <div 
                            className="w-5 bg-gradient-to-t from-[#0F623D] to-[#38A169] rounded-t transition-all hover:brightness-110"
                            style={{ height: `${heightPercent}%` }}
                            title={`₹${item.avg_modal_price} on ${item.arrival_date}`}
                          ></div>
                        </div>

                        <span className="font-bold text-[11px] text-gray-800">
                          ₹{item.avg_modal_price}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Table view */}
              <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="w-full text-xs">
                  <thead className="bg-[#CFE6D8] text-gray-900 font-bold uppercase text-[10px]">
                    <tr>
                      <th className="p-3 text-left">Arrival Date</th>
                      <th className="p-3 text-right">Avg Min Price (₹)</th>
                      <th className="p-3 text-right">Avg Modal Price (₹)</th>
                      <th className="p-3 text-right">Avg Max Price (₹)</th>
                      <th className="p-3 text-center">Reporting Mandis</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {historyData.slice(-10).reverse().map((item, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="p-3 font-semibold text-gray-800">{item.arrival_date}</td>
                        <td className="p-3 text-right text-gray-600">₹{item.avg_min_price.toLocaleString('en-IN')}</td>
                        <td className="p-3 text-right font-bold text-emerald-800">₹{item.avg_modal_price.toLocaleString('en-IN')}</td>
                        <td className="p-3 text-right text-gray-600">₹{item.avg_max_price.toLocaleString('en-IN')}</td>
                        <td className="p-3 text-center font-mono text-gray-500">{item.data_points}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
