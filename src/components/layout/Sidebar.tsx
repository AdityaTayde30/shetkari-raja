import React, { useState } from 'react';
import { 
  Home, 
  Warehouse, 
  Clock, 
  ChevronDown, 
  ChevronRight, 
  Bookmark, 
  CheckCircle2, 
  Scale, 
  CreditCard, 
  Truck, 
  ListOrdered, 
  Building2, 
  PackageCheck, 
  Droplet, 
  Layers, 
  FileText, 
  LogOut,
  Users,
  Store,
  ShoppingCart,
  ArrowDownUp,
  TrainTrack,
  Globe,
  Sun,
  Sprout,
  Shield,
  Bot,
  Sparkles,
  X,
  ChevronsRight,
  Menu,
  Smartphone,
  Download,
  Radio
} from 'lucide-react';
import { DecorativeSwoosh } from '../common/FciLogo';
import { useLanguage } from '../../context/LanguageContext';
import { useProcurement } from '../../context/ProcurementContext';

interface SidebarProps {
  currentRoute: string;
  isOpen: boolean;
  onNavigate: (route: string) => void;
  onClose?: () => void;
  onToggle?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentRoute,
  isOpen,
  onNavigate,
  onClose,
  onToggle
}) => {
  const { t } = useLanguage();
  const { currentUser } = useProcurement();
  const isMerchant = currentUser?.role === 'merchant' || currentUser?.role === 'depot_manager';

  const [mandiProcOpen, setMandiProcOpen] = useState(true);
  const [depotReceiptOpen, setDepotReceiptOpen] = useState(true);
  const [reportsOpen, setReportsOpen] = useState(true);

  // Wrap navigation so mobile drawer auto-closes on selection
  const handleNav = (route: string) => {
    onNavigate(route);
    if (typeof window !== 'undefined' && window.innerWidth < 768 && onClose) {
      onClose();
    }
  };

  const isActive = (route: string) => currentRoute === route;

  const farmerRailItems = [
    { route: '/home', icon: <Home className="w-5 h-5" />, title: t('home', 'मुख्यपृष्ठ (Home)') },
    { route: '/mandiProcurement/liveQueue', icon: <Radio className="w-5 h-5 text-amber-300" />, title: 'थेट रांग स्थिती (Live Queue)' },
    { route: '/mandiProcurement/paymentStatus', icon: <CreditCard className="w-5 h-5 text-emerald-300" />, title: 'पेमेंट स्थिती व जमा रक्कम' },
    { route: '/allIndiaProcurement', icon: <Globe className="w-5 h-5" />, title: t('allIndiaHub', 'अखिल भारतीय खरेदी केंद्र') },
    { route: '/liveMandiPrices', icon: <Scale className="w-5 h-5" />, title: t('spotPrices', 'थेट बाजार भाव (APMC Spot Rates)') },
    { route: '/mandiProcurement/tokenBooking', icon: <Store className="w-5 h-5" />, title: t('mandiProcurement', 'मंडी खरेदी प्रक्रिया') },
    { route: '/innovation/qualityGrading', icon: <CheckCircle2 className="w-5 h-5" />, title: t('aiQualityGrader', 'AI गुणवत्ता तपासणी (FAQ)') },
    { route: '/mandiProcurement/createToken', icon: <PackageCheck className="w-5 h-5" />, title: t('depotReceipt', 'मंडी / एजन्सी पावती') },
    { route: '/innovation/agriAdvisor', icon: <Sprout className="w-5 h-5" />, title: t('aiKrishiAdvisor', 'AI कृषी सल्ला (Advisor)') },
    { route: '/transport', icon: <Truck className="w-5 h-5" />, title: t('transportLogistics', 'कृषी वाहतूक व लॉजिस्टिक्स') }
  ];

  const merchantRailItems = [
    { route: '/home', icon: <Home className="w-5 h-5" />, title: t('home', 'मुख्यपृष्ठ (Home)') },
    { route: '/allIndiaProcurement', icon: <Globe className="w-5 h-5" />, title: t('allIndiaHub', 'अखिल भारतीय खरेदी केंद्र') },
    { route: '/liveMandiPrices', icon: <Scale className="w-5 h-5" />, title: t('spotPrices', 'थेट बाजार भाव (APMC Spot Rates)') },
    { route: '/mandiProcurement/stacking', icon: <Warehouse className="w-5 h-5" />, title: t('shedsAndStacks', 'डेपो शेड्स व स्टॅक्स') },
    { route: '/mandiProcurement/tokenList', icon: <Clock className="w-5 h-5" />, title: t('pendingApprovalList', 'प्रलंबित मंजुरी यादी') },
    { route: '/reports/depotDSRReport', icon: <FileText className="w-5 h-5" />, title: t('dsrReport', 'दैनिक पावती अहवाल (DSR)') },
    { route: '/mandiProcurement/gatePassExit', icon: <LogOut className="w-5 h-5" />, title: t('exitGatepass', 'गेट पास व एक्झिट नोंद') },
    { route: '/transport', icon: <Truck className="w-5 h-5" />, title: t('merchantFreightHub', 'घाऊक मालवाहतूक व फ्लीट') }
  ];

  const railItems = isMerchant ? merchantRailItems : farmerRailItems;

  const itemClass = (route: string) => `
    flex items-center gap-3 px-4 py-2.5 text-xs font-medium transition-all duration-150 relative cursor-pointer select-none
    ${isActive(route) 
      ? 'bg-[#38A169] text-white rounded-r-full font-bold shadow-sm' 
      : 'text-emerald-100 hover:bg-white/10 hover:text-white'
    }
  `;

  return (
    <>
      {/* 1. PERSISTENT COMPACT SIDE DASHBOARD RAIL (Always visible on mobile, and visible on desktop when collapsed) */}
      <aside 
        className="w-14 md:w-16 bg-[#093D25] text-white fixed top-14 bottom-0 left-0 z-30 flex flex-col justify-between items-center py-2 select-none border-r border-[#072F1D] shadow-md transition-all duration-200"
      >
        <div className="flex flex-col items-center space-y-1.5 w-full">
          {/* Menu Expand Trigger */}
          <button
            onClick={onToggle}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 flex items-center justify-center transition-all shadow-sm active:scale-95 mb-0.5 group"
            title="विस्तृत साइड डॅशबोर्ड उघडा"
          >
            <Menu className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>

          {/* Quick Role Dot */}
          <div 
            className="w-7 h-1.5 rounded-full mb-1" 
            style={{ backgroundColor: isMerchant ? '#F59E0B' : '#10B981' }}
            title={isMerchant ? 'व्यापारी (Merchant)' : 'शेतकरी (Farmer)'}
          />

          {/* Icons List */}
          {railItems.map(item => {
            const active = isActive(item.route);
            return (
              <button
                key={item.route}
                onClick={() => onNavigate(item.route)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all relative group ${
                  active 
                    ? 'bg-amber-400 text-gray-950 font-extrabold shadow-md scale-105 ring-2 ring-amber-300/60' 
                    : 'text-emerald-100 hover:text-white hover:bg-white/10'
                }`}
                title={item.title}
              >
                {item.icon}
                {/* Active Indicator dot */}
                {active && (
                  <span className="absolute -right-0.5 top-1.5 w-1.5 h-1.5 rounded-full bg-emerald-950"></span>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom AI Bot Launcher & App Install & Expand Icon */}
        <div className="flex flex-col items-center space-y-2 w-full pt-2 border-t border-emerald-800/40">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('open-pwa-install'))}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 flex items-center justify-center transition-all shadow-sm active:scale-95 border border-white/10"
            title="मोबाईल अ‍ॅप इंस्टॉल करा (Install App)"
          >
            <Smartphone className="w-5 h-5 text-amber-300" />
          </button>

          <button
            onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-gray-950 flex items-center justify-center shadow-md active:scale-95 ring-2 ring-amber-400/40"
            title="शेतकरी राजा AI सहाय्यक"
          >
            <Bot className="w-5 h-5" />
          </button>

          <button
            onClick={onToggle}
            className="p-1 rounded text-emerald-300 hover:text-white transition-colors"
            title="विस्तृत डॅशबोर्ड उघडा"
          >
            <ChevronsRight className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* 2. FULL EXPANDED SIDEBAR / SLIDE-OUT DRAWER */}
      {/* Mobile Semi-transparent Backdrop Overlay when Full Drawer is Open */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-40 transition-opacity duration-200"
          title="डॅशबोर्ड बंद करा"
        />
      )}

      <aside 
        className={`
          w-64 max-w-[85vw] bg-[#0F623D] text-white fixed top-14 bottom-0 left-0 overflow-y-auto z-50 flex flex-col justify-between select-none border-r border-[#0A4A2D] shadow-2xl transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:hidden'}
        `}
      >
        <div className="py-2 z-10">
          {/* Mobile Header with Close Button */}
          <div className="md:hidden flex items-center justify-between px-3 py-2.5 mb-2 bg-black/35 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
              <span className="text-xs font-black text-amber-300">शेतकरी राजा साइड मेनू</span>
            </div>
            <button 
              onClick={onClose}
              className="p-1 px-2 rounded-md bg-white/15 hover:bg-white/25 text-white flex items-center gap-1 text-[11px] font-bold"
            >
              <X className="w-3.5 h-3.5" />
              <span>बंद करा</span>
            </button>
          </div>
        {/* Role Portal Indicator Badge */}
        <div className="mx-3 mb-2.5 px-3 py-2 bg-black/25 rounded-lg border border-white/15 flex items-center justify-between shadow-inner">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isMerchant ? 'bg-amber-400' : 'bg-emerald-400'} animate-pulse`}></span>
            <div className="flex flex-col leading-tight">
              <span className="text-[10px] uppercase tracking-wider text-emerald-200/80 font-bold">Portal Role</span>
              <span className="text-xs font-bold text-white">
                {isMerchant ? t('Merchant Portal', 'व्यापारी (Merchant)') : t('Farmer Portal', 'शेतकरी (Farmer)')}
              </span>
            </div>
          </div>
          <span className="text-[9px] font-mono bg-white/15 px-2 py-0.5 rounded text-emerald-100 font-semibold border border-white/10">
            {currentUser?.username || (isMerchant ? 'user37_Merchant' : 'user40_Farmer')}
          </span>
        </div>

        {/* 1. Home (Common to both) */}
        <div 
          onClick={() => handleNav('/home')}
          className={itemClass('/home')}
        >
          <Home className="w-4 h-4 text-white" />
          <span>{t('home', 'Home')}</span>
        </div>

        {/* 2. All-India Hub (Common to both) */}
        <div 
          onClick={() => handleNav('/allIndiaProcurement')}
          className={`flex items-center gap-2.5 px-4 py-2 text-xs font-bold transition-all duration-150 relative cursor-pointer select-none my-1 rounded-md mx-2 border ${
            isActive('/allIndiaProcurement')
              ? 'bg-amber-400 text-gray-900 border-amber-300 shadow-md font-extrabold'
              : 'bg-emerald-800/70 text-amber-300 hover:bg-emerald-800 hover:text-white border-emerald-600/40'
          }`}
        >
          <Globe className="w-4 h-4 text-amber-300 flex-shrink-0" />
          <div className="flex flex-col leading-tight">
            <span className="font-extrabold text-[12px]">{t('allIndiaHub', 'All-India Hub')}</span>
            <span className="text-[9px] opacity-80 font-normal">15 States • 50 Mandis</span>
          </div>
        </div>

        {/* 3. Live APMC Spot Rates (Common to both) */}
        <div 
          onClick={() => handleNav('/liveMandiPrices')}
          className={`flex items-center gap-2.5 px-4 py-2 text-xs font-bold transition-all duration-150 relative cursor-pointer select-none my-1 rounded-md mx-2 border ${
            isActive('/liveMandiPrices')
              ? 'bg-amber-400 text-emerald-950 border-amber-300 shadow-md font-extrabold'
              : 'bg-emerald-900/60 text-emerald-200 hover:bg-emerald-800 hover:text-white border-emerald-700/50'
          }`}
        >
          <Scale className="w-4 h-4 text-amber-300 flex-shrink-0" />
          <div className="flex flex-col leading-tight">
            <span className="font-extrabold text-[12px]">{t('spotPrices', 'Live APMC Spot Rates')}</span>
            <span className="text-[9px] opacity-80 font-normal">थेट बाजार भाव • Live Feed</span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* EXPERIENCE 2: MERCHANT LOGIN SPECIFIC (5 Items Total)    */}
        {/* 1. Home, 2. All-India Hub, 3. Live APMC Spot Rates       */}
        {/* 4. Sheds and Stacks, 5. Pending Approval List            */}
        {/* ========================================================= */}
        {isMerchant ? (
          <div className="mt-2 space-y-1">
            <div className="px-4 py-1.5 text-[10px] font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5 border-t border-emerald-700/40 pt-2.5">
              <Shield className="w-3 h-3 text-amber-300" />
              <span>Merchant Terminal Access</span>
            </div>

            {/* 4. Sheds and Stacks */}
            <div 
              onClick={() => handleNav('/mandiProcurement/stacking')}
              className={itemClass('/mandiProcurement/stacking')}
            >
              <Warehouse className="w-4 h-4 text-amber-300" />
              <span className="font-bold text-amber-100">{t('shedsAndStacks', 'Sheds and Stacks')}</span>
            </div>

            {/* 5. Pending Approval List */}
            <div 
              onClick={() => handleNav('/mandiProcurement/tokenList')}
              className={itemClass('/mandiProcurement/tokenList')}
            >
              <Clock className="w-4 h-4 text-amber-300" />
              <span className="font-bold text-amber-100">{t('pendingApprovalList', 'Pending Approval List')}</span>
            </div>

            {/* Depot Statement of Receipt Report */}
            <div 
              onClick={() => handleNav('/reports/depotDSRReport')}
              className={itemClass('/reports/depotDSRReport')}
            >
              <FileText className="w-4 h-4 text-emerald-200" />
              <span>{t('dsrReport', 'Daily Statement of Receipt (DSR)')}</span>
            </div>

            {/* Commercial Gate Pass Exit */}
            <div 
              onClick={() => handleNav('/mandiProcurement/gatePassExit')}
              className={itemClass('/mandiProcurement/gatePassExit')}
            >
              <LogOut className="w-4 h-4 text-emerald-200" />
              <span>{t('exitGatepass', 'Gate Pass & Exit Log')}</span>
            </div>

            {/* Freight & Fleet Hub (Transport for Merchant) */}
            <div 
              onClick={() => handleNav('/transport')}
              className={`flex items-center gap-2.5 px-4 py-2 text-xs font-bold transition-all duration-150 relative cursor-pointer select-none my-1 rounded-md mx-2 border ${
                isActive('/transport')
                  ? 'bg-amber-400 text-gray-950 border-amber-300 shadow-md font-extrabold'
                  : 'bg-emerald-800/80 text-amber-200 hover:bg-emerald-700 hover:text-white border-emerald-600/50'
              }`}
            >
              <Truck className="w-4 h-4 text-amber-300 flex-shrink-0" />
              <div className="flex flex-col leading-tight">
                <span className="font-extrabold text-[12px]">{t('merchantFreightHub', 'Freight & Fleet Logistics')}</span>
                <span className="text-[9px] opacity-80 font-normal">घाऊक मालवाहतूक • All-India Transport</span>
              </div>
            </div>
          </div>
        ) : (
          /* ========================================================= */
          /* EXPERIENCE 1: FARMER LOGIN SPECIFIC (7 Items Total)       */
          /* 1. Home, 2. All-India Hub, 3. Live APMC Spot Rates        */
          /* 4. Mandi Procurement, 5. AI Quality Grader                */
          /* 6. Mandi / Agency Receipt, 7. AI Krishi Advisory          */
          /* ========================================================= */
          <div className="mt-2 space-y-1">
            {/* 4. Mandi Procurement */}
            <div className="mt-1">
              <div 
                onClick={() => setMandiProcOpen(!mandiProcOpen)}
                className="flex items-center justify-between px-4 py-2 text-xs font-bold text-white uppercase tracking-wider hover:bg-white/5 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Store className="w-4 h-4 text-emerald-300" />
                  <span>{t('mandiProcurement', 'Mandi Procurement')}</span>
                </div>
                {mandiProcOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </div>

              {mandiProcOpen && (
                <div className="flex flex-col space-y-0.5">
                  {/* 1. Live Queue Tracker (Primary Farmer Feature) */}
                  <div 
                    onClick={() => handleNav('/mandiProcurement/liveQueue')}
                    className={`flex items-center justify-between px-4 py-2.5 text-xs font-bold transition-all duration-150 relative cursor-pointer select-none rounded-r-full my-0.5 ${
                      isActive('/mandiProcurement/liveQueue')
                        ? 'bg-amber-400 text-gray-950 font-black shadow-md'
                        : 'text-amber-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Radio className="w-4 h-4 text-red-400 animate-pulse" />
                      <span>थेट रांग स्थिती (Live Queue)</span>
                    </div>
                    <span className="text-[9px] bg-red-600 text-white px-1.5 py-0.2 rounded-full font-black">LIVE</span>
                  </div>

                  {/* 2. Payment Status & Received (DBT/PFMS) */}
                  <div 
                    onClick={() => handleNav('/mandiProcurement/paymentStatus')}
                    className={`flex items-center justify-between px-4 py-2.5 text-xs font-bold transition-all duration-150 relative cursor-pointer select-none rounded-r-full my-0.5 ${
                      isActive('/mandiProcurement/paymentStatus')
                        ? 'bg-amber-400 text-gray-950 font-black shadow-md'
                        : 'text-emerald-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <CreditCard className="w-4 h-4 text-emerald-300" />
                      <span>पेमेंट स्थिती व जमा रक्कम</span>
                    </div>
                    <span className="text-[9px] bg-emerald-700 text-amber-300 px-1.5 py-0.2 rounded-full font-black">DBT</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/tokenBooking')}
                    className={itemClass('/mandiProcurement/tokenBooking')}
                  >
                    <Bookmark className="w-4 h-4" />
                    <span>{t('tokenBooking', 'Token Booking')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/qualityCheck')}
                    className={itemClass('/mandiProcurement/qualityCheck')}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{t('qualityCheck', 'Quality Check')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/updateWeighment')}
                    className={itemClass('/mandiProcurement/updateWeighment')}
                  >
                    <Scale className="w-4 h-4" />
                    <span>{t('updateWeighment', 'Update Weighment')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/paymentDetails')}
                    className={itemClass('/mandiProcurement/paymentDetails')}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>{t('paymentDetails', 'Payment Details')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/dispatchToDepot')}
                    className={itemClass('/mandiProcurement/dispatchToDepot')}
                  >
                    <Truck className="w-4 h-4" />
                    <span>{t('dispatchChit', 'Generate Dispatch Truck Chit')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/tokenList')}
                    className={itemClass('/mandiProcurement/tokenList')}
                  >
                    <ListOrdered className="w-4 h-4" />
                    <span>{t('tokenList', 'Token List')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/viewMandiBalance')}
                    className={itemClass('/mandiProcurement/viewMandiBalance')}
                  >
                    <Building2 className="w-4 h-4" />
                    <span>{t('viewMandiBalance', 'View Mandi Balance')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/switchtomandiuser/284')}
                    className={itemClass('/mandiProcurement/switchtomandiuser/284')}
                  >
                    <Store className="w-4 h-4" />
                    <span>{t('mandiProfile', 'Mandi Profile Details')}</span>
                  </div>
                </div>
              )}
            </div>

            {/* 5. AI Quality Grader */}
            <div 
              onClick={() => handleNav('/innovation/qualityGrading')}
              className={itemClass('/innovation/qualityGrading')}
            >
              <CheckCircle2 className="w-4 h-4 text-amber-300" />
              <span>{t('aiQualityGrader', 'AI Quality Grader')}</span>
            </div>

            {/* 6. Mandi / Agency Receipt */}
            <div className="mt-1">
              <div 
                onClick={() => setDepotReceiptOpen(!depotReceiptOpen)}
                className="flex items-center justify-between px-4 py-2 text-xs font-bold text-white uppercase tracking-wider hover:bg-white/5 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <PackageCheck className="w-4 h-4 text-emerald-300" />
                  <span>{t('depotReceipt', 'Mandi / Agency Receipt')}</span>
                </div>
                {depotReceiptOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </div>

              {depotReceiptOpen && (
                <div className="flex flex-col space-y-0.5">
                  <div 
                    onClick={() => handleNav('/mandiProcurement/createToken')}
                    className={itemClass('/mandiProcurement/createToken')}
                  >
                    <Bookmark className="w-4 h-4" />
                    <span>{t('createToken', 'Create Token')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/inWeight')}
                    className={itemClass('/mandiProcurement/inWeight')}
                  >
                    <Scale className="w-4 h-4" />
                    <span>{t('inWeight', 'In Weight')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/recordQuality')}
                    className={itemClass('/mandiProcurement/recordQuality')}
                  >
                    <Droplet className="w-4 h-4" />
                    <span>{t('recordQuality', 'Record Quality')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/stacking')}
                    className={itemClass('/mandiProcurement/stacking')}
                  >
                    <Layers className="w-4 h-4" />
                    <span>{t('stacking', 'Stacking')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/outWeight')}
                    className={itemClass('/mandiProcurement/outWeight')}
                  >
                    <Scale className="w-4 h-4" />
                    <span>{t('outWeight', 'Out Weight')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/gatePassExit')}
                    className={itemClass('/mandiProcurement/gatePassExit')}
                  >
                    <LogOut className="w-4 h-4" />
                    <span>{t('exitGatepass', 'Exit Gatepass')}</span>
                  </div>

                  <div 
                    onClick={() => handleNav('/mandiProcurement/taToMandiMapping')}
                    className={itemClass('/mandiProcurement/taToMandiMapping')}
                  >
                    <Users className="w-4 h-4" />
                    <span>{t('taMandiMapping', 'TA - Mandi Association')}</span>
                  </div>
                </div>
              )}
            </div>

            {/* 7. AI Krishi Advisory */}
            <div 
              onClick={() => handleNav('/innovation/agriAdvisor')}
              className={itemClass('/innovation/agriAdvisor')}
            >
              <Sprout className="w-4 h-4 text-amber-300" />
              <span>{t('agriAdvisorMenu', 'AI Krishi Advisory (बियाणे व खते)')}</span>
            </div>

            {/* 8. Transport & Logistics (कृषी वाहतूक) */}
            <div 
              onClick={() => handleNav('/transport')}
              className={`flex items-center gap-2.5 px-4 py-2 text-xs font-bold transition-all duration-150 relative cursor-pointer select-none my-1 rounded-md mx-2 border ${
                isActive('/transport')
                  ? 'bg-amber-400 text-gray-950 border-amber-300 shadow-md font-extrabold'
                  : 'bg-emerald-800/80 text-amber-200 hover:bg-emerald-700 hover:text-white border-emerald-600/50'
              }`}
            >
              <Truck className="w-4 h-4 text-amber-300 flex-shrink-0" />
              <div className="flex flex-col leading-tight">
                <span className="font-extrabold text-[12px]">{t('transportLogistics', 'Transport & Logistics')}</span>
                <span className="text-[9px] opacity-80 font-normal">कृषी वाहतूक • ट्रॅक्टर/ट्रक बुकिंग</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* AI Chatbot Pop Card */}
      <div className="mx-3 mb-2 p-3 bg-gradient-to-br from-emerald-900/90 to-black/40 rounded-xl border border-emerald-500/40 shadow-lg">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-6 h-6 rounded-full bg-amber-400 text-gray-900 flex items-center justify-center font-bold text-xs shadow-sm">
            <Bot className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs font-bold text-white">शेतकरी राजा AI</span>
          <span className="text-[9px] bg-amber-400/20 border border-amber-300/40 text-amber-300 px-1.5 py-0.2 rounded font-bold ml-auto animate-pulse">
            POP AI
          </span>
        </div>
        <p className="text-[10px] text-emerald-200/90 leading-tight mb-2 font-medium">
          {isMerchant ? 'डेपो शेड, स्टॅक व मंजुरीबाबत AI प्रश्न विचारा' : 'हमीभाव (MSP), टोकन व कृषी सल्ला त्वरित विचारा'}
        </p>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))}
          className="w-full py-1.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-gray-950 font-extrabold text-[11px] rounded-lg shadow-sm transition-all flex items-center justify-center gap-1.5 active:scale-95"
        >
          <Sparkles className="w-3 h-3 text-emerald-950" />
          <span>AI चॅट सुरू करा (Ask AI)</span>
        </button>
      </div>

      {/* Mobile App Install Card in Drawer */}
      <div className="mx-3 mb-2 p-2.5 bg-gradient-to-r from-amber-500/20 to-emerald-800/40 rounded-xl border border-amber-400/40 shadow-sm flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-amber-400 text-gray-950 flex items-center justify-center font-bold flex-shrink-0 shadow-sm">
            <Smartphone className="w-4 h-4" />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="text-xs font-bold text-white truncate">मोबाईल अ‍ॅप स्थापित करा</p>
            <p className="text-[9px] text-amber-200 truncate">Android & iPhone PWA App</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent('open-pwa-install'))}
          className="px-2.5 py-1 bg-amber-400 hover:bg-amber-300 text-gray-950 font-black text-[10px] rounded-lg shadow-sm flex items-center gap-1 active:scale-95 flex-shrink-0"
        >
          <Download className="w-3 h-3" />
          <span>Install</span>
        </button>
      </div>

      {/* Decorative Bottom Left Leaf Element */}
      <div className="relative h-16 w-full">
        <DecorativeSwoosh position="bottom-left" />
      </div>
    </aside>
    </>
  );
};
