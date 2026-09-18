import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  User, 
  Mail, 
  KeyRound, 
  ArrowLeft, 
  AlertTriangle, 
  CheckCircle2, 
  Eye, 
  EyeOff, 
  ShieldAlert, 
  Sparkles 
} from 'lucide-react';
import { 
  isSingleAdminRegistered, 
  registerSingleAdmin, 
  loginAdmin, 
  getAdminSession 
} from '../../lib/adminAuth';
import { useLanguage } from '../../context/LanguageContext';

interface AdminAuthPageProps {
  onNavigate: (route: string) => void;
  onAdminLoginSuccess?: () => void;
}

export const AdminAuthPage: React.FC<AdminAuthPageProps> = ({ 
  onNavigate,
  onAdminLoginSuccess 
}) => {
  const { t } = useLanguage();
  const [loading, setLoading] = useState<boolean>(true);
  const [adminSlotClaimed, setAdminSlotClaimed] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Setup form states (Mode: Register - only if slot available)
  const [fullName, setFullName] = useState<string>('');
  const [username, setUsername] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [securityPin, setSecurityPin] = useState<string>('');

  // Login form states (Mode: Login)
  const [loginIdentifier, setLoginIdentifier] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');

  useEffect(() => {
    // If already logged in as admin, directly jump to dashboard
    const existingSession = getAdminSession();
    if (existingSession) {
      onNavigate('/admin/dashboard');
      return;
    }

    // Check whether the single admin account has already been registered
    isSingleAdminRegistered().then(claimed => {
      setAdminSlotClaimed(claimed);
      setLoading(false);
    });
  }, [onNavigate]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!fullName.trim() || !username.trim() || !email.trim() || !password) {
      setError('Please fill in all required fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await registerSingleAdmin({
        fullName,
        username,
        email,
        password,
        securityPin
      });

      if (!res.success) {
        setError(res.message);
        setIsSubmitting(false);
        return;
      }

      setSuccessMsg('Admin account initialized! The single registration slot is now locked.');
      setAdminSlotClaimed(true);
      setTimeout(() => {
        if (onAdminLoginSuccess) onAdminLoginSuccess();
        onNavigate('/admin/dashboard');
      }, 1200);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during admin setup.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!loginIdentifier.trim() || !loginPassword) {
      setError('Please enter your admin username/email and password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await loginAdmin(loginIdentifier, loginPassword);
      if (!res.success) {
        setError(res.message);
        setIsSubmitting(false);
        return;
      }

      setSuccessMsg('Authenticated! Entering administrative dashboard...');
      setTimeout(() => {
        if (onAdminLoginSuccess) onAdminLoginSuccess();
        onNavigate('/admin/dashboard');
      }, 800);
    } catch (err: any) {
      setError(err.message || 'Failed to authenticate admin.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#0F623D] border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-3 text-xs font-semibold text-gray-600">
          {t('verifyingAdminPrivileges', 'Verifying Administrative Privileges...')}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto my-8 px-4">
      {/* Back button to public portal */}
      <button
        onClick={() => onNavigate('/home')}
        className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-[#0F623D] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t('returnToPublicPortal', 'Return to Public Procurement Portal')}</span>
      </button>

      <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-[#0F623D] to-[#0A4027] text-white p-6 relative overflow-hidden">
          <div className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-400 text-emerald-950 uppercase tracking-wide mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                {t('administrativeTerminal', 'Administrative Terminal')}
              </div>
              <h1 className="text-xl font-bold tracking-tight">
                {adminSlotClaimed ? t('portalAdministratorLogin', 'Portal Administrator Login') : t('adminFirstTimeSetup', 'Admin First-Time Setup')}
              </h1>
              <p className="text-xs text-emerald-100/90 mt-1">
                {adminSlotClaimed
                  ? t('adminLoginDesc', 'Access the master procurement database & booking management console.')
                  : t('adminSetupDesc', 'Configure the single master administrator account for शेतकरी राजा.')}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
              <Lock className="w-6 h-6 text-amber-300" />
            </div>
          </div>
        </div>

        {/* Status Messages */}
        <div className="p-6 pb-2 space-y-4">
          {error && (
            <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-start gap-2.5 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Single Slot Enforced Notice */}
          {!adminSlotClaimed ? (
            <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-lg text-amber-900 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">{t('oneTimeAdminSlotAvailable', 'One-Time Administrator Slot Available')}</p>
                <p className="text-[11px] text-amber-800 mt-0.5">
                  Only <strong>one master administrator</strong> can be registered. Once you submit this form, new registrations will be permanently locked.
                </p>
              </div>
            </div>
          ) : (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900 text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-[11px] font-medium">
                  Single admin slot is <strong>claimed & locked</strong>.
                </span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                {t('registrationClosed', 'Registration Closed')}
              </span>
            </div>
          )}
        </div>

        {/* Forms */}
        <div className="p-6 pt-2">
          {!adminSlotClaimed ? (
            /* ================= MODE 1: SETUP SINGLE ADMIN ================= */
            <form onSubmit={handleRegister} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">
                  {t('administratorFullName', 'Administrator Full Name')} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    placeholder="e.g. Master Administrator"
                    className="fci-input pl-9"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    {t('adminUsername', 'Admin Username')} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={e => setUsername(e.target.value)}
                      placeholder="admin"
                      className="fci-input pl-9"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    {t('officialEmail', 'Official Email')} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="admin@shetkariraja.gov.in"
                      className="fci-input pl-9"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    {t('masterPassword', 'Master Password')} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="fci-input pl-9 pr-8"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-gray-700 mb-1">
                    {t('confirmPassword', 'Confirm Password')} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      placeholder="Re-type password"
                      className="fci-input pl-9"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">
                  {t('optionalSecurityPin', 'Optional Security PIN (4 Digits)')}
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={securityPin}
                  onChange={e => setSecurityPin(e.target.value)}
                  placeholder="e.g. 7410"
                  className="fci-input font-mono"
                />
                <p className="text-[10px] text-gray-400 mt-1">{t('emergencyPinDesc', 'Used for emergency credentials reset')}</p>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white font-bold rounded-lg text-xs transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-2 mt-4 disabled:opacity-60"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{isSubmitting ? 'Registering Admin...' : t('createSingleAdminAccount', 'CREATE SINGLE ADMIN ACCOUNT')}</span>
              </button>
            </form>
          ) : (
            /* ================= MODE 2: LOGIN ONLY ================= */
            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">
                  {t('adminUsernameOrEmail', 'Admin Username or Email')}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    required
                    value={loginIdentifier}
                    onChange={e => setLoginIdentifier(e.target.value)}
                    placeholder={t('enterAdminUsernameOrEmail', 'Enter admin username or email')}
                    className="fci-input pl-9"
                    autoFocus
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">
                  {t('adminPassword', 'Admin Password')}
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={e => setLoginPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="fci-input pl-9 pr-8"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white font-bold rounded-lg text-xs transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-2 mt-4 disabled:opacity-60"
              >
                <Lock className="w-4 h-4 text-amber-300" />
                <span>{isSubmitting ? 'Verifying...' : t('logInAsAdministrator', 'LOG IN AS ADMINISTRATOR')}</span>
              </button>
            </form>
          )}
        </div>

        {/* Footer info inside card */}
        <div className="bg-gray-50 border-t border-gray-200 px-6 py-3 text-[11px] text-gray-500 flex items-center justify-between">
          <span>{t('singleAdminEnforcementActive', 'Single-Admin Enforcement Active')}</span>
          <span className="font-mono text-emerald-800 font-semibold">Supabase Backend: aqloqkqyyasmqcdbhqgi</span>
        </div>
      </div>
    </div>
  );
};
