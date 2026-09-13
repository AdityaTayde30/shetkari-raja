import React, { useState } from 'react';
import { 
  Languages, 
  Accessibility, 
  Bell, 
  Eye, 
  EyeOff, 
  RotateCw, 
  ArrowRight,
  ShieldCheck 
} from 'lucide-react';
import { FciLogo, DecorativeSwoosh } from '../components/common/FciLogo';
import { useProcurement, USERS } from '../context/ProcurementContext';
import { UserRole } from '../types';
import { Footer } from '../components/layout/Footer';

interface LoginPageProps {
  onLoginSuccess: () => void;
  onNavigate?: (route: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigate }) => {
  const { login } = useProcurement();
  const [activeTab, setActiveTab] = useState<'password' | 'otp'>('password');
  const [selectedRole, setSelectedRole] = useState<UserRole>('mandi_ta');
  const [username, setUsername] = useState(USERS.mandi_ta.username);
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [captchaCode, setCaptchaCode] = useState('ZCPB7');
  const [enteredCaptcha, setEnteredCaptcha] = useState('ZCPB7');
  const [error, setError] = useState('');

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 5; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(code);
    setEnteredCaptcha(code);
  };

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setUsername(USERS[role].username);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError('Please enter your username');
      return;
    }
    if (enteredCaptcha.toUpperCase() !== captchaCode.toUpperCase()) {
      setError('Invalid captcha code');
      return;
    }
    login(selectedRole);
    onLoginSuccess();
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#0F623D] font-sans">
      <div className="flex-1 w-full flex flex-col md:flex-row">
        {/* Left Branding Hero Section with Farmer & Nature Background */}
        <div className="md:w-7/12 login-hero-bg text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
        {/* Top utilities */}
        <div className="flex items-center gap-3 z-10">
          <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors" title="Change Language">
            <Languages className="w-5 h-5" />
          </button>
          <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors" title="Accessibility Options">
            <Accessibility className="w-5 h-5" />
          </button>
          <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors relative" title="Notifications">
            <Bell className="w-5 h-5" />
          </button>
        </div>

        {/* Center Content */}
        <div className="my-auto py-12 max-w-xl z-10">
          <div className="mb-6 flex items-center gap-4">
            <FciLogo size="xl" variant="white" />
            <div className="h-14 w-[1px] bg-white/30 hidden sm:block"></div>
            <div>
              <p className="text-xs uppercase tracking-widest text-emerald-200 font-semibold">Government of India</p>
              <h2 className="text-lg font-bold tracking-wide">भारतीय खाद्य निगम</h2>
              <p className="text-xs text-emerald-100">Food Corporation of India</p>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight leading-tight">
            सबको <span className="text-[#E75B26]">अन्न</span> सबको <span className="text-[#E75B26]">जीवन</span>
          </h1>

          <div className="mb-4">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Welcome To शेतकरी राजा
            </h3>
            <div className="w-16 h-1 bg-[#E75B26] rounded-full mb-4"></div>
          </div>

          <p className="text-emerald-50 text-sm leading-relaxed mb-6 font-light">
            शेतकरी राजा is a digital portal designed to bring transparency, 
            efficiency, and empowerment to farmers and mandis under the Food Corporation of India (FCI) framework. It provides a real-time view of food stocks, 
            procurement, and supply chain operations, ensuring that every grain reaches its destination with trust and accuracy.
          </p>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/20 font-medium">✓ Real-time Mandi Flow</span>
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/20 font-medium">✓ Direct Farmer Token & Payment</span>
            <span className="px-3 py-1 bg-white/10 rounded-full border border-white/20 font-medium">✓ Automated Depot Weighbridge & Stacking</span>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-xs text-emerald-200/80 z-10 flex items-center justify-between">
          <p>© Food Corporation of India. All rights reserved.</p>
          <p className="font-mono">Portal: uat.shetkariraja.gov.in</p>
        </div>

        {/* Decorative corner swoosh */}
        <DecorativeSwoosh position="bottom-left" />
        <DecorativeSwoosh position="top-right" />
      </div>

      {/* Right Login Box Section (matching frame_360s.jpg) */}
      <div className="md:w-5/12 bg-white flex flex-col justify-center items-center p-6 sm:p-12 relative shadow-2xl">
        <div className="w-full max-w-md">
          {/* Top Logo */}
          <div className="flex flex-col items-center mb-6">
            <FciLogo size="lg" variant="color" className="mb-3" />
            <h2 className="text-2xl font-bold text-gray-800">Login</h2>
            <p className="text-xs text-gray-500 mt-0.5">Enter your credentials to access your शेतकरी राजा terminal</p>
          </div>

          {/* Quick Role Fill Buttons (Great for testing the exact video users!) */}
          <div className="mb-6 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <p className="text-[11px] font-bold text-gray-600 uppercase tracking-wide mb-2 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0F623D]" />
              Quick Select Video Login Profile:
            </p>
            <div className="grid grid-cols-3 gap-1.5 text-xs">
              <button
                type="button"
                onClick={() => handleRoleSelect('mandi_ta')}
                className={`p-1.5 rounded text-center transition-all ${
                  selectedRole === 'mandi_ta'
                    ? 'bg-[#0F623D] text-white font-bold shadow'
                    : 'bg-white text-gray-700 border hover:bg-gray-100'
                }`}
              >
                <div className="font-semibold text-[11px]">Mandi TA</div>
                <div className="text-[9px] opacity-80">user40_TA</div>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSelect('depot_manager')}
                className={`p-1.5 rounded text-center transition-all ${
                  selectedRole === 'depot_manager'
                    ? 'bg-[#0F623D] text-white font-bold shadow'
                    : 'bg-white text-gray-700 border hover:bg-gray-100'
                }`}
              >
                <div className="font-semibold text-[11px]">Depot Mgr</div>
                <div className="text-[9px] opacity-80">user37_Mgr</div>
              </button>

              <button
                type="button"
                onClick={() => handleRoleSelect('weighbridge_incharge')}
                className={`p-1.5 rounded text-center transition-all ${
                  selectedRole === 'weighbridge_incharge'
                    ? 'bg-[#0F623D] text-white font-bold shadow'
                    : 'bg-white text-gray-700 border hover:bg-gray-100'
                }`}
              >
                <div className="font-semibold text-[11px]">Weighbridge</div>
                <div className="text-[9px] opacity-80">user32_WI</div>
              </button>
            </div>
          </div>

          {/* Login Tabs: Via OTP vs Via Password */}
          <div className="flex border-b border-gray-200 mb-6">
            <button
              type="button"
              onClick={() => setActiveTab('otp')}
              className={`flex-1 py-2 text-center text-xs font-semibold transition-all ${
                activeTab === 'otp'
                  ? 'text-[#0F623D] border-b-2 border-[#0F623D]'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              Via OTP
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('password')}
              className={`flex-1 py-2 text-center text-xs font-semibold transition-all ${
                activeTab === 'password'
                  ? 'text-[#0F623D] border-b-2 border-[#0F623D]'
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              Via Password
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {error && (
              <div className="p-2.5 bg-red-50 border border-red-200 rounded text-red-700 text-xs font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Username <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="fci-input font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="fci-input pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Captcha row (matching video: input box + captcha image box + refresh) */}
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Captcha <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={enteredCaptcha}
                  onChange={e => setEnteredCaptcha(e.target.value)}
                  className="fci-input font-mono font-bold tracking-widest uppercase flex-1"
                  placeholder="Enter captcha"
                  required
                />
                <div 
                  className="w-24 h-9 bg-gray-100 border border-gray-300 rounded flex items-center justify-center font-mono font-extrabold text-sm tracking-widest text-emerald-900 select-none bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:8px_8px]"
                  style={{ textDecoration: 'line-through 1px #0F623D' }}
                >
                  {captchaCode}
                </div>
                <button
                  type="button"
                  onClick={generateCaptcha}
                  className="p-2 border border-gray-300 hover:bg-gray-100 rounded text-gray-600 transition-colors"
                  title="Generate new Captcha"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Please contact FCI Regional System Administrator.'); }} className="text-[#E75B26] hover:underline font-medium">
                Forgot Password
              </a>
              <span className="text-gray-400">Secure 256-bit SSL</span>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white font-bold rounded text-sm transition-all shadow-md active:scale-[0.99] flex items-center justify-center gap-2"
            >
              <span>LOGIN</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-gray-400">
            App Version: 1.0
          </div>
        </div>
      </div>
      </div>
      <Footer onNavigate={onNavigate} />
    </div>
  );
};
