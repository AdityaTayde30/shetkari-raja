import React, { useState } from 'react';
import { 
  Menu, 
  Search, 
  QrCode, 
  Bell, 
  User as UserIcon, 
  Accessibility, 
  Languages, 
  Building2, 
  Users, 
  CreditCard,
  LogOut,
  RefreshCw,
  MapPin,
  Globe,
  ChevronDown,
  Check, 
  Sparkles, 
  Bot,
  Volume2,
  VolumeX,
  SlidersHorizontal
} from 'lucide-react';
import { FciLogo } from '../common/FciLogo';
import { NotificationsDropdown } from './NotificationsDropdown';
import { AdvancedLanguageModal } from '../common/AdvancedLanguageModal';
import { useProcurement } from '../../context/ProcurementContext';
import { useLanguage } from '../../context/LanguageContext';
import { SupportedLanguage } from '../../i18n/translations';

interface NavbarProps {
  onToggleSidebar: () => void;
  onNavigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar, onNavigate }) => {
  const { currentUser, logout, switchRole, resetDemoData, activeMandi } = useProcurement();
  const { 
    currentLanguage, 
    setLanguage, 
    t, 
    supportedLanguages, 
    currentLanguageMeta,
    isSpeaking,
    readCurrentScreen,
    setIsAdvancedModalOpen
  } = useLanguage();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState(47);

  return (
    <header className="bg-[#0F623D] text-white h-14 fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 shadow-md select-none">
      {/* Left section: Hamburger + Logo + Brand */}
      <div className="flex items-center gap-3">
        <button 
          onClick={onToggleSidebar}
          className="p-1.5 hover:bg-white/10 rounded-md transition-all active:scale-95 text-white"
          title="Toggle Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div 
          onClick={() => onNavigate('/home')}
          className="flex items-center gap-2.5 cursor-pointer hover:opacity-95 transition-opacity"
        >
          <FciLogo size="sm" variant="white" />
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-base tracking-wide text-white">
              {t('appName', 'शेतकरी राजा')}
            </span>
            <span className="text-[9px] text-emerald-200 tracking-wider font-semibold uppercase">
              {t('appSubtitle', 'Shetkari Raja Portal')}
            </span>
          </div>
        </div>
      </div>

      {/* Center section: Global Search */}
      <div className="hidden md:flex items-center flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder={t('searchMandiFarmer', 'Search tokens, mandi, trucks, reports...')}
            className="w-full pl-9 pr-4 py-1.5 bg-white text-gray-800 placeholder-gray-400 text-xs rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-400 shadow-inner"
          />
        </div>
      </div>

      {/* Right section: System Badges, Quick Portals & Profile */}
      <div className="flex items-center gap-2 sm:gap-3 text-white">
        {/* Quick App Icons (as shown in Anna Darpan UI) */}
        <div className="hidden lg:flex items-center gap-2 mr-2 text-[10px] font-medium">
          <button 
            onClick={() => onNavigate('/mandiProcurement/dispatchToDepot')}
            className="flex flex-col items-center hover:bg-white/10 px-1.5 py-1 rounded transition-colors" 
            title="Vehicle Location Tracking System"
          >
            <Building2 className="w-3.5 h-3.5 mb-0.5 opacity-90" />
            <span>VLTS</span>
          </button>
          
          <button 
            onClick={() => onNavigate('/mandiProcurement/taToMandiMapping')}
            className="flex flex-col items-center hover:bg-white/10 px-1.5 py-1 rounded transition-colors" 
            title="Human Resource Management"
          >
            <Users className="w-3.5 h-3.5 mb-0.5 opacity-90" />
            <span>HRMS</span>
          </button>

          <button 
            onClick={() => onNavigate('/mandiProcurement/paymentDetails')}
            className="flex flex-col items-center hover:bg-white/10 px-1.5 py-1 rounded transition-colors" 
            title="Financial Accounting Package"
          >
            <CreditCard className="w-3.5 h-3.5 mb-0.5 opacity-90" />
            <span>FAP</span>
          </button>
        </div>

        {/* All-India Active Mandi Hub Badge */}
        <button
          onClick={() => onNavigate('/allIndiaProcurement')}
          className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-md border border-white/20 text-xs font-semibold text-emerald-100 transition-colors shadow-inner"
          title="All-India Procurement: Switch Mandi / State"
        >
          <MapPin className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" />
          <span className="truncate max-w-[130px]">{activeMandi.district}</span>
          <span className="text-[10px] bg-emerald-800 text-white px-1.5 py-0.2 rounded font-mono font-bold">
            {activeMandi.stateCode}
          </span>
        </button>

        {/* AI Chatbot Pop Launcher Button */}
        <button
          onClick={() => window.dispatchEvent(new CustomEvent('open-ai-chat'))}
          className="flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-gray-900 rounded-md text-xs font-extrabold transition-all shadow-sm active:scale-95 border border-amber-300 ring-2 ring-amber-400/30"
          title="शेतकरी राजा AI सहाय्यक उघडा (AI Chatbot)"
        >
          <Bot className="w-3.5 h-3.5 text-emerald-950" />
          <span className="hidden sm:inline">AI सहाय्यक</span>
          <span className="sm:hidden">AI</span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-900 animate-pulse"></span>
        </button>

        {/* Audio Screen Speaker (वाचन सहाय्यक / Listen to Screen) */}
        <button
          onClick={readCurrentScreen}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold transition-all shadow-sm border ${
            isSpeaking
              ? 'bg-red-500 hover:bg-red-600 text-white border-red-400 animate-pulse'
              : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
          }`}
          title={isSpeaking ? 'वाचन थांबवा (Stop Speech)' : 'सध्याची स्क्रीन ऐका (Listen to Screen)'}
        >
          {isSpeaking ? (
            <>
              <VolumeX className="w-3.5 h-3.5 text-white" />
              <span className="hidden sm:inline text-[11px]">थांबवा</span>
            </>
          ) : (
            <>
              <Volume2 className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden sm:inline text-[11px]">ऐका</span>
            </>
          )}
        </button>

        {/* Quick Language Switcher Pills (1-Click Instant Switching) */}
        <div className="hidden xl:flex items-center gap-1 bg-black/20 p-0.5 rounded-lg border border-white/10">
          {[
            { code: 'mr', label: 'मराठी', flag: '🚩' },
            { code: 'hi', label: 'हिंदी', flag: '🇮🇳' },
            { code: 'pa', label: 'ਪੰਜਾਬੀ', flag: '🌾' },
            { code: 'gu', label: 'ગુજરાતી', flag: '🦁' },
            { code: 'en', label: 'EN', flag: '🌐' }
          ].map(quick => {
            const isCur = currentLanguage === quick.code;
            return (
              <button
                key={quick.code}
                onClick={() => setLanguage(quick.code as SupportedLanguage)}
                className={`px-2 py-0.5 rounded text-[11px] font-bold transition-all flex items-center gap-1 ${
                  isCur
                    ? 'bg-amber-400 text-gray-950 shadow-sm font-extrabold ring-1 ring-amber-300'
                    : 'text-emerald-100 hover:text-white hover:bg-white/10'
                }`}
                title={`Switch to ${quick.label}`}
              >
                <span>{quick.flag}</span>
                <span>{quick.label}</span>
              </button>
            );
          })}
        </div>

        {/* Multi-Language Selector Dropdown + Advanced Hub Trigger */}
        <div className="relative">
          <button 
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-md text-xs font-bold flex items-center gap-1.5 transition-colors border border-white/15"
            title="Select Indian Language (१२ भारतीय भाषा)"
          >
            <Languages className="w-3.5 h-3.5 text-amber-300" />
            <span className="font-semibold text-white">{currentLanguageMeta.nativeName}</span>
            <ChevronDown className="w-3 h-3 text-emerald-200" />
          </button>

          {showLangMenu && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 text-gray-800 py-2 z-50 text-xs max-h-96 overflow-y-auto">
              <div className="px-3 py-1.5 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                <span className="font-bold text-gray-700 text-[11px] uppercase tracking-wider flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5 text-[#0F623D]" />
                  {t('selectLanguage', 'भारतीय भाषा निवडा (Languages)')}
                </span>
                <span className="text-[10px] text-gray-400 font-semibold">12 Languages</span>
              </div>

              {/* Button to open Full Advanced Multilingual Hub */}
              <div className="p-2 border-b border-gray-100 bg-emerald-50/50">
                <button
                  type="button"
                  onClick={() => {
                    setShowLangMenu(false);
                    setIsAdvancedModalOpen(true);
                  }}
                  className="w-full py-1.5 px-3 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-amber-300" />
                  <span>प्रगत भाषा व व्हॉइस नियंत्रण कक्ष उघडा</span>
                </button>
              </div>

              <div className="py-1">
                {supportedLanguages.map(lang => {
                  const isSelected = lang.code === currentLanguage;
                  return (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setShowLangMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-emerald-50 transition-colors ${
                        isSelected ? 'bg-emerald-50 font-bold text-emerald-900 border-l-4 border-[#0F623D]' : 'text-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base leading-none">{lang.flag}</span>
                        <div>
                          <p className="font-bold text-xs">{lang.nativeName}</p>
                          <p className="text-[10px] text-gray-400">{lang.name} • {lang.state}</p>
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-[#0F623D]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Accessibility / Advanced Settings */}
        <button 
          onClick={() => setIsAdvancedModalOpen(true)}
          className="p-1.5 hover:bg-white/10 rounded-md transition-colors"
          title="प्रगत भाषा व व्हॉइस सेटिंग्ज (Advanced Language Hub)"
        >
          <Accessibility className="w-4 h-4 text-amber-300" />
        </button>

        {/* Notifications with Live Badge */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-1.5 hover:bg-white/10 rounded-md transition-colors relative"
            title="Procurement Notifications (सूचना)"
          >
            <Bell className="w-4 h-4 opacity-90" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-bold px-1 rounded-full border-2 border-[#0F623D] animate-pulse">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          <NotificationsDropdown
            isOpen={showNotifications}
            onClose={() => setShowNotifications(false)}
            onNavigate={onNavigate}
            unreadCount={unreadNotificationsCount}
            setUnreadCount={setUnreadNotificationsCount}
          />
        </div>

        {/* Reset Demo State quick button */}
        <button
          onClick={() => {
            if (confirm('Reset all demo data back to initial tutorial state?')) {
              resetDemoData();
            }
          }}
          className="p-1.5 hover:bg-white/10 rounded-md transition-colors text-emerald-200"
          title="Reset Tutorial Demo Data"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        {/* User Profile Pill & Dropdown */}
        <div className="relative">
          <button 
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 pl-2 pr-2 py-1 hover:bg-white/10 rounded-md transition-all text-xs"
          >
            <div className="w-7 h-7 rounded-full bg-white text-[#0F623D] font-bold flex items-center justify-center text-xs shadow-sm">
              {currentUser?.initials || 'US'}
            </div>
            <span className="hidden sm:inline font-medium text-emerald-100 text-[11px]">
              {currentUser?.username || 'user'}
            </span>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 text-gray-800 text-xs py-2 z-50">
              <div className="px-4 py-2 border-b border-gray-100">
                <p className="font-bold text-gray-900">{currentUser?.name}</p>
                <p className="text-gray-500 font-mono text-[11px]">{currentUser?.username}</p>
                <span className="inline-block mt-1 px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded font-semibold text-[10px]">
                  {currentUser?.roleName}
                </span>
                <p className="text-[10px] text-gray-400 mt-1">Center: {currentUser?.location}</p>
              </div>

              {/* Role Quick Switch */}
              <div className="px-3 py-2 border-b border-gray-100 bg-gray-50">
                <p className="text-[10px] uppercase font-bold text-gray-500 mb-1.5">Switch Role</p>
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => { switchRole('farmer'); setShowUserMenu(false); }}
                    className={`text-left px-2 py-1 rounded text-xs transition-colors flex items-center justify-between ${
                      currentUser?.role === 'farmer' || currentUser?.role === 'mandi_ta' ? 'bg-emerald-100 font-bold text-emerald-900' : 'hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <span>{t('Farmer', 'Farmer (शेतकरी)')}</span>
                    {(currentUser?.role === 'farmer' || currentUser?.role === 'mandi_ta') && <span className="text-[10px] font-bold">Active</span>}
                  </button>
                  <button
                    onClick={() => { switchRole('merchant'); setShowUserMenu(false); }}
                    className={`text-left px-2 py-1 rounded text-xs transition-colors flex items-center justify-between ${
                      currentUser?.role === 'merchant' || currentUser?.role === 'depot_manager' ? 'bg-emerald-100 font-bold text-emerald-900' : 'hover:bg-gray-200 text-gray-700'
                    }`}
                  >
                    <span>{t('Merchant', 'Merchant (व्यापारी)')}</span>
                    {(currentUser?.role === 'merchant' || currentUser?.role === 'depot_manager') && <span className="text-[10px] font-bold">Active</span>}
                  </button>
                </div>
              </div>

              <div className="p-1">
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    logout();
                    onNavigate('/login');
                  }}
                  className="w-full text-left px-3 py-1.5 hover:bg-red-50 text-red-600 rounded flex items-center gap-2 font-medium"
                >
                  <LogOut className="w-3.5 h-3.5" /> {t('signOut', 'Sign Out')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Advanced Multilingual & Voice Control Center Modal */}
      <AdvancedLanguageModal />
    </header>
  );
};
