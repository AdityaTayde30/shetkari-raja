import React, { useState, useEffect } from 'react';
import { 
  Languages, 
  Accessibility, 
  Bell, 
  Eye, 
  EyeOff, 
  ArrowRight,
  ShieldCheck,
  Globe,
  Check,
  ChevronDown,
  Phone,
  Mail,
  Lock,
  UserPlus,
  KeyRound,
  X,
  Sparkles,
  CheckCircle2,
  Building2,
  Sprout,
  Smartphone,
  User as UserIcon,
  Volume2,
  VolumeX,
  SlidersHorizontal
} from 'lucide-react';
import { FciLogo, DecorativeSwoosh } from '../components/common/FciLogo';
import { useProcurement, USERS } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';
import { NotificationsDropdown } from '../components/layout/NotificationsDropdown';
import { AdvancedLanguageModal } from '../components/common/AdvancedLanguageModal';
import { SupportedLanguage } from '../i18n/translations';
import { UserRole } from '../types';
import { Footer } from '../components/layout/Footer';

interface LoginPageProps {
  onLoginSuccess: () => void;
  onNavigate?: (route: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigate }) => {
  const { login } = useProcurement();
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
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount] = useState(47);

  // Form State
  const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');
  const [identifier, setIdentifier] = useState(USERS.farmer.username);
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Modals
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  // Forgot Password State
  const [forgotContact, setForgotContact] = useState('');
  const [forgotStep, setForgotStep] = useState<'contact' | 'otp' | 'reset'>('contact');
  const [forgotOtp, setForgotOtp] = useState('');
  const [forgotNewPassword, setForgotNewPassword] = useState('');
  const [forgotConfirmPassword, setForgotConfirmPassword] = useState('');
  const [forgotError, setForgotError] = useState('');

  // Register Modal State
  const [regRole, setRegRole] = useState<UserRole>('farmer');
  const [regName, setRegName] = useState('');
  const [regMobile, setRegMobile] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regLocation, setRegLocation] = useState('Karnal Mandi Yard');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regAgreed, setRegAgreed] = useState(true);
  const [regError, setRegError] = useState('');

  // Load Remember Me on mount
  useEffect(() => {
    const savedRemember = localStorage.getItem('shetkari_remember_me');
    const savedIdentifier = localStorage.getItem('shetkari_login_identifier');
    if (savedRemember === 'true' && savedIdentifier) {
      setRememberMe(true);
      setIdentifier(savedIdentifier);
      if (savedIdentifier.toLowerCase().includes('merchant') || savedIdentifier.includes('37')) {
        setSelectedRole('merchant');
      } else {
        setSelectedRole('farmer');
      }
    }
  }, []);

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'farmer') {
      setIdentifier(USERS.farmer.username);
      setPassword('password123');
    } else {
      setIdentifier(USERS.merchant.username);
      setPassword('password123');
    }
    setError('');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim()) {
      setError(t('enterMobileOrEmailError', 'Please enter your Mobile number or Email'));
      return;
    }
    if (!password.trim()) {
      setError(t('enterPasswordError', 'Please enter your password'));
      return;
    }

    // Determine role
    let effectiveRole: UserRole = selectedRole;
    const lowerId = identifier.trim().toLowerCase();
    if (lowerId.includes('merchant') || lowerId.includes('trader') || lowerId === 'user37_merchant') {
      effectiveRole = 'merchant';
    } else if (lowerId.includes('farmer') || lowerId === 'user40_farmer') {
      effectiveRole = 'farmer';
    }

    // Remember Me persistence
    if (rememberMe) {
      localStorage.setItem('shetkari_remember_me', 'true');
      localStorage.setItem('shetkari_login_identifier', identifier.trim());
    } else {
      localStorage.removeItem('shetkari_remember_me');
      localStorage.removeItem('shetkari_login_identifier');
    }

    login(effectiveRole);
    onLoginSuccess();
  };

  // Forgot password flow
  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotContact.trim()) {
      setForgotError('Please enter your mobile number or email');
      return;
    }
    setForgotError('');
    setForgotStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotOtp.trim()) {
      setForgotError('Please enter the 6-digit OTP');
      return;
    }
    setForgotError('');
    setForgotStep('reset');
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotNewPassword.trim() || forgotNewPassword.length < 6) {
      setForgotError('Password must be at least 6 characters long');
      return;
    }
    if (forgotNewPassword !== forgotConfirmPassword) {
      setForgotError('Passwords do not match');
      return;
    }
    setPassword(forgotNewPassword);
    setSuccessMsg('Password reset successfully! You can now log in with your new password.');
    setShowForgotModal(false);
    setForgotStep('contact');
    setForgotOtp('');
    setForgotNewPassword('');
    setForgotConfirmPassword('');
  };

  // Register / Create Account flow
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim()) {
      setRegError('Please enter your Full Name / Firm Name');
      return;
    }
    if (!regMobile.trim() || regMobile.length < 10) {
      setRegError('Please enter a valid 10-digit mobile number');
      return;
    }
    if (!regPassword.trim() || regPassword.length < 6) {
      setRegError('Password must be at least 6 characters');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setRegError('Passwords do not match');
      return;
    }
    if (!regAgreed) {
      setRegError('Please accept the portal terms and conditions');
      return;
    }

    // Register user and log in directly
    login(regRole, {
      username: regMobile,
      name: regName,
      location: regLocation,
      initials: regName.substring(0, 2).toUpperCase()
    });

    if (rememberMe) {
      localStorage.setItem('shetkari_remember_me', 'true');
      localStorage.setItem('shetkari_login_identifier', regMobile);
    }

    setShowRegisterModal(false);
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0F623D] font-sans">
      <div className="flex-1 w-full flex flex-col md:flex-row">
        {/* Left Branding Hero Section with Farmer & Nature Background */}
        <div className="md:w-7/12 login-hero-bg text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
        {/* Top utilities */}
        <div className="flex flex-wrap items-center gap-2 z-20">
          {/* Audio Screen Speaker */}
          <button
            type="button"
            onClick={readCurrentScreen}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all border flex items-center gap-1.5 shadow-sm ${
              isSpeaking
                ? 'bg-red-500 hover:bg-red-600 text-white border-red-400 animate-pulse'
                : 'bg-white/15 hover:bg-white/25 text-white border-white/20'
            }`}
            title={isSpeaking ? 'वाचन थांबवा (Stop)' : 'स्क्रीन ऐका (Listen to Screen)'}
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-4 h-4 text-white" />
                <span className="hidden sm:inline text-[11px]">थांबवा</span>
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-amber-300" />
                <span className="hidden sm:inline text-[11px]">स्क्रीन ऐका</span>
              </>
            )}
          </button>

          {/* Quick Language Switcher Pills */}
          <div className="hidden sm:flex items-center gap-1 bg-black/20 p-1 rounded-lg border border-white/15">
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
                  type="button"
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

          {/* Multi-Language Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setShowLangMenu(!showLangMenu)}
              className="px-3 py-1.5 bg-white/15 hover:bg-white/25 rounded-lg text-white font-bold text-xs flex items-center gap-2 transition-all border border-white/20 shadow-sm" 
              title="Select Indian Language (१२ भारतीय भाषा)"
            >
              <Languages className="w-4 h-4 text-amber-300" />
              <span>{currentLanguageMeta.nativeName}</span>
              <ChevronDown className="w-3.5 h-3.5 text-emerald-200" />
            </button>

            {showLangMenu && (
              <div className="absolute left-0 mt-2 w-72 bg-white rounded-xl shadow-2xl border border-gray-200 text-gray-800 py-2 z-50 text-xs max-h-96 overflow-y-auto">
                <div className="px-3 py-1.5 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
                  <span className="font-bold text-gray-700 text-[11px] uppercase tracking-wider flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5 text-[#0F623D]" />
                    {t('selectLanguage', 'भारतीय भाषा निवडा (Languages)')}
                  </span>
                  <span className="text-[10px] text-gray-400 font-semibold">12 Languages</span>
                </div>

                {/* Open Advanced Modal */}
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

          <button 
            onClick={() => setIsAdvancedModalOpen(true)}
            className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors" 
            title="प्रगत भाषा व दृष्टी सेटिंग्ज"
          >
            <Accessibility className="w-4 h-4 text-amber-300" />
          </button>

          {/* Notifications Bell */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors relative" 
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-bold px-1 rounded-full border-2 border-[#0F623D] animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            <NotificationsDropdown
              isOpen={showNotifications}
              onClose={() => setShowNotifications(false)}
              onNavigate={(route) => {
                if (onNavigate) onNavigate(route);
              }}
              unreadCount={unreadCount}
              setUnreadCount={setUnreadCount}
            />
          </div>
        </div>

        {/* Center Content */}
        <div className="my-auto py-12 max-w-xl z-10">
          <div className="mb-6 flex items-center gap-4">
            <FciLogo size="xl" variant="white" />
            <div className="h-14 w-[1px] bg-white/30 hidden sm:block"></div>
            <div>
              <p className="text-xs uppercase tracking-widest text-emerald-200 font-semibold">{t('govtOfIndia', 'Government of India')}</p>
              <h2 className="text-lg font-bold tracking-wide">{t('fciHindi', 'भारतीय खाद्य निगम')}</h2>
              <p className="text-xs text-emerald-100">{t('foodCorpOfIndia', 'Food Corporation of India')}</p>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight leading-tight">
            {t('sabkoAnn', 'सबको अन्न सबको जीवन')}
          </h1>

          <div className="mb-4">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              {t('welcomeTitle', 'Welcome To शेतकरी राजा')}
            </h3>
            <div className="w-16 h-1 bg-[#E75B26] rounded-full mb-4"></div>
          </div>

          <p className="text-emerald-50 text-sm leading-relaxed mb-6 font-light">
            {t('loginHeroDesc', 'शेतकरी राजा is a digital portal designed to bring transparency, efficiency, and empowerment to farmers and mandis under the Food Corporation of India (FCI) framework. It provides a real-time view of food stocks, procurement, and supply chain operations, ensuring that every grain reaches its destination with trust and accuracy.')}
          </p>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/20 font-medium">{t('realtimeMandiFlow', '✓ Real-time Mandi Flow')}</span>
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/20 font-medium">{t('directFarmerPayment', '✓ Direct Farmer Token & Payment')}</span>
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/20 font-medium">{t('automatedDepot', '✓ Automated Depot Weighbridge & Stacking')}</span>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-xs text-emerald-200/80 z-10 flex items-center justify-between">
          <p>{t('fciCopyright', '© Food Corporation of India. All rights reserved.')}</p>
          <p className="font-mono">Portal: uat.shetkariraja.gov.in</p>
        </div>

        {/* Decorative corner swoosh */}
        <DecorativeSwoosh position="bottom-left" />
        <DecorativeSwoosh position="top-right" />
      </div>

        {/* Right Login Box Section */}
        <div className="md:w-5/12 bg-white flex flex-col justify-center items-center p-6 sm:p-12 relative shadow-2xl">
          <div className="w-full max-w-md">
            {/* Top Logo */}
            <div className="flex flex-col items-center mb-6">
              <FciLogo size="lg" variant="color" className="mb-3" />
              <h2 className="text-2xl font-bold text-gray-800">{t('Login', 'Login')}</h2>
              <p className="text-xs text-gray-500 mt-0.5 text-center">
                {t('loginSubtitle', 'Enter your credentials to access your शेतकरी राजा terminal')}
              </p>
            </div>

            {/* Quick Role Fill Buttons (Farmer & Merchant) */}
            <div className="mb-5 p-3 bg-emerald-50/70 rounded-xl border border-emerald-100 shadow-sm">
              <p className="text-[11px] font-bold text-emerald-900 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0F623D]" />
                {t('quickSelectLoginName', 'QUICK SELECT LOGIN NAME / PROFILE:')}
              </p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => handleRoleSelect('farmer')}
                  className={`p-2.5 rounded-lg text-center transition-all ${
                    selectedRole === 'farmer' || selectedRole === 'mandi_ta'
                      ? 'bg-[#0F623D] text-white font-bold shadow-sm ring-2 ring-emerald-600/30'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-emerald-50/50'
                  }`}
                >
                  <div className="font-bold text-xs flex items-center justify-center gap-1">
                    <span>🌾</span> {t('Farmer', 'Farmer')}
                  </div>
                  <div className="text-[10px] opacity-80 font-mono mt-0.5">user40_Farmer</div>
                </button>

                <button
                  type="button"
                  onClick={() => handleRoleSelect('merchant')}
                  className={`p-2.5 rounded-lg text-center transition-all ${
                    selectedRole === 'merchant' || selectedRole === 'depot_manager'
                      ? 'bg-[#0F623D] text-white font-bold shadow-sm ring-2 ring-emerald-600/30'
                      : 'bg-white text-gray-700 border border-gray-200 hover:bg-emerald-50/50'
                  }`}
                >
                  <div className="font-bold text-xs flex items-center justify-center gap-1">
                    <span>🏢</span> {t('Merchant', 'Merchant')}
                  </div>
                  <div className="text-[10px] opacity-80 font-mono mt-0.5">user37_Merchant</div>
                </button>
              </div>
            </div>

            {/* Login Form with Exact Required Fields */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {error && (
                <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs font-medium flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 flex-shrink-0"></span>
                  <span>{error}</span>
                </div>
              )}

              {successMsg && (
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-800 text-xs font-medium flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {/* 1. Mobile number / Email */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {t('mobileOrEmail', 'Mobile number / Email')} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={identifier}
                    onChange={e => {
                      setIdentifier(e.target.value);
                      setError('');
                    }}
                    className="fci-input pl-9 font-medium"
                    placeholder={t('enterMobileOrEmail', 'Enter Mobile number or Email')}
                    required
                  />
                </div>
              </div>

              {/* 2. Password */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  {t('password', 'Password')} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => {
                      setPassword(e.target.value);
                      setError('');
                    }}
                    className="fci-input pl-9 pr-10 font-medium"
                    placeholder={t('enterPassword', 'Enter Password')}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* 3. Remember me (left) & 5. Forgot password (right) */}
              <div className="flex items-center justify-between text-xs py-1">
                <label className="flex items-center gap-2 cursor-pointer select-none text-gray-700 hover:text-gray-900 font-medium">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-[#0F623D] border-gray-300 rounded focus:ring-[#0F623D] accent-[#0F623D]"
                  />
                  <span>{t('rememberMe', 'Remember me')}</span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setForgotContact(identifier.includes('@') || /^\d+$/.test(identifier) ? identifier : '');
                    setForgotStep('contact');
                    setForgotError('');
                    setShowForgotModal(true);
                  }}
                  className="text-[#E75B26] hover:text-[#C54A1D] hover:underline font-semibold transition-colors"
                >
                  {t('forgotPassword', 'Forgot password')}
                </button>
              </div>

              {/* 4. Login button */}
              <button
                type="submit"
                className="w-full py-3 bg-[#0F623D] hover:bg-[#0A4A2D] text-white font-bold rounded-lg text-sm transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-2 mt-2 group"
              >
                <span>{t('loginButton', 'Login')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* 6. Create account */}
              <div className="pt-3 border-t border-gray-200 text-center text-xs">
                <span className="text-gray-500">{t('dontHaveAccount', "Don't have an account?")} </span>
                <button
                  type="button"
                  onClick={() => {
                    setRegError('');
                    setShowRegisterModal(true);
                  }}
                  className="text-[#0F623D] hover:text-[#0A4A2D] font-bold hover:underline transition-colors ml-1"
                >
                  {t('createAccount', 'Create account')}
                </button>
              </div>
            </form>

            <div className="mt-8 text-center text-xs text-gray-400">
              {t('App Version: 1.0', 'App Version: 1.0')} • Shetkari Raja Unified System
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* FORGOT PASSWORD MODAL                                                     */}
      {/* ========================================================================= */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 border border-gray-200 relative animate-in fade-in zoom-in duration-150">
            <button
              onClick={() => setShowForgotModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-orange-100 text-[#E75B26] flex items-center justify-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-800">
                  {t('forgotPasswordTitle', 'Forgot Password')}
                </h3>
                <p className="text-xs text-gray-500">
                  {t('forgotPasswordDesc', 'Reset your password with verified mobile / email OTP')}
                </p>
              </div>
            </div>

            {forgotError && (
              <div className="mb-4 p-2.5 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs font-medium">
                {forgotError}
              </div>
            )}

            {/* Step 1: Enter contact */}
            {forgotStep === 'contact' && (
              <form onSubmit={handleSendOtp} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    {t('registeredMobileOrEmail', 'Registered Mobile Number or Email')}
                  </label>
                  <div className="relative">
                    <Smartphone className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={forgotContact}
                      onChange={e => setForgotContact(e.target.value)}
                      placeholder="e.g. 9876543210 or user@shetkari.gov.in"
                      className="fci-input pl-9"
                      required
                    />
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1">
                    An instantaneous 6-digit OTP will be dispatched to this address.
                  </p>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg font-bold shadow-sm"
                  >
                    Send OTP
                  </button>
                </div>
              </form>
            )}

            {/* Step 2: Enter OTP */}
            {forgotStep === 'otp' && (
              <form onSubmit={handleVerifyOtp} className="space-y-4 text-xs">
                <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-emerald-900 text-xs">
                  <div className="font-bold flex items-center gap-1 text-emerald-800">
                    <Sparkles className="w-3.5 h-3.5" />
                    OTP Dispatched!
                  </div>
                  <p className="mt-0.5 text-[11px]">
                    We sent a verification code to <strong>{forgotContact}</strong>.
                  </p>
                  <div className="mt-2 flex items-center justify-between bg-white px-2.5 py-1.5 rounded border border-emerald-300">
                    <span className="font-mono font-bold text-emerald-800">Demo Code: 628419</span>
                    <button
                      type="button"
                      onClick={() => setForgotOtp('628419')}
                      className="text-[10px] font-bold text-[#0F623D] hover:underline"
                    >
                      Auto-fill OTP
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Enter 6-Digit Verification Code
                  </label>
                  <input
                    type="text"
                    maxLength={6}
                    value={forgotOtp}
                    onChange={e => setForgotOtp(e.target.value)}
                    placeholder="628419"
                    className="fci-input font-mono text-center tracking-widest text-lg font-bold"
                    required
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setForgotStep('contact')}
                    className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 font-medium"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg font-bold shadow-sm"
                  >
                    Verify & Proceed
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Set New Password */}
            {forgotStep === 'reset' && (
              <form onSubmit={handleResetPassword} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={forgotNewPassword}
                    onChange={e => setForgotNewPassword(e.target.value)}
                    placeholder="Enter at least 6 characters"
                    className="fci-input"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={forgotConfirmPassword}
                    onChange={e => setForgotConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="fci-input"
                    required
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForgotModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg font-bold shadow-sm"
                  >
                    Save New Password
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* CREATE ACCOUNT MODAL                                                      */}
      {/* ========================================================================= */}
      {showRegisterModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 border border-gray-200 relative my-8 animate-in fade-in zoom-in duration-150">
            <button
              onClick={() => setShowRegisterModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-[#0F623D] flex items-center justify-center">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-gray-800">
                  {t('createAccountTitle', 'Create Shetkari Raja Account')}
                </h3>
                <p className="text-xs text-gray-500">
                  {t('createAccountSubtitle', 'Unified Procurement & Mandi Trading Registration')}
                </p>
              </div>
            </div>

            {/* Profile Selection Tabs */}
            <div className="mb-4">
              <label className="block text-xs font-bold text-gray-700 mb-1.5">
                Select Your Account Profile Type <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setRegRole('farmer')}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                    regRole === 'farmer'
                      ? 'border-[#0F623D] bg-emerald-50 text-[#0F623D] font-bold shadow-sm'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Sprout className="w-5 h-5" />
                  <span className="text-xs font-bold">🌾 Farmer (शेतकरी)</span>
                  <span className="text-[10px] text-gray-500 font-normal">Direct MSP & Tokens</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRegRole('merchant')}
                  className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                    regRole === 'merchant'
                      ? 'border-[#0F623D] bg-emerald-50 text-[#0F623D] font-bold shadow-sm'
                      : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <Building2 className="w-5 h-5" />
                  <span className="text-xs font-bold">🏢 Merchant (व्यापारी)</span>
                  <span className="text-[10px] text-gray-500 font-normal">Sheds & Stacks Terminal</span>
                </button>
              </div>
            </div>

            {regError && (
              <div className="mb-4 p-2.5 bg-red-50 border border-red-200 rounded-lg text-red-700 text-xs font-medium">
                {regError}
              </div>
            )}

            <form onSubmit={handleRegisterSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  {regRole === 'farmer' ? 'Farmer Full Name *' : 'Trading Firm / Merchant Name *'}
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={regName}
                    onChange={e => setRegName(e.target.value)}
                    placeholder={regRole === 'farmer' ? 'e.g. Ramesh Patil' : 'e.g. Suresh Agro Commodity Traders'}
                    className="fci-input pl-9"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Mobile Number (10 Digits) *
                  </label>
                  <div className="relative">
                    <Smartphone className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="tel"
                      maxLength={10}
                      value={regMobile}
                      onChange={e => setRegMobile(e.target.value.replace(/\D/g, ''))}
                      placeholder="9876543210"
                      className="fci-input pl-9 font-mono"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Email Address (Optional)
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      value={regEmail}
                      onChange={e => setRegEmail(e.target.value)}
                      placeholder="user@example.com"
                      className="fci-input pl-9"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">
                  {regRole === 'farmer' ? 'Registered Mandi / District Yard *' : 'Depot / Commercial License Hub *'}
                </label>
                <input
                  type="text"
                  value={regLocation}
                  onChange={e => setRegLocation(e.target.value)}
                  placeholder="e.g. Karnal Mandi Yard / FSD Karnal Depot"
                  className="fci-input"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Password *
                  </label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={e => setRegPassword(e.target.value)}
                    placeholder="Min. 6 characters"
                    className="fci-input"
                    required
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">
                    Confirm Password *
                  </label>
                  <input
                    type="password"
                    value={regConfirmPassword}
                    onChange={e => setRegConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="fci-input"
                    required
                  />
                </div>
              </div>

              <label className="flex items-start gap-2 pt-1 text-gray-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={regAgreed}
                  onChange={e => setRegAgreed(e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-[#0F623D] border-gray-300 rounded focus:ring-[#0F623D] accent-[#0F623D]"
                />
                <span className="text-[11px] leading-tight">
                  I agree to the Food Corporation of India (FCI) electronic procurement terms, MSP statutory guidelines, and data privacy policy.
                </span>
              </label>

              <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowRegisterModal(false)}
                  className="px-4 py-2.5 border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg font-bold shadow-md flex items-center gap-1.5"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Register & Create Account</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Advanced Multilingual & Voice Control Center Modal */}
      <AdvancedLanguageModal />

      <Footer onNavigate={onNavigate} />
    </div>
  );
};
