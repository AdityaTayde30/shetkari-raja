import React, { useState } from 'react';
import { X, Calendar, Clock, RefreshCw, AlertCircle, ArrowRight } from 'lucide-react';
import { translations } from '../translations';

export default function RescheduleModal({ isOpen, onClose, booking, lang, onRescheduled }) {
  const t = translations[lang] || translations.en;

  const [newDate, setNewDate] = useState(new Date().toISOString().split('T')[0]);
  const [newWindow, setNewWindow] = useState('10:00 AM - 12:00 PM');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen || !booking) return null;

  const timeOptions = [
    '08:00 AM - 10:00 AM',
    '10:00 AM - 12:00 PM',
    '12:00 PM - 02:00 PM',
    '02:00 PM - 04:00 PM',
    '04:00 PM - 06:00 PM'
  ];

  // Next 5 days
  const dateOptions = [];
  const curr = new Date();
  for (let i = 0; i < 5; i++) {
    const d = new Date(curr);
    d.setDate(d.getDate() + i);
    const val = d.toISOString().split('T')[0];
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' });
    dateOptions.push({ val, label });
  }

  const handleReschedule = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`/api/bookings/${booking.id}/reschedule`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          new_date: newDate,
          new_time_window: newWindow
        })
      });
      const data = await res.json();
      setLoading(false);

      if (data.success) {
        if (onRescheduled) onRescheduled(data.booking);
        onClose();
      } else {
        setError(data.message || 'Reschedule failed');
      }
    } catch (err) {
      setLoading(false);
      setError('Network error: ' + err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
              <RefreshCw className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold font-['Mukta']">
                {lang === 'mr' ? '१-क्लिक स्लॉट रीशेड्युल' : '1-Tap Reschedule Slot'}
              </h3>
              <p className="text-xs text-amber-100">Token: {booking.token_no}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleReschedule} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Current Slot Info */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
            <p className="text-slate-500 font-semibold uppercase text-[10px]">Current Booking:</p>
            <p className="font-bold text-slate-800">
              {booking.booking_date} • {booking.time_window}
            </p>
            <p className="text-slate-500">{booking.mandi_name || 'APMC Mandi'}</p>
          </div>

          {/* New Date Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center space-x-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-600" />
              <span>Select New Date</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {dateOptions.map((opt) => (
                <button
                  key={opt.val}
                  type="button"
                  onClick={() => setNewDate(opt.val)}
                  className={`p-2 rounded-xl text-center border text-xs transition-all ${
                    newDate === opt.val
                      ? 'bg-amber-600 text-white border-amber-600 font-bold shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  <p className="font-bold truncate">{opt.label}</p>
                  <p className="text-[10px] opacity-80">{opt.val.slice(-5)}</p>
                </button>
              ))}
            </div>
          </div>

          {/* New Time Window */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-2 flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-600" />
              <span>Select New Time Window</span>
            </label>
            <select
              value={newWindow}
              onChange={(e) => setNewWindow(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 text-xs sm:text-sm font-semibold"
            >
              {timeOptions.map((t, idx) => (
                <option key={idx} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-md shadow-amber-600/20 flex items-center justify-center space-x-2 text-sm transition-all"
            >
              {loading ? <span>Rescheduling...</span> : (
                <>
                  <span>{lang === 'mr' ? 'रीशेड्युल निश्चित करा' : 'Confirm Reschedule (Zero Fee)'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
