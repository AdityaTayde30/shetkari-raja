import React, { useState, useEffect } from 'react';
import { 
  X, 
  Calendar, 
  Clock, 
  Tractor, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  Sparkles,
  QrCode
} from 'lucide-react';
import confetti from 'canvas-confetti';
import QRCode from 'qrcode';
import { translations } from '../translations';

export default function SlotBookingModal({
  isOpen,
  onClose,
  farmer,
  crop,
  mandi,
  lang,
  onBookingCreated
}) {
  const t = translations[lang] || translations.en;

  const todayStr = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [timeSlots, setTimeSlots] = useState([]);
  const [selectedWindow, setSelectedWindow] = useState('');
  const [estimatedQty, setEstimatedQty] = useState(25);
  const [vehicleNo, setVehicleNo] = useState(farmer?.vehicle_no || 'MH-12-AB-4567');
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successBooking, setSuccessBooking] = useState(null);
  const [qrDataUrl, setQrDataUrl] = useState('');

  // Fetch slot availability whenever mandi or date changes
  useEffect(() => {
    if (isOpen && mandi?.id && selectedDate) {
      loadSlots();
    }
  }, [isOpen, mandi?.id, selectedDate]);

  const loadSlots = async () => {
    setLoadingSlots(true);
    try {
      const res = await fetch(`/api/slots/available?mandiId=${mandi.id}&date=${selectedDate}`);
      const data = await res.json();
      if (data.success) {
        setTimeSlots(data.slots || []);
        // Select first available window by default
        const firstAvail = data.slots.find(s => s.is_available);
        if (firstAvail) {
          setSelectedWindow(firstAvail.time_window);
        }
      }
    } catch (err) {
      console.error('Failed to load slots:', err);
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    if (!farmer?.id) {
      setError('Please log in as a farmer to book a slot');
      return;
    }
    if (!selectedWindow) {
      setError('Please select a time window');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          farmer_id: farmer.id,
          mandi_id: mandi.id,
          crop_id: crop.id,
          booking_date: selectedDate,
          time_window: selectedWindow,
          estimated_qty: parseFloat(estimatedQty),
          vehicle_no: vehicleNo
        })
      });

      const data = await res.json();
      setSubmitting(false);

      if (data.success) {
        setSuccessBooking(data.booking);
        // Generate QR code for the token
        const qrUrl = await QRCode.toDataURL(JSON.stringify({
          token: data.token_no,
          farmer: farmer.name,
          mandi: mandi.name,
          date: selectedDate,
          window: selectedWindow,
          crop: crop.name
        }), { width: 180, margin: 1 });
        setQrDataUrl(qrUrl);

        // Confetti celebration
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {}

        if (onBookingCreated) {
          onBookingCreated(data.booking);
        }
      } else {
        setError(data.message || 'Booking failed');
      }
    } catch (err) {
      setSubmitting(false);
      setError('Network error: ' + err.message);
    }
  };

  if (!isOpen) return null;

  // Generate date choices (Today + next 4 days)
  const dateOptions = [];
  const curr = new Date();
  for (let i = 0; i < 5; i++) {
    const d = new Date(curr);
    d.setDate(d.getDate() + i);
    const val = d.toISOString().split('T')[0];
    const label = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' });
    dateOptions.push({ val, label });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-farmer-700 to-farmer-800 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl">
              📅
            </div>
            <div>
              <h3 className="text-lg font-bold font-['Mukta']">
                {lang === 'mr' ? 'मंडी स्लॉट बुकिंग' : 'Book Mandi Procurement Slot'}
              </h3>
              <p className="text-xs text-farmer-100">
                {mandi?.name} • {lang === 'mr' ? crop?.name_mr : crop?.name}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successBooking ? (
            /* Success confirmation card */
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-slate-900 font-['Mukta']">
                  {lang === 'mr' ? 'स्लॉट यशस्वीरित्या बुक झाला!' : 'Slot Booked Successfully!'}
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  SMS confirmation dispatched to +91 {farmer?.phone}
                </p>
              </div>

              {/* Token & QR Card */}
              <div className="bg-slate-50 border-2 border-dashed border-farmer-300 rounded-2xl p-4 flex flex-col items-center max-w-sm mx-auto">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Digital Gate Token</span>
                <p className="text-2xl font-black text-farmer-700 font-mono tracking-wider mt-0.5">
                  {successBooking.token_no}
                </p>
                {qrDataUrl && (
                  <div className="bg-white p-2 rounded-xl shadow-xs border border-slate-200 my-2">
                    <img src={qrDataUrl} alt="Token QR Code" className="w-36 h-36" />
                  </div>
                )}
                <div className="text-xs text-slate-600 space-y-0.5 text-center">
                  <p><strong>Date:</strong> {successBooking.booking_date}</p>
                  <p><strong>Window:</strong> {successBooking.time_window}</p>
                  <p><strong>Est. Weight:</strong> {successBooking.estimated_qty} Quintals</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="w-full py-3 px-4 bg-farmer-600 hover:bg-farmer-700 text-white font-bold rounded-xl shadow-md transition-all text-sm"
                >
                  {lang === 'mr' ? 'थेट रांगेत जा' : 'Go to Live Queue Tracker'}
                </button>
              </div>
            </div>
          ) : (
            /* Booking Form */
            <form onSubmit={handleBook} className="space-y-4">
              
              {/* Date Selector Pills */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                  <Calendar className="w-3.5 h-3.5 text-farmer-600" />
                  <span>{t.bookingDate}</span>
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {dateOptions.map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => setSelectedDate(opt.val)}
                      className={`p-2 rounded-xl text-center border transition-all ${
                        selectedDate === opt.val
                          ? 'bg-farmer-600 text-white border-farmer-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <p className="text-xs font-bold truncate">{opt.label}</p>
                      <p className="text-[10px] opacity-80">{opt.val.slice(-5)}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Window Slots */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center space-x-1.5">
                  <Clock className="w-3.5 h-3.5 text-farmer-600" />
                  <span>{t.timeWindow}</span>
                </label>
                {loadingSlots ? (
                  <div className="p-4 text-center text-xs text-slate-400 bg-slate-50 rounded-xl">
                    Loading slot availability...
                  </div>
                ) : (
                  <div className="space-y-2">
                    {timeSlots.map((slot, idx) => (
                      <div
                        key={idx}
                        onClick={() => slot.is_available && setSelectedWindow(slot.time_window)}
                        className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                          !slot.is_available
                            ? 'opacity-50 bg-slate-100 border-slate-200 cursor-not-allowed'
                            : selectedWindow === slot.time_window
                            ? 'bg-farmer-50 border-farmer-500 ring-2 ring-farmer-500/20 shadow-xs'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center space-x-2">
                          <input
                            type="radio"
                            name="timeWindow"
                            disabled={!slot.is_available}
                            checked={selectedWindow === slot.time_window}
                            onChange={() => setSelectedWindow(slot.time_window)}
                            className="text-farmer-600 focus:ring-farmer-500"
                          />
                          <span className="text-xs font-bold text-slate-800">{slot.time_window}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                            slot.available_count > 5 
                              ? 'bg-emerald-100 text-emerald-800' 
                              : slot.available_count > 0 
                              ? 'bg-amber-100 text-amber-800' 
                              : 'bg-rose-100 text-rose-800'
                          }`}>
                            {slot.available_count > 0 ? `${slot.available_count} slots left` : 'Full'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Quantity & Vehicle Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    {t.estimatedQty}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="500"
                    value={estimatedQty}
                    onChange={(e) => setEstimatedQty(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-farmer-500 text-sm font-semibold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    {t.vehicleNo}
                  </label>
                  <input
                    type="text"
                    value={vehicleNo}
                    onChange={(e) => setVehicleNo(e.target.value)}
                    placeholder="MH-12-AB-4567"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-farmer-500 text-sm uppercase font-mono"
                    required
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={submitting || !selectedWindow}
                  className="w-full py-3 px-4 bg-farmer-600 hover:bg-farmer-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-md shadow-farmer-600/20 flex items-center justify-center space-x-2 transition-all"
                >
                  {submitting ? (
                    <span>Generating Token...</span>
                  ) : (
                    <>
                      <span>{lang === 'mr' ? 'टोकन मिळवा व स्लॉट निश्चित करा' : 'Confirm Slot & Generate Token'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
