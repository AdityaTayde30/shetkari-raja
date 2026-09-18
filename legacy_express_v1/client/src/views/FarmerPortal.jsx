import React, { useState, useEffect } from 'react';
import { 
  Tractor, 
  MapPin, 
  Calendar, 
  Clock, 
  TrendingUp, 
  RefreshCw, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  ChevronRight, 
  Search, 
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Volume2
} from 'lucide-react';
import { translations } from '../translations';

export default function FarmerPortal({
  farmer,
  onOpenLogin,
  lang,
  onOpenPriceTrend,
  onOpenBooking,
  onOpenReschedule,
  onOpenReceipt,
  activeBooking,
  setActiveBooking,
  mandis,
  crops,
  wsMessage
}) {
  const t = translations[lang] || translations.en;

  const [selectedCrop, setSelectedCrop] = useState(null);
  const [selectedMandi, setSelectedMandi] = useState(null);
  const [queueInfo, setQueueInfo] = useState(null);
  const [farmerBookings, setFarmerBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  // Set default crop and mandi once loaded
  useEffect(() => {
    if (crops && crops.length > 0 && !selectedCrop) {
      setSelectedCrop(crops[0]);
    }
    if (mandis && mandis.length > 0 && !selectedMandi) {
      setSelectedMandi(mandis[0]);
    }
  }, [crops, mandis]);

  // Load farmer's bookings when logged in
  useEffect(() => {
    if (farmer?.id) {
      loadFarmerData();
    }
  }, [farmer?.id]);

  // Update queue info when active booking is present or on WS message
  useEffect(() => {
    if (activeBooking?.id) {
      fetchQueueInfo(activeBooking.id);
    }
  }, [activeBooking?.id, wsMessage]);

  const loadFarmerData = async () => {
    if (!farmer?.id) return;
    setLoadingBookings(true);
    try {
      const res = await fetch(`/api/farmers/${farmer.id}`);
      const data = await res.json();
      if (data.success) {
        setFarmerBookings(data.bookings || []);
        // Find active booking for today or latest
        const todayStr = new Date().toISOString().split('T')[0];
        const active = data.bookings.find(b => b.booking_date === todayStr && b.status !== 'Cancelled') || data.bookings[0];
        if (active) {
          setActiveBooking(active);
        }
      }
    } catch (err) {
      console.error('Failed to load farmer bookings:', err);
    } finally {
      setLoadingBookings(false);
    }
  };

  const fetchQueueInfo = async (bookingId) => {
    try {
      const res = await fetch(`/api/queue/booking/${bookingId}`);
      const data = await res.json();
      if (data.success) {
        setQueueInfo(data);
      }
    } catch (err) {
      console.error('Failed to load queue info:', err);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* 1. Hero / Active Booking Live Status */}
      {activeBooking ? (
        <section className="bg-gradient-to-br from-farmer-800 via-farmer-700 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-farmer-900/10 relative overflow-hidden">
          {/* Subtle decorative background wheat */}
          <div className="absolute -right-6 -bottom-10 opacity-10 text-[180px] select-none pointer-events-none">
            🌾
          </div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Left: Token & Mandi Details */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 bg-amber-400 text-amber-950 font-black text-xs uppercase tracking-wider rounded-full shadow-xs">
                  {lang === 'mr' ? 'थेट रांग स्थिती' : 'Live Token Tracker'}
                </span>
                <span className="text-xs bg-white/10 px-2.5 py-1 rounded-full text-slate-200 border border-white/10">
                  {activeBooking.mandi_name}
                </span>
              </div>

              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight text-white flex items-center space-x-3">
                  <span>{activeBooking.token_no}</span>
                  <span className={`text-xs px-2.5 py-1 rounded-lg font-sans font-bold uppercase tracking-wider ${
                    activeBooking.status === 'Completed'
                      ? 'bg-emerald-500 text-white'
                      : activeBooking.status === 'In Progress'
                      ? 'bg-amber-400 text-amber-950 animate-pulse'
                      : activeBooking.status === 'Arrived'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white/20 text-white'
                  }`}>
                    {activeBooking.status}
                  </span>
                </h2>
                <p className="text-sm text-farmer-100 mt-1 font-['Mukta']">
                  {lang === 'mr' ? activeBooking.crop_name_mr : activeBooking.crop_name} • {activeBooking.estimated_qty} क्विंटल (Quintals) • {activeBooking.booking_date} ({activeBooking.time_window})
                </p>
              </div>

              {/* Live Position Badge */}
              {queueInfo && activeBooking.status !== 'Completed' && (
                <div className="inline-flex items-center space-x-2 bg-black/30 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/15">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-base font-bold text-emerald-300 font-['Mukta']">
                    {queueInfo.statusText}
                  </span>
                </div>
              )}
            </div>

            {/* Right: Quick Actions */}
            <div className="flex flex-wrap md:flex-col gap-2.5 shrink-0">
              {activeBooking.status === 'Completed' ? (
                <button
                  onClick={() => onOpenReceipt(activeBooking.id)}
                  className="px-5 py-3 bg-white text-farmer-800 hover:bg-farmer-50 font-bold rounded-xl text-sm shadow-md flex items-center justify-center space-x-2 transition-all"
                >
                  <FileText className="w-4 h-4 text-farmer-700" />
                  <span>{lang === 'mr' ? 'पावती पहा व प्रिंट करा' : 'View Digital Receipt'}</span>
                </button>
              ) : (
                <>
                  <button
                    onClick={() => onOpenReschedule(activeBooking)}
                    className="px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs sm:text-sm font-semibold flex items-center justify-center space-x-2 transition-colors"
                  >
                    <RefreshCw className="w-4 h-4 text-amber-300" />
                    <span>{t.reschedule}</span>
                  </button>
                  <button
                    onClick={() => onOpenReceipt(activeBooking.id)}
                    className="px-4 py-2.5 bg-black/20 hover:bg-black/30 text-white border border-white/10 rounded-xl text-xs sm:text-sm font-medium flex items-center justify-center space-x-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Gate Pass Details</span>
                  </button>
                </>
              )}
            </div>

          </div>

          {/* Stepper Progress Pipeline */}
          <div className="mt-8 pt-6 border-t border-white/15">
            <div className="grid grid-cols-4 gap-2 text-center text-[11px] sm:text-xs">
              {[
                { step: 'Booked', label_en: 'Slot Confirmed', label_mr: 'स्लॉट बुक' },
                { step: 'Arrived', label_en: 'Gate Arrival', label_mr: 'गेटवर आगमन' },
                { step: 'In Progress', label_en: 'Weighing & Quality', label_mr: 'वजन व तपासणी' },
                { step: 'Completed', label_en: 'Procured & Paid', label_mr: 'खरेदी व पावती' }
              ].map((st, i) => {
                const statusOrder = { 'Booked': 1, 'Arrived': 2, 'In Progress': 3, 'Completed': 4 };
                const currOrder = statusOrder[activeBooking.status] || 1;
                const isPassed = currOrder >= i + 1;
                const isCurrent = currOrder === i + 1;

                return (
                  <div key={i} className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs mb-1.5 transition-all ${
                      isCurrent
                        ? 'bg-amber-400 text-amber-950 ring-4 ring-amber-400/30'
                        : isPassed
                        ? 'bg-emerald-500 text-white'
                        : 'bg-white/10 text-white/40'
                    }`}>
                      {isPassed && !isCurrent ? '✓' : i + 1}
                    </div>
                    <span className={`font-semibold ${isPassed ? 'text-white' : 'text-white/40'}`}>
                      {lang === 'mr' ? st.label_mr : st.label_en}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </section>
      ) : (
        /* Prompt to Login or Book */
        <section className="bg-gradient-to-r from-farmer-700 via-farmer-600 to-amber-600 rounded-3xl p-6 sm:p-8 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs bg-white/20 px-3 py-1 rounded-full uppercase tracking-wider font-bold">
              {lang === 'mr' ? 'थेट बाजार भाव आणि स्लॉट बुकिंग' : 'Live Agmarknet Prices & Slot Booking'}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black font-['Mukta']">
              {lang === 'mr' ? 'मंडीत थेट विक्री करा, लांब रांगेतून मुक्ती मिळवा!' : 'Book Mandi Slot in Advance, Skip the Long Waiting Queue!'}
            </h2>
            <p className="text-xs sm:text-sm text-farmer-100 max-w-xl leading-relaxed">
              {lang === 'mr'
                ? 'मागील ७-१५ दिवसांचे बाजार भाव तपासा, हमीभाव (MSP) पेक्षा जास्तीत जास्त दर मिळवा आणि आपल्या वेळेनुसार थेट टोकन बुक करा.'
                : 'Analyze 7-15 day price trends from Agmarknet, compare with Govt. MSP, and reserve your gate token window with 1-tap reschedule.'}
            </p>
          </div>
          {!farmer ? (
            <button
              onClick={onOpenLogin}
              className="px-6 py-3.5 bg-white text-farmer-800 hover:bg-farmer-50 font-bold rounded-2xl shadow-md text-sm shrink-0 transition-transform active:scale-95 flex items-center space-x-2"
            >
              <span>{t.login}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => onOpenBooking(selectedCrop, selectedMandi)}
              className="px-6 py-3.5 bg-white text-farmer-800 hover:bg-farmer-50 font-bold rounded-2xl shadow-md text-sm shrink-0 transition-transform active:scale-95 flex items-center space-x-2"
            >
              <span>{t.bookSlot}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </section>
      )}

      {/* 2. Crop Selection & Price Trends (7-15 Days) */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-['Mukta'] flex items-center space-x-2">
              <span>{t.selectCrop}</span>
              <span className="text-xs bg-farmer-100 text-farmer-800 px-2 py-0.5 rounded-md font-sans">
                Live MSP & Trends
              </span>
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'mr' ? 'पीक निवडून मागील ७ ते १५ दिवसांचा बाजार भाव कल पहा' : 'Select commodity to view 7-15 days Agmarknet price trend and book slot'}
            </p>
          </div>
          {selectedCrop && selectedMandi && (
            <button
              onClick={() => onOpenPriceTrend(selectedCrop, selectedMandi)}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 text-xs font-bold transition-colors shadow-2xs"
            >
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <span>{t.priceTrend}</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {crops?.map((crop) => {
            const isSelected = selectedCrop?.id === crop.id;
            return (
              <div
                key={crop.id}
                onClick={() => setSelectedCrop(crop)}
                className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-farmer-50/70 border-farmer-500 ring-2 ring-farmer-500/20 shadow-md scale-[1.01]'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-3xl">{crop.icon || '🌾'}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {crop.category}
                  </span>
                </div>
                <div className="mt-3">
                  <h4 className="font-bold text-slate-900 text-base font-['Mukta'] leading-snug">
                    {lang === 'mr' ? crop.name_mr : crop.name}
                  </h4>
                  <p className="text-[11px] text-slate-500">{crop.name}</p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium uppercase">MSP Rate</span>
                    <p className="text-xs font-extrabold text-emerald-700">₹{crop.msp?.toLocaleString('en-IN')}</p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCrop(crop);
                      onOpenPriceTrend(crop, selectedMandi);
                    }}
                    className="p-1.5 rounded-lg text-emerald-700 hover:bg-emerald-100 transition-colors"
                    title="View Price Trend"
                  >
                    <TrendingUp className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Nearby APMC Mandis & Slot Booking Card */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 font-['Mukta']">
              {t.nearbyMandis}
            </h3>
            <p className="text-xs text-slate-500">
              {lang === 'mr' ? 'आपल्या जवळची बाजार समिती निवडा व थेट स्लॉट आरक्षित करा' : 'Select nearby APMC market yard with real-time capacity'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {mandis?.map((mandi) => {
            const isSelected = selectedMandi?.id === mandi.id;
            return (
              <div
                key={mandi.id}
                onClick={() => setSelectedMandi(mandi)}
                className={`p-5 rounded-2xl border-2 transition-all flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-white border-farmer-500 ring-2 ring-farmer-500/20 shadow-md'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-2xs'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-farmer-700 bg-farmer-50 border border-farmer-200 px-2 py-0.5 rounded-md">
                        {mandi.district}, Maharashtra
                      </span>
                      <h4 className="font-bold text-slate-900 text-base mt-2 font-['Mukta']">
                        {mandi.name}
                      </h4>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-sm shrink-0">
                      🏛️
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                    {mandi.address}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mt-4 p-3 bg-slate-50 rounded-xl text-xs border border-slate-100">
                    <div>
                      <span className="text-[10px] text-slate-400 font-medium">Daily Capacity</span>
                      <p className="font-bold text-slate-800">{mandi.daily_capacity} Farmers/Day</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-medium">Hourly Slot</span>
                      <p className="font-bold text-slate-800">{mandi.slots_per_hour} Slots/Hour</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedMandi(mandi);
                      onOpenPriceTrend(selectedCrop, mandi);
                    }}
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center space-x-1"
                  >
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Price Trend</span>
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!farmer) {
                        onOpenLogin();
                      } else {
                        setSelectedMandi(mandi);
                        onOpenBooking(selectedCrop, mandi);
                      }
                    }}
                    className="px-4 py-2 bg-farmer-600 hover:bg-farmer-700 text-white rounded-xl text-xs font-bold shadow-xs flex items-center space-x-1 transition-all"
                  >
                    <span>{t.bookSlot}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Farmer's Recent Bookings & Digital Receipts */}
      {farmer && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900 font-['Mukta']">
                {lang === 'mr' ? 'माझे बुकिंग्ज व पावत्या' : 'My Bookings & Digital Receipts'}
              </h3>
              <p className="text-xs text-slate-500">
                Track status from Gate Arrival → Weighment → DBT Payout
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 rounded-full text-slate-600">
              {farmerBookings.length} Bookings
            </span>
          </div>

          {loadingBookings ? (
            <div className="py-6 text-center text-xs text-slate-400">
              Loading your bookings...
            </div>
          ) : farmerBookings.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="p-3">Token No</th>
                    <th className="p-3">Mandi</th>
                    <th className="p-3">Crop</th>
                    <th className="p-3">Date & Slot</th>
                    <th className="p-3">Procurement</th>
                    <th className="p-3">Payment</th>
                    <th className="p-3 text-right">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {farmerBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3 font-mono font-bold text-slate-900">{b.token_no}</td>
                      <td className="p-3 font-medium text-slate-800">{b.mandi_name}</td>
                      <td className="p-3 font-medium">
                        {lang === 'mr' ? b.crop_name_mr : b.crop_name}
                      </td>
                      <td className="p-3 text-slate-600">
                        {b.booking_date} ({b.time_window?.split(' - ')[0]})
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          b.status === 'Completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : b.status === 'In Progress'
                            ? 'bg-amber-100 text-amber-800 animate-pulse'
                            : b.status === 'Arrived'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          b.payment_status === 'Paid'
                            ? 'bg-emerald-100 text-emerald-800'
                            : b.payment_status === 'Processing'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-slate-100 text-slate-500'
                        }`}>
                          {b.payment_status || 'Pending'}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        {b.status === 'Completed' ? (
                          <button
                            onClick={() => onOpenReceipt(b.id)}
                            className="px-2.5 py-1 bg-farmer-50 hover:bg-farmer-100 text-farmer-800 font-semibold rounded-lg border border-farmer-200 flex items-center space-x-1 ml-auto"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Pavti</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => onOpenReschedule(b)}
                            className="text-amber-600 hover:text-amber-800 font-semibold"
                          >
                            Reschedule
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-slate-400">
              You haven't booked any slots yet. Choose a mandi above to reserve your slot!
            </div>
          )}
        </section>
      )}

    </div>
  );
}
