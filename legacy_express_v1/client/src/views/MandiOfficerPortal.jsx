import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Users, 
  Clock, 
  Scale, 
  DollarSign, 
  CheckCircle2, 
  AlertTriangle, 
  Megaphone, 
  Settings, 
  Search, 
  FileText, 
  CreditCard, 
  X,
  ArrowRight,
  ShieldCheck,
  Filter,
  Database
} from 'lucide-react';
import { translations } from '../translations';

export default function MandiOfficerPortal({
  officer,
  mandis,
  lang,
  onOpenReceipt,
  wsMessage,
  onAnnounceToken
}) {
  const t = translations[lang] || translations.en;

  const [selectedMandiId, setSelectedMandiId] = useState(officer?.mandi_id || 1);
  const [stats, setStats] = useState(null);
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Mandi Capacity Configuration State
  const [showCapacitySettings, setShowCapacitySettings] = useState(false);
  const [dailyCapacity, setDailyCapacity] = useState(80);
  const [slotsPerHour, setSlotsPerHour] = useState(15);
  const [operatingHours, setOperatingHours] = useState('08:00 AM - 05:00 PM');
  const [savingCapacity, setSavingCapacity] = useState(false);

  // Procurement Entry Modal State
  const [activeProcurementBooking, setActiveProcurementBooking] = useState(null);
  const [grossWeight, setGrossWeight] = useState('');
  const [tareWeight, setTareWeight] = useState('');
  const [qualityGrade, setQualityGrade] = useState('FAQ Grade A');
  const [moisturePct, setMoisturePct] = useState('11.5');
  const [ratePerQuintal, setRatePerQuintal] = useState('4920');
  const [deductions, setDeductions] = useState('300');
  const [submittingProc, setSubmittingProc] = useState(false);

  // Payment Modal State
  const [activePaymentBooking, setActivePaymentBooking] = useState(null);
  const [paymentStatus, setPaymentStatus] = useState('Paid');
  const [utrNumber, setUtrNumber] = useState('');
  const [submittingPayment, setSubmittingPayment] = useState(false);

  // Agmarknet XML Bulk Sync State
  const [showAgmarknetSync, setShowAgmarknetSync] = useState(false);
  const [syncApiKey, setSyncApiKey] = useState('579b464db66ec23bdd000001cdd3946e44ce4aad7209ff7b23ac571b');
  const [syncFormat, setSyncFormat] = useState('xml');
  const [syncOffset, setSyncOffset] = useState('100');
  const [syncLimit, setSyncLimit] = useState('1000');
  const [syncResult, setSyncResult] = useState(null);
  const [syncing, setSyncing] = useState(false);

  const handleAgmarknetSync = async (e) => {
    e.preventDefault();
    setSyncing(true);
    setSyncResult(null);
    try {
      const res = await fetch('/api/prices/sync-bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apiKey: syncApiKey,
          format: syncFormat,
          offset: syncOffset,
          limit: syncLimit
        })
      });
      const data = await res.json();
      setSyncResult(data);
    } catch (err) {
      setSyncResult({ success: false, error: err.message });
    } finally {
      setSyncing(false);
    }
  };

  // Load data initially and on changes
  useEffect(() => {
    loadMandiData();
  }, [selectedMandiId, wsMessage]);

  const loadMandiData = async () => {
    setLoading(true);
    try {
      // 1. Fetch Stats
      const statsRes = await fetch(`/api/officer/stats/${selectedMandiId}`);
      const statsData = await statsRes.json();
      if (statsData.success) {
        setStats(statsData.stats);
      }

      // 2. Fetch Queue
      const queueRes = await fetch(`/api/queue/mandi/${selectedMandiId}`);
      const queueData = await queueRes.json();
      if (queueData.success) {
        setQueue(queueData.queue || []);
        if (queueData.mandi) {
          setDailyCapacity(queueData.mandi.daily_capacity);
          setSlotsPerHour(queueData.mandi.slots_per_hour);
          setOperatingHours(queueData.mandi.operating_hours);
        }
      }
    } catch (err) {
      console.error('Failed to load mandi data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Call Next Token in Line
  const handleCallNext = async () => {
    try {
      const res = await fetch('/api/officer/call-next', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mandi_id: selectedMandiId })
      });
      const data = await res.json();
      if (data.success) {
        loadMandiData();
        if (onAnnounceToken && data.announcement) {
          onAnnounceToken(data.announcement);
        }
      } else {
        alert(data.message || 'No waiting farmers in queue');
      }
    } catch (err) {
      alert('Error calling next token: ' + err.message);
    }
  };

  // Mark status (Arrived, No-show)
  const handleUpdateStatus = async (bookingId, status) => {
    try {
      const res = await fetch(`/api/officer/booking/${bookingId}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      const data = await res.json();
      if (data.success) {
        loadMandiData();
      }
    } catch (err) {
      console.error('Status update failed:', err);
    }
  };

  // Save Capacity Settings
  const handleSaveCapacity = async (e) => {
    e.preventDefault();
    setSavingCapacity(true);
    try {
      const res = await fetch(`/api/mandis/${selectedMandiId}/capacity`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          daily_capacity: parseInt(dailyCapacity),
          slots_per_hour: parseInt(slotsPerHour),
          operating_hours: operatingHours
        })
      });
      const data = await res.json();
      setSavingCapacity(false);
      if (data.success) {
        setShowCapacitySettings(false);
        loadMandiData();
      }
    } catch (err) {
      setSavingCapacity(false);
      alert('Failed to update capacity: ' + err.message);
    }
  };

  // Open Procurement Modal
  const handleOpenProcurement = (b) => {
    setActiveProcurementBooking(b);
    setGrossWeight(String(Math.round((b.estimated_qty || 25) * 100 + 400))); // auto realistic gross
    setTareWeight('400');
    setQualityGrade('FAQ Grade A');
    setMoisturePct('11.5');
    setRatePerQuintal('4920');
    setDeductions('250');
  };

  // Submit Procurement Form
  const handleSubmitProcurement = async (e) => {
    e.preventDefault();
    if (!activeProcurementBooking) return;
    setSubmittingProc(true);

    try {
      const res = await fetch('/api/officer/procurement', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          booking_id: activeProcurementBooking.id,
          gross_weight_kg: parseFloat(grossWeight),
          tare_weight_kg: parseFloat(tareWeight),
          moisture_pct: parseFloat(moisturePct),
          quality_grade: qualityGrade,
          rate_per_quintal: parseFloat(ratePerQuintal),
          deductions: parseFloat(deductions),
          officer_name: officer?.name || 'Vinod Shinde'
        })
      });

      const data = await res.json();
      setSubmittingProc(false);
      if (data.success) {
        setActiveProcurementBooking(null);
        loadMandiData();
      } else {
        alert(data.message || 'Failed to record procurement');
      }
    } catch (err) {
      setSubmittingProc(false);
      alert('Error recording procurement: ' + err.message);
    }
  };

  // Open Payment Modal
  const handleOpenPayment = (b) => {
    setActivePaymentBooking(b);
    setPaymentStatus('Paid');
    setUtrNumber(`SBIN${Math.floor(100000000 + Math.random() * 900000000)}`);
  };

  // Submit Payment Update
  const handleSubmitPayment = async (e) => {
    e.preventDefault();
    if (!activePaymentBooking) return;
    setSubmittingPayment(true);

    try {
      const res = await fetch('/api/officer/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          booking_id: activePaymentBooking.id,
          status: paymentStatus,
          utr_number: utrNumber
        })
      });

      const data = await res.json();
      setSubmittingPayment(false);
      if (data.success) {
        setActivePaymentBooking(null);
        loadMandiData();
      } else {
        alert(data.message || 'Payment update failed');
      }
    } catch (err) {
      setSubmittingPayment(false);
      alert('Error updating payment: ' + err.message);
    }
  };

  // Calculations for procurement modal
  const grossVal = parseFloat(grossWeight) || 0;
  const tareVal = parseFloat(tareWeight) || 0;
  const netKg = Math.max(0, grossVal - tareVal);
  const netQtl = parseFloat((netKg / 100).toFixed(2));
  const rateVal = parseFloat(ratePerQuintal) || 0;
  const grossAmt = Math.round(netQtl * rateVal);
  const dedVal = parseFloat(deductions) || 0;
  const netPay = Math.max(0, grossAmt - dedVal);

  // Filtered Queue
  const filteredQueue = queue.filter(b => {
    const matchesFilter = statusFilter === 'ALL' ? true : b.status === statusFilter;
    const matchesSearch = searchQuery === '' 
      ? true 
      : b.token_no.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.farmer_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.vehicle_no?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8 pb-16">
      
      {/* 1. Header Bar: Mandi Selector & Capacity Control */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-amber-600 text-white flex items-center justify-center text-2xl shadow-md shadow-amber-600/20">
            🏛️
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-lg text-slate-900 font-['Mukta']">
                {lang === 'mr' ? 'मंडी अधिकारी नियंत्रण कक्ष' : 'APMC Mandi Operations Terminal'}
              </span>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-md">
                Live Gate
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Officer: <strong>{officer?.name || 'Vinod Shinde'}</strong> ({officer?.designation || 'Senior Procurement Officer'})
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Mandi Dropdown */}
          <select
            value={selectedMandiId}
            onChange={(e) => setSelectedMandiId(Number(e.target.value))}
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-slate-50 text-slate-800 focus:ring-2 focus:ring-amber-500"
          >
            {mandis?.map((m) => (
              <option key={m.id} value={m.id}>{m.name}</option>
            ))}
          </select>

          {/* Agmarknet XML Sync Button */}
          <button
            onClick={() => setShowAgmarknetSync(true)}
            className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition-colors"
            title="Agmarknet data.gov.in XML Bulk Sync"
          >
            <Database className="w-3.5 h-3.5 text-emerald-600" />
            <span className="hidden md:inline">Agmarknet XML</span>
          </button>

          {/* Capacity Settings Button */}
          <button
            onClick={() => setShowCapacitySettings(true)}
            className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors"
            title="Configure Daily Capacity & Slots"
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Big Call Next Button */}
          <button
            onClick={handleCallNext}
            className="px-4 py-2.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold rounded-xl shadow-md shadow-amber-600/20 text-xs sm:text-sm flex items-center space-x-2 transition-transform active:scale-95"
          >
            <Megaphone className="w-4 h-4" />
            <span>{t.callNext}</span>
          </button>
        </div>
      </div>

      {/* 2. KPI Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: t.todayBookings, value: stats?.totalBookings || 0, icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Gate Arrived', value: stats?.arrived || 0, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'In Weighment', value: stats?.inProgress || 0, icon: Scale, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Completed', value: stats?.completed || 0, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: t.procuredToday, value: `${stats?.totalQuintals || 0} Qtl`, icon: Scale, color: 'text-teal-600', bg: 'bg-teal-50' },
          { label: 'Disbursed (₹)', value: `₹${((stats?.totalDisbursed || 0) / 100000).toFixed(1)}L`, icon: DollarSign, color: 'text-emerald-700', bg: 'bg-emerald-50' }
        ].map((item, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-2">
            <div className={`w-8 h-8 rounded-lg ${item.bg} ${item.color} flex items-center justify-center`}>
              <item.icon className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400 font-semibold uppercase">{item.label}</p>
              <p className="text-xl font-extrabold text-slate-900 mt-0.5">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Live Token Queue Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        
        {/* Table Controls Header */}
        <div className="p-5 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base font-['Mukta'] flex items-center space-x-2">
              <span>{lang === 'mr' ? 'थेट टोकन यादी व वजन काटा व्यवस्थापन' : 'Live Token Queue & Weighbridge Operations'}</span>
              <span className="text-xs bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                {filteredQueue.length} Farmers
              </span>
            </h3>
            <p className="text-xs text-slate-500">
              Manage arrivals, weighments, grades, and direct bank transfers
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search token, name, vehicle..."
                className="pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-amber-500 w-44 sm:w-56"
              />
            </div>

            {/* Status Filter Tabs */}
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
              {['ALL', 'Booked', 'Arrived', 'In Progress', 'Completed'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setStatusFilter(tab)}
                  className={`px-2.5 py-1 rounded-lg font-semibold transition-all ${
                    statusFilter === tab ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Queue Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="p-3">Q#</th>
                <th className="p-3">Token No</th>
                <th className="p-3">Farmer & Phone</th>
                <th className="p-3">Commodity</th>
                <th className="p-3">Slot Window</th>
                <th className="p-3">Vehicle</th>
                <th className="p-3">Status</th>
                <th className="p-3">Procured (Qtl)</th>
                <th className="p-3">Payment</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={10} className="p-8 text-center text-slate-400">
                    Loading queue entries...
                  </td>
                </tr>
              ) : filteredQueue.length > 0 ? (
                filteredQueue.map((b) => (
                  <tr 
                    key={b.id} 
                    className={`transition-colors ${
                      b.status === 'In Progress' ? 'bg-amber-50/60' : 'hover:bg-slate-50/80'
                    }`}
                  >
                    <td className="p-3 font-mono font-bold text-slate-400">#{b.queue_number}</td>
                    <td className="p-3 font-mono font-bold text-slate-900">{b.token_no}</td>
                    <td className="p-3">
                      <p className="font-bold text-slate-900 font-['Mukta'] text-sm">{b.farmer_name}</p>
                      <p className="text-[11px] text-slate-500 font-mono">+91 {b.farmer_phone}</p>
                    </td>
                    <td className="p-3">
                      <span className="font-semibold text-slate-800">
                        {lang === 'mr' ? b.crop_name_mr : b.crop_name}
                      </span>
                      <span className="block text-[10px] text-slate-400">Est: {b.estimated_qty} Qtl</span>
                    </td>
                    <td className="p-3 text-slate-600 font-medium">
                      {b.time_window?.split(' - ')[0]}
                    </td>
                    <td className="p-3 font-mono text-slate-700">
                      {b.vehicle_no || 'Tractor'}
                    </td>
                    <td className="p-3">
                      <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        b.status === 'Completed'
                          ? 'bg-emerald-100 text-emerald-800'
                          : b.status === 'In Progress'
                          ? 'bg-amber-100 text-amber-800 animate-pulse border border-amber-300'
                          : b.status === 'Arrived'
                          ? 'bg-blue-100 text-blue-800'
                          : b.status === 'No-show'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                    <td className="p-3 font-mono font-bold text-slate-800">
                      {b.net_weight_quintals ? `${b.net_weight_quintals} Qtl` : '—'}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                        b.payment_status === 'Paid'
                          ? 'bg-emerald-100 text-emerald-800'
                          : b.payment_status === 'Processing'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-slate-100 text-slate-400'
                      }`}>
                        {b.payment_status || 'Pending'}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end space-x-1.5">
                        
                        {/* If Booked: Mark Arrived */}
                        {b.status === 'Booked' && (
                          <button
                            onClick={() => handleUpdateStatus(b.id, 'Arrived')}
                            className="px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-lg font-semibold"
                          >
                            Mark Arrived
                          </button>
                        )}

                        {/* If Arrived or In Progress: Enter Procurement */}
                        {(b.status === 'Arrived' || b.status === 'In Progress') && (
                          <button
                            onClick={() => handleOpenProcurement(b)}
                            className="px-2.5 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-bold shadow-2xs flex items-center space-x-1"
                          >
                            <Scale className="w-3.5 h-3.5" />
                            <span>Procure (वजन)</span>
                          </button>
                        )}

                        {/* If Completed: View Pavti & Manage Payment */}
                        {b.status === 'Completed' && (
                          <>
                            <button
                              onClick={() => handleOpenPayment(b)}
                              className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg font-semibold"
                            >
                              DBT Pay
                            </button>
                            <button
                              onClick={() => onOpenReceipt(b.id)}
                              className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold flex items-center space-x-1"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span>Pavti</span>
                            </button>
                          </>
                        )}

                        {/* Mark No-Show Option for Booked */}
                        {b.status === 'Booked' && (
                          <button
                            onClick={() => handleUpdateStatus(b.id, 'No-show')}
                            className="p-1 text-slate-400 hover:text-rose-600 rounded-md"
                            title="Mark No-Show"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}

                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={10} className="p-8 text-center text-slate-400">
                    No bookings found for the selected filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>

      {/* 4. Capacity Settings Modal */}
      {showCapacitySettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Settings className="w-5 h-5 text-amber-400" />
                <h3 className="font-bold text-sm">Mandi Capacity & Slot Rules</h3>
              </div>
              <button onClick={() => setShowCapacitySettings(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveCapacity} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Daily Slot Capacity (Max Farmers/Day)
                </label>
                <input
                  type="number"
                  value={dailyCapacity}
                  onChange={(e) => setDailyCapacity(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Slots Per Hour Window
                </label>
                <input
                  type="number"
                  value={slotsPerHour}
                  onChange={(e) => setSlotsPerHour(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Operating Hours
                </label>
                <input
                  type="text"
                  value={operatingHours}
                  onChange={(e) => setOperatingHours(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  required
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={savingCapacity}
                  className="w-full py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs sm:text-sm"
                >
                  {savingCapacity ? 'Saving...' : 'Save Mandi Capacity'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Procurement Entry Modal */}
      {activeProcurementBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="p-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-base font-['Mukta']">
                  {lang === 'mr' ? 'शेतमाल खरेदी नोंदणी व वजन पावती' : 'Record Procurement & Weighment Slip'}
                </h3>
                <p className="text-xs text-amber-100">
                  Token: {activeProcurementBooking.token_no} • {activeProcurementBooking.farmer_name}
                </p>
              </div>
              <button onClick={() => setActiveProcurementBooking(null)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitProcurement} className="p-6 space-y-4">
              
              {/* Weights: Gross & Tare */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Gross Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={grossWeight}
                    onChange={(e) => setGrossWeight(e.target.value)}
                    placeholder="e.g. 3400"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Tare / Vehicle Wt. (kg)
                  </label>
                  <input
                    type="number"
                    value={tareWeight}
                    onChange={(e) => setTareWeight(e.target.value)}
                    placeholder="e.g. 400"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold"
                    required
                  />
                </div>
              </div>

              {/* Calculated Net Weight */}
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-emerald-800">Calculated Net Weight</span>
                  <p className="text-xl font-black text-emerald-900 font-mono">{netQtl} Quintals</p>
                </div>
                <span className="text-xs font-semibold text-emerald-700 font-mono">({netKg} kg)</span>
              </div>

              {/* Quality Grade & Moisture % */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Quality Grade
                  </label>
                  <select
                    value={qualityGrade}
                    onChange={(e) => setQualityGrade(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold"
                  >
                    <option value="FAQ Grade A">FAQ Grade A (Super)</option>
                    <option value="FAQ Grade B">FAQ Grade B (Standard)</option>
                    <option value="Grade C">Grade C (Fair)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Moisture Content (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={moisturePct}
                    onChange={(e) => setMoisturePct(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                    required
                  />
                </div>
              </div>

              {/* Rate & Deductions */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Rate (₹ / Quintal)
                  </label>
                  <input
                    type="number"
                    value={ratePerQuintal}
                    onChange={(e) => setRatePerQuintal(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Deductions (₹)
                  </label>
                  <input
                    type="number"
                    value={deductions}
                    onChange={(e) => setDeductions(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono"
                  />
                </div>
              </div>

              {/* Total Summary */}
              <div className="p-4 bg-slate-900 text-white rounded-xl flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Total Net Payable Amount</span>
                  <p className="text-2xl font-black font-mono text-emerald-400">
                    ₹{netPay.toLocaleString('en-IN')}
                  </p>
                </div>
                <div className="text-right text-[11px] text-slate-400">
                  <p>Gross: ₹{grossAmt.toLocaleString('en-IN')}</p>
                  <p>Cess/Ded: -₹{dedVal}</p>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submittingProc || netQtl <= 0}
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-md text-sm transition-all"
              >
                {submittingProc ? 'Generating Procurement Slip...' : 'Record Procurement & Dispatch SMS'}
              </button>

            </form>
          </div>
        </div>
      )}

      {/* 6. Payment Status Modal */}
      {activePaymentBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
            <div className="p-5 bg-emerald-800 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm">Update Farmer DBT Payment</h3>
                <p className="text-xs text-emerald-200">Token: {activePaymentBooking.token_no}</p>
              </div>
              <button onClick={() => setActivePaymentBooking(null)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitPayment} className="p-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Payment Status
                </label>
                <select
                  value={paymentStatus}
                  onChange={(e) => setPaymentStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                >
                  <option value="Paid">Paid (Credited via DBT)</option>
                  <option value="Processing">Processing with Bank</option>
                  <option value="Pending">Pending Clearance</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Bank UTR / Transaction Reference No.
                </label>
                <input
                  type="text"
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  placeholder="e.g. SBIN002938475"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-xs sm:text-sm"
                  required
                />
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600">
                A confirmation SMS will be automatically dispatched to the farmer once marked as Paid.
              </div>

              <button
                type="submit"
                disabled={submittingPayment}
                className="w-full py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md"
              >
                {submittingPayment ? 'Updating...' : 'Confirm DBT Payment Update'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 7. Agmarknet XML Bulk Sync & API Explorer Modal */}
      {showAgmarknetSync && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
            <div className="p-5 bg-gradient-to-r from-emerald-800 to-teal-800 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-white/10 rounded-xl">
                  <Database className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <h3 className="font-bold text-base">Agmarknet data.gov.in Live XML Sync</h3>
                  <p className="text-xs text-emerald-100">Direct query with format=xml & limit=1000</p>
                </div>
              </div>
              <button onClick={() => setShowAgmarknetSync(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAgmarknetSync} className="p-6 space-y-4">
              
              {/* API Key */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  data.gov.in API Key
                </label>
                <input
                  type="text"
                  value={syncApiKey}
                  onChange={(e) => setSyncApiKey(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-xs text-slate-800"
                  required
                />
              </div>

              {/* Format, Offset, Limit */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Format
                  </label>
                  <select
                    value={syncFormat}
                    onChange={(e) => setSyncFormat(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold font-mono"
                  >
                    <option value="xml">XML (format=xml)</option>
                    <option value="json">JSON (format=json)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Offset
                  </label>
                  <input
                    type="text"
                    value={syncOffset}
                    onChange={(e) => setSyncOffset(e.target.value)}
                    placeholder="100"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Limit
                  </label>
                  <input
                    type="text"
                    value={syncLimit}
                    onChange={(e) => setSyncLimit(e.target.value)}
                    placeholder="1000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-xs font-bold"
                  />
                </div>
              </div>

              {/* Info note */}
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 leading-relaxed space-y-1">
                <p className="font-bold flex items-center space-x-1">
                  <span>💡 Note on data.gov.in Elasticsearch indexing:</span>
                </p>
                <p className="text-[11px]">
                  data.gov.in allows queries up to <code>limit=1000</code> with <code>offset + limit &le; 10,000</code>. If an offset above 10,000 is requested (e.g. 10,000,000), safe auto-clamping ensures clean execution without 500 error.
                </p>
              </div>

              {/* Action Button */}
              <button
                type="submit"
                disabled={syncing}
                className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white font-bold rounded-xl text-xs sm:text-sm shadow-md flex items-center justify-center space-x-2 transition-all"
              >
                {syncing ? (
                  <span>Fetching & Parsing XML from data.gov.in...</span>
                ) : (
                  <>
                    <Database className="w-4 h-4" />
                    <span>Fetch & Cache Live XML Records ({syncLimit} Records)</span>
                  </>
                )}
              </button>

              {/* Live Sync Result Display */}
              {syncResult && (
                <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
                  {syncResult.success ? (
                    <>
                      <div className="flex items-center justify-between text-emerald-800 font-bold">
                        <span className="flex items-center space-x-1">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Successfully fetched & cached {syncResult.allCount || syncResult.count} records!</span>
                        </span>
                        <span>Total in Registry: {syncResult.total}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 font-mono break-all">
                        <strong>Request URL:</strong> {syncResult.requestUrl}
                      </p>
                      {syncResult.rawXmlSnippet && (
                        <div className="mt-2">
                          <p className="font-bold text-slate-700 text-[10px] uppercase">Raw XML Snippet from data.gov.in:</p>
                          <pre className="p-2.5 bg-slate-900 text-emerald-400 rounded-lg text-[10px] font-mono overflow-x-auto max-h-36">
                            {syncResult.rawXmlSnippet}
                          </pre>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-rose-700 space-y-1">
                      <p className="font-bold">Error: {syncResult.error}</p>
                      <p className="text-[10px] text-slate-500 font-mono break-all">{syncResult.requestUrl}</p>
                    </div>
                  )}
                </div>
              )}

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
