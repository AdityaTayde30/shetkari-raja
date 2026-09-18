import React, { useState } from 'react';
import { X, Phone, KeyRound, UserCheck, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import { translations } from '../translations';

export default function FarmerAuthModal({ isOpen, onClose, onLoginSuccess, lang }) {
  const t = translations[lang] || translations.en;

  const [step, setStep] = useState('phone'); // 'phone' | 'otp'
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [name, setName] = useState('');
  const [village, setVillage] = useState('');
  const [district, setDistrict] = useState('Pune');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [demoHint, setDemoHint] = useState('');

  if (!isOpen) return null;

  const demoFarmers = [
    { name: 'Tukaram Bapu Patil', phone: '9876543210', district: 'Pune', crop: 'Soyabean' },
    { name: 'Ramesh Balasaheb Pawar', phone: '9890123456', district: 'Nashik', crop: 'Onion (Kanda)' },
    { name: 'Dnyaneshwar Deshmukh', phone: '9765432109', district: 'Latur', crop: 'Tur / Arhar' }
  ];

  const handleSelectDemo = async (farmer) => {
    setPhone(farmer.phone);
    setName(farmer.name);
    setDistrict(farmer.district);
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: farmer.phone })
      });
      const data = await res.json();
      setLoading(false);
      if (data.success) {
        setStep('otp');
        setOtp(data.demoOtp || '123456');
        setDemoHint(`Demo OTP: ${data.demoOtp || '123456'} auto-filled!`);
      } else {
        setError(data.message || 'Failed to send OTP');
      }
    } catch (err) {
      setLoading(false);
      setError('Network error: ' + err.message);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone })
      });
      const data = await res.json();
      setLoading(false);
      if (data.success) {
        setStep('otp');
        setOtp(data.demoOtp || '123456');
        setDemoHint(`Demo OTP: ${data.demoOtp || '123456'} (SMS sent)`);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setLoading(false);
      setError(err.message);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (!otp) {
      setError('Please enter OTP');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp, name, village, district })
      });
      const data = await res.json();
      setLoading(false);
      if (data.success) {
        onLoginSuccess(data.farmer);
        onClose();
      } else {
        setError(data.message || 'Invalid OTP');
      }
    } catch (err) {
      setLoading(false);
      setError(err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-farmer-700 to-farmer-800 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl">
              🌾
            </div>
            <div>
              <h3 className="text-xl font-bold font-['Mukta']">
                {lang === 'mr' ? 'शेतकरी लॉगिन / नोंदणी' : lang === 'hi' ? 'किसान लॉगिन / पंजीकरण' : 'Farmer Login / Register'}
              </h3>
              <p className="text-xs text-farmer-100">
                {lang === 'mr' ? 'मोबाइल नंबर व OTP द्वारे जलद लॉगिन' : 'Instant phone number + OTP authentication'}
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center space-x-2">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          {demoHint && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{demoHint}</span>
            </div>
          )}

          {step === 'phone' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {lang === 'mr' ? 'मोबाइल नंबर' : 'Mobile Number'}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <span className="text-xs font-semibold text-slate-600 border-r border-slate-200 pr-2 mr-2">+91</span>
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="98765 43210"
                    className="w-full pl-20 pr-4 py-2.5 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-farmer-500 focus:border-farmer-500 text-sm font-medium text-slate-900 tracking-wider"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  {lang === 'mr' ? 'शेतकऱ्याचे नाव (नवीन असल्यास)' : 'Farmer Name (Optional if existing)'}
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Tukaram Patil"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-farmer-500 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={loading || phone.length < 10}
                className="w-full py-3 px-4 bg-farmer-600 hover:bg-farmer-700 disabled:opacity-50 text-white font-semibold rounded-xl shadow-md shadow-farmer-600/20 flex items-center justify-center space-x-2 transition-all"
              >
                {loading ? (
                  <span>Sending OTP...</span>
                ) : (
                  <>
                    <span>{lang === 'mr' ? 'OTP मिळवा' : 'Send OTP via SMS'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {/* Fast 1-Click Demo Profiles */}
              <div className="pt-3 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-500 mb-2 flex items-center space-x-1">
                  <UserCheck className="w-3.5 h-3.5 text-farmer-600" />
                  <span>Quick Demo Profiles (1-Click Login):</span>
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {demoFarmers.map((f, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectDemo(f)}
                      className="text-left p-2.5 rounded-xl bg-slate-50 hover:bg-farmer-50 border border-slate-200 hover:border-farmer-300 transition-all flex items-center justify-between"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-800">{f.name}</p>
                        <p className="text-[11px] text-slate-500">APMC {f.district} • {f.crop} • {f.phone}</p>
                      </div>
                      <span className="text-[11px] font-semibold text-farmer-700 bg-farmer-100 px-2 py-0.5 rounded-md">
                        Login →
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
                SMS OTP sent to <strong className="text-slate-900">+91 {phone}</strong>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  {lang === 'mr' ? '६ अंकी OTP प्रविष्ट करा' : 'Enter 6-Digit OTP'}
                </label>
                <div className="relative">
                  <KeyRound className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    placeholder="123456"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-farmer-500 text-center tracking-[0.5em] text-lg font-mono font-bold"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || otp.length < 4}
                className="w-full py-3 px-4 bg-farmer-600 hover:bg-farmer-700 disabled:opacity-50 text-white font-semibold rounded-xl shadow-md shadow-farmer-600/20 flex items-center justify-center space-x-2 transition-all"
              >
                {loading ? <span>Verifying...</span> : <span>{lang === 'mr' ? 'सत्यापित करा व पुढे जा' : 'Verify & Enter'}</span>}
              </button>

              <button
                type="button"
                onClick={() => setStep('phone')}
                className="w-full text-xs text-slate-500 hover:text-slate-800 text-center"
              >
                ← {lang === 'mr' ? 'फोन नंबर बदला' : 'Change Phone Number'}
              </button>
            </form>
          )}

        </div>

      </div>
    </div>
  );
}
