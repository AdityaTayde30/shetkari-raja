import React, { useEffect, useState } from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, Radio } from 'lucide-react';
import { fetchLiveMandiPrices, MandiPriceRecord } from '../../lib/mandiPriceApi';
import { useLanguage } from '../../context/LanguageContext';

interface MandiPriceTickerProps {
  onNavigate?: (route: string) => void;
}

export const MandiPriceTicker: React.FC<MandiPriceTickerProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [tickerItems, setTickerItems] = useState<MandiPriceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadTicker() {
      try {
        // Fetch from Maharashtra and Punjab for good variety
        const mh = await fetchLiveMandiPrices({ state: 'Maharashtra' });
        if (isMounted && mh && mh.length > 0) {
          // Select 10 distinct commodities with valid modal prices
          const seen = new Set<string>();
          const filtered = mh.filter(r => {
            if (r.modal_price > 0 && !seen.has(r.commodity)) {
              seen.add(r.commodity);
              return true;
            }
            return false;
          }).slice(0, 10);

          setTickerItems(filtered);
        }
      } catch (e) {
        console.warn('Ticker load fallback:', e);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadTicker();
    return () => { isMounted = false; };
  }, []);

  if (loading && tickerItems.length === 0) {
    return null;
  }

  if (tickerItems.length === 0) {
    return null;
  }

  return (
    <div className="bg-white/90 backdrop-blur-sm border border-emerald-800/30 rounded-lg p-2 shadow-xs flex items-center overflow-hidden text-xs">
      {/* Live Badge */}
      <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-100 text-emerald-900 rounded font-bold text-[10px] tracking-wider uppercase flex-shrink-0 mr-3 border border-emerald-300">
        <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
        <Radio className="w-3 h-3 text-emerald-700" />
        <span>{t('liveMandiSpot', 'Live Mandi Spot')}</span>
      </div>

      {/* Scrolling Ticker Line */}
      <div 
        className="flex-1 flex items-center gap-6 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap py-0.5 cursor-pointer"
        onClick={() => onNavigate && onNavigate('/liveMandiPrices')}
        title="Click to view full Live Mandi Prices & Forecast Portal"
      >
        {tickerItems.map((item, idx) => {
          const isHigher = item.modal_price > item.min_price;
          return (
            <div key={item.id || idx} className="inline-flex items-center gap-1.5 text-gray-800 hover:text-emerald-700 transition-colors">
              <span className="font-bold text-gray-900">{t(item.commodity, item.commodity)}</span>
              <span className="text-[10px] text-gray-500 font-medium">({item.market.trim()})</span>
              <span className="font-mono font-bold text-emerald-900 bg-emerald-50 px-1.5 py-0.5 rounded text-[11px]">
                ₹{item.modal_price.toLocaleString('en-IN')}/{t('perQuintal', 'Qtl')}
              </span>
              {isHigher ? (
                <ArrowUpRight className="w-3 h-3 text-emerald-600" />
              ) : (
                <ArrowDownRight className="w-3 h-3 text-amber-600" />
              )}
              {idx < tickerItems.length - 1 && (
                <span className="text-gray-300 ml-3">•</span>
              )}
            </div>
          );
        })}
      </div>

      {/* Quick Link Button */}
      <button
        onClick={() => onNavigate && onNavigate('/liveMandiPrices')}
        className="ml-3 px-2 py-1 bg-[#0F623D] hover:bg-[#0A4A2D] text-white text-[10px] font-bold rounded flex items-center gap-1 flex-shrink-0 transition-colors shadow-xs"
      >
        <span>{t('fullMarket', 'Full Market')}</span>
        <ArrowUpRight className="w-3 h-3" />
      </button>
    </div>
  );
};
