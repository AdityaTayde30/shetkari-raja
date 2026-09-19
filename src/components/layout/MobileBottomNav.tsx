import React from 'react';
import { 
  Home, 
  Globe, 
  Scale, 
  Truck, 
  Warehouse, 
  Menu,
  Sparkles,
  Bot
} from 'lucide-react';
import { useProcurement } from '../../context/ProcurementContext';
import { useLanguage } from '../../context/LanguageContext';

interface MobileBottomNavProps {
  currentRoute: string;
  onNavigate: (route: string) => void;
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentRoute,
  onNavigate,
  onToggleSidebar,
  isSidebarOpen
}) => {
  const { t } = useLanguage();
  const { currentUser } = useProcurement();
  const isMerchant = currentUser?.role === 'merchant' || currentUser?.role === 'depot_manager';

  const isActive = (route: string) => currentRoute === route;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0A4A2D]/95 backdrop-blur-lg border-t border-emerald-500/40 shadow-2xl px-2 py-1.5 flex items-center justify-around select-none">
      {/* 1. Home */}
      <button
        onClick={() => onNavigate('/home')}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
          isActive('/home')
            ? 'text-amber-300 font-extrabold scale-105'
            : 'text-emerald-200 hover:text-white opacity-85'
        }`}
      >
        <Home className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] leading-none">{t('home', 'Home')}</span>
      </button>

      {/* 2. All-India Hub */}
      <button
        onClick={() => onNavigate('/allIndiaProcurement')}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
          isActive('/allIndiaProcurement')
            ? 'text-amber-300 font-extrabold scale-105'
            : 'text-emerald-200 hover:text-white opacity-85'
        }`}
      >
        <Globe className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] leading-none">{t('allIndiaHub', 'All India')}</span>
      </button>

      {/* 3. Spot Rates (Farmer) or Sheds & Stacks (Merchant) */}
      {isMerchant ? (
        <button
          onClick={() => onNavigate('/mandiProcurement/stacking')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            isActive('/mandiProcurement/stacking')
              ? 'text-amber-300 font-extrabold scale-105'
              : 'text-emerald-200 hover:text-white opacity-85'
          }`}
        >
          <Warehouse className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-none">{t('shedsAndStacks', 'Sheds')}</span>
        </button>
      ) : (
        <button
          onClick={() => onNavigate('/liveMandiPrices')}
          className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
            isActive('/liveMandiPrices')
              ? 'text-amber-300 font-extrabold scale-105'
              : 'text-emerald-200 hover:text-white opacity-85'
          }`}
        >
          <Scale className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-none">{t('spotPrices', 'APMC भाव')}</span>
        </button>
      )}

      {/* 4. Transport & Logistics */}
      <button
        onClick={() => onNavigate('/transport')}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all ${
          isActive('/transport')
            ? 'text-amber-300 font-extrabold scale-105'
            : 'text-emerald-200 hover:text-white opacity-85'
        }`}
      >
        <Truck className="w-5 h-5 mb-0.5" />
        <span className="text-[10px] leading-none">{t('transportLogistics', 'वाहतूक')}</span>
      </button>

      {/* 5. Complete Side Dashboard Launcher */}
      <button
        onClick={onToggleSidebar}
        className={`flex flex-col items-center justify-center flex-1 py-1 transition-all relative ${
          isSidebarOpen
            ? 'text-amber-400 font-black scale-105'
            : 'text-white hover:text-amber-200'
        }`}
        title="संपूर्ण साइड डॅशबोर्ड मेनू उघडा"
      >
        <div className="relative">
          <Menu className="w-5 h-5 mb-0.5 text-amber-300" />
          <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
        </div>
        <span className="text-[10px] font-black text-amber-300 leading-none">
          {isSidebarOpen ? 'बंद करा' : 'डॅशबोर्ड'}
        </span>
      </button>
    </nav>
  );
};
