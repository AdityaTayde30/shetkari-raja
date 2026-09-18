import React from 'react';
import { 
  Tractor, 
  Building2, 
  Globe, 
  Bell, 
  Volume2, 
  VolumeX, 
  User, 
  LogOut, 
  Radio 
} from 'lucide-react';
import { translations } from '../translations';

export default function Navbar({
  portal,
  setPortal,
  lang,
  setLang,
  user,
  onLogout,
  onOpenLogin,
  smsLogs,
  unreadCount,
  onOpenNotifications,
  audioEnabled,
  setAudioEnabled,
  wsConnected
}) {
  const t = translations[lang] || translations.en;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setPortal('farmer')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-farmer-700 via-farmer-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-farmer-700/20">
              <span className="text-xl">🌾</span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-xl tracking-tight text-slate-900 font-['Mukta']">
                  {lang === 'mr' ? 'शेतकरी राजा' : lang === 'hi' ? 'शेतकरी राजा' : 'Shetkari Raja'}
                </span>
                <span className="hidden sm:inline-block text-xs font-semibold px-2 py-0.5 rounded-full bg-farmer-100 text-farmer-800 border border-farmer-200">
                  APMC Mandi
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden md:block">
                {t.appSubtitle}
              </p>
            </div>
          </div>

          {/* Center: Portal Switcher Pill */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80">
            <button
              onClick={() => setPortal('farmer')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                portal === 'farmer'
                  ? 'bg-white text-farmer-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Tractor className="w-4 h-4" />
              <span>{t.farmerPortal}</span>
            </button>
            <button
              onClick={() => setPortal('officer')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                portal === 'officer'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>{t.officerPortal}</span>
            </button>
          </div>

          {/* Right: Controls (Language, Audio, SMS Bell, Auth) */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Live Sync Status */}
            <div 
              className="hidden lg:flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-50 border border-slate-200"
              title={wsConnected ? 'Connected to live queue feed' : 'Connecting to live feed...'}
            >
              <span className={`w-2 h-2 rounded-full ${wsConnected ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`} />
              <span className="text-slate-600 text-[11px]">{t.liveConnected}</span>
            </div>

            {/* Audio Speech Toggle */}
            <button
              onClick={() => setAudioEnabled(!audioEnabled)}
              title={audioEnabled ? "Voice announcements ON" : "Voice announcements OFF"}
              className={`p-2 rounded-lg border transition-colors ${
                audioEnabled 
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700' 
                  : 'bg-slate-50 border-slate-200 text-slate-400'
              }`}
            >
              {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Language Selector */}
            <div className="relative flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200">
              <button
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-xs font-semibold rounded ${lang === 'en' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang('mr')}
                className={`px-2 py-1 text-xs font-semibold rounded font-['Mukta'] ${lang === 'mr' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
              >
                मराठी
              </button>
              <button
                onClick={() => setLang('hi')}
                className={`px-2 py-1 text-xs font-semibold rounded font-['Mukta'] ${lang === 'hi' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'}`}
              >
                हिंदी
              </button>
            </div>

            {/* SMS Notifications Bell */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors"
              title="SMS Alerts & Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white shadow">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* User Login/Profile */}
            {user ? (
              <div className="flex items-center space-x-2 pl-1">
                <div className="hidden sm:block text-right">
                  <p className="text-xs font-bold text-slate-900 truncate max-w-[120px]">{user.name}</p>
                  <p className="text-[10px] text-slate-500 font-mono">{user.phone || user.username}</p>
                </div>
                <button
                  onClick={onLogout}
                  className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors"
                  title={t.logout}
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-farmer-600 hover:bg-farmer-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
              >
                <User className="w-4 h-4" />
                <span>{t.login}</span>
              </button>
            )}

          </div>

        </div>
      </div>
    </header>
  );
}
