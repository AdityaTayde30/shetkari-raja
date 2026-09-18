import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Search, 
  Filter, 
  Download, 
  RefreshCw, 
  LogOut, 
  Calendar, 
  Scale, 
  IndianRupee, 
  CheckCircle2, 
  Clock, 
  Eye, 
  Trash2, 
  Building2, 
  Phone, 
  User, 
  FileSpreadsheet,
  X,
  ExternalLink,
  ChevronDown,
  Cloud
} from 'lucide-react';
import { getAdminSession, logoutAdmin, AdminProfile } from '../../lib/adminAuth';
import { 
  fetchAppointmentBookings, 
  updateAppointmentBookingStatus, 
  deleteAppointmentBooking,
  AppointmentBookingRecord 
} from '../../lib/supabaseClient';
import { useProcurement } from '../../context/ProcurementContext';
import { useLanguage } from '../../context/LanguageContext';

interface AdminDashboardPageProps {
  onNavigate: (route: string) => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { tokens } = useProcurement();
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [allBookings, setAllBookings] = useState<AppointmentBookingRecord[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [commodityFilter, setCommodityFilter] = useState<string>('ALL');
  const [selectedBooking, setSelectedBooking] = useState<AppointmentBookingRecord | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // Load admin session
  useEffect(() => {
    const session = getAdminSession();
    if (!session) {
      onNavigate('/admin/login');
      return;
    }
    setAdmin(session);
    loadAllBookings();
  }, [onNavigate]);

  const loadAllBookings = async () => {
    setIsSyncing(true);
    try {
      // 1. Fetch remote bookings from Supabase
      const remote = await fetchAppointmentBookings();

      // 2. Also map existing local tokens to the same record shape so nothing is missed
      const localAsRecords: AppointmentBookingRecord[] = tokens.map(t => ({
        id: t.id,
        token_no: t.tokenNo,
        mandi_name: t.mandiName || 'Karnal Mandi Hub',
        crop_year: t.cropYear || '2024-2025',
        marketing_season: t.marketingSeason || 'Kharif',
        farmer_reg_no: t.farmerRegNo,
        farmer_name: t.farmerName,
        farmer_address: t.farmerAddress || '',
        farmer_mobile: t.farmerMobile || '',
        commodity: t.commodity || 'Wheat',
        variety: t.variety || 'Common',
        schedule_date: t.scheduleDate || new Date().toISOString().split('T')[0],
        scheduled_time: t.scheduledTime || '10:00 AM',
        msp_per_qtl: t.payment?.mspPerQtl || 2275,
        status: t.status || 'BOOKED',
        created_at: new Date().toISOString()
      }));

      // Combine, prioritizing remote records with unique token_no
      const map = new Map<string, AppointmentBookingRecord>();
      localAsRecords.forEach(r => map.set(r.token_no, r));
      if (remote && remote.length > 0) {
        remote.forEach(r => map.set(r.token_no, r));
      }

      const combined = Array.from(map.values()).sort((a, b) => {
        return (b.created_at || '').localeCompare(a.created_at || '');
      });

      setAllBookings(combined);
    } catch (err: any) {
      console.error('Error loading bookings:', err);
    } finally {
      setIsSyncing(false);
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logoutAdmin();
    onNavigate('/home');
  };

  const handleStatusChange = async (tokenNo: string, newStatus: string) => {
    // Update local state immediately
    setAllBookings(prev => prev.map(b => b.token_no === tokenNo ? { ...b, status: newStatus } : b));
    if (selectedBooking && selectedBooking.token_no === tokenNo) {
      setSelectedBooking(prev => prev ? { ...prev, status: newStatus } : null);
    }

    // Push update to Supabase
    const res = await updateAppointmentBookingStatus(tokenNo, newStatus);
    setActionMessage(res.message);
    setTimeout(() => setActionMessage(null), 4000);
  };

  const handleDelete = async (tokenNo: string) => {
    if (!window.confirm(`Are you sure you want to delete Token #${tokenNo}?`)) {
      return;
    }

    setAllBookings(prev => prev.filter(b => b.token_no !== tokenNo));
    if (selectedBooking?.token_no === tokenNo) {
      setSelectedBooking(null);
    }

    const res = await deleteAppointmentBooking(tokenNo);
    setActionMessage(res.message);
    setTimeout(() => setActionMessage(null), 4000);
  };

  const exportToCSV = () => {
    if (allBookings.length === 0) {
      alert('No booking records to export.');
      return;
    }

    const headers = [
      'Token No',
      'Farmer Name',
      'Registration No',
      'Mobile',
      'Mandi Hub',
      'Commodity',
      'Variety',
      'Crop Year',
      'Season',
      'Scheduled Date',
      'Time Slot',
      'MSP Per Qtl (Rs)',
      'Status',
      'Created At'
    ];

    const rows = allBookings.map(b => [
      `"${b.token_no}"`,
      `"${b.farmer_name}"`,
      `"${b.farmer_reg_no}"`,
      `"${b.farmer_mobile || ''}"`,
      `"${b.mandi_name || ''}"`,
      `"${b.commodity}"`,
      `"${b.variety || ''}"`,
      `"${b.crop_year || ''}"`,
      `"${b.marketing_season || ''}"`,
      `"${b.schedule_date || ''}"`,
      `"${b.scheduled_time || ''}"`,
      b.msp_per_qtl || 0,
      `"${b.status}"`,
      `"${b.created_at || ''}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ShetkariRaja_Bookings_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter logic
  const filtered = allBookings.filter(b => {
    const matchesSearch = 
      b.token_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.farmer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.farmer_reg_no.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (b.farmer_mobile && b.farmer_mobile.includes(searchTerm)) ||
      (b.mandi_name && b.mandi_name.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;
    const matchesCommodity = commodityFilter === 'ALL' || b.commodity.toLowerCase() === commodityFilter.toLowerCase();

    return matchesSearch && matchesStatus && matchesCommodity;
  });

  // Derived metrics
  const totalBookings = allBookings.length;
  const bookedCount = allBookings.filter(b => b.status === 'BOOKED').length;
  const paidCount = allBookings.filter(b => b.status === 'PAID').length;
  const totalEstimatedValue = allBookings.reduce((acc, b) => acc + (b.msp_per_qtl || 2275) * 5, 0);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PAID':
        return <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px]">{t('paidDbtSettled', 'PAID (DBT SETTLED)')}</span>;
      case 'WEIGHED':
        return <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full font-bold text-[10px]">{t('weighed', 'WEIGHED')}</span>;
      case 'QUALITY_CHECKED':
        return <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded-full font-bold text-[10px]">{t('qualityAccepted', 'QUALITY ACCEPTED')}</span>;
      case 'CANCELLED':
        return <span className="px-2 py-0.5 bg-red-100 text-red-800 rounded-full font-bold text-[10px]">{t('cancelled', 'CANCELLED')}</span>;
      case 'BOOKED':
      default:
        return <span className="px-2 py-0.5 bg-gray-100 text-gray-800 rounded-full font-bold text-[10px]">{t('tokenBooked', 'TOKEN BOOKED')}</span>;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Banner & Profile Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0F623D] to-[#0A4A2D] text-white flex items-center justify-center font-bold text-lg shadow-sm">
            <ShieldCheck className="w-7 h-7 text-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">{t('masterAdminBookingConsole', 'Master Admin Booking Console')}</h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                <Cloud className="w-3 h-3 text-emerald-600" />
                {t('liveSupabaseConnected', 'Live Supabase Connected')}
              </span>
            </div>
            <p className="text-xs text-gray-500">
              {t('loggedInAs', 'Logged in as')}: <strong className="text-gray-800">{admin?.fullName}</strong> ({admin?.email}) • 
              <span className="text-emerald-700 font-semibold ml-1">{t('singleAdminMode', 'Single Administrator Mode')}</span>
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={loadAllBookings}
            disabled={isSyncing}
            className="px-3 py-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors disabled:opacity-50"
            title="Refresh bookings from Supabase"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-emerald-600' : 'text-gray-500'}`} />
            <span>{isSyncing ? 'Syncing...' : t('syncSupabase', 'Sync Supabase')}</span>
          </button>

          <button
            onClick={exportToCSV}
            className="px-3 py-2 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>{t('exportCsv', 'Export CSV')}</span>
          </button>

          <button
            onClick={handleLogout}
            className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5 text-red-600" />
            <span>{t('signOut', 'Sign Out')}</span>
          </button>
        </div>
      </div>

      {/* Action Notification Message */}
      {actionMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs font-semibold text-emerald-900 flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{actionMessage}</span>
        </div>
      )}

      {/* Metrics Summary Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase">{t('totalBookings', 'Total Bookings')}</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">{totalBookings}</span>
            <span className="text-xs text-gray-500">{t('appointments', 'appointments')}</span>
          </div>
          <p className="text-[11px] text-emerald-600 font-medium mt-1">{t('acrossMandis', 'Across all registered mandis')}</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase">{t('activeInProgress', 'Active / In-Progress')}</span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center">
              <Clock className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-amber-600">{bookedCount}</span>
            <span className="text-xs text-gray-500">{t('pendingVerification', 'pending verification')}</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">{t('labWeighmentQueue', 'Lab test & weighment queue')}</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase">{t('completedPaid', 'Completed / Paid')}</span>
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-blue-700">{paidCount}</span>
            <span className="text-xs text-gray-500">{t('dbtDisbursed', 'DBT disbursed')}</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">{t('voucherComplete', 'Voucher generation complete')}</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-500 uppercase">{t('estProcurementValue', 'Est. Procurement Value')}</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#0F623D] flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-xs font-bold text-gray-500">₹</span>
            <span className="text-2xl font-black text-gray-900">{totalEstimatedValue.toLocaleString('en-IN')}</span>
          </div>
          <p className="text-[11px] text-gray-400 mt-1">{t('govtMspCommitment', 'Government MSP commitment')}</p>
        </div>
      </div>

      {/* Main Table Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Filter Controls Bar */}
        <div className="p-4 border-b border-gray-200 bg-gray-50/70 flex flex-wrap items-center justify-between gap-3 text-xs">
          {/* Search */}
          <div className="relative flex-1 min-w-[260px] max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder={t('searchBookingsPlaceholder', 'Search token #, farmer name, reg no, mobile, mandi...')}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="fci-input pl-9"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Status Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-gray-500 font-medium">{t('status', 'Status')}:</span>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="fci-input py-1 text-xs"
              >
                <option value="ALL">{t('allStatuses', 'All Statuses')}</option>
                <option value="BOOKED">BOOKED</option>
                <option value="QUALITY_CHECKED">QUALITY_CHECKED</option>
                <option value="WEIGHED">WEIGHED</option>
                <option value="PAID">PAID</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
            </div>

            {/* Commodity Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-gray-500 font-medium">{t('crop', 'Crop')}:</span>
              <select
                value={commodityFilter}
                onChange={e => setCommodityFilter(e.target.value)}
                className="fci-input py-1 text-xs"
              >
                <option value="ALL">{t('allCommodities', 'All Commodities')}</option>
                <option value="Wheat">{t('Wheat', 'Wheat')}</option>
                <option value="Paddy (Common)">{t('Paddy (Common)', 'Paddy (Common)')}</option>
                <option value="Paddy (Grade A)">{t('Paddy (Grade A)', 'Paddy (Grade A)')}</option>
                <option value="Barley">{t('Barley', 'Barley')}</option>
                <option value="Mustard">{t('Mustard', 'Mustard')}</option>
                <option value="Gram (Chana)">{t('Gram (Chana)', 'Gram (Chana)')}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-[#CFE6D8] text-gray-900 font-bold uppercase text-[11px]">
              <tr>
                <th className="p-3 text-left">{t('tokenNumber', 'Token #')}</th>
                <th className="p-3 text-left">{t('farmerDetails', 'Farmer Details')}</th>
                <th className="p-3 text-left">{t('mandiLocation', 'Mandi Location')}</th>
                <th className="p-3 text-left">{t('commodityVariety', 'Commodity & Variety')}</th>
                <th className="p-3 text-left">{t('scheduleSlot', 'Schedule Slot')}</th>
                <th className="p-3 text-center">{t('mspValue', 'MSP / Value')}</th>
                <th className="p-3 text-center">{t('status', 'Status')}</th>
                <th className="p-3 text-right">{t('adminActions', 'Admin Actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-500">
                    <div className="inline-block w-6 h-6 border-2 border-[#0F623D] border-t-transparent rounded-full animate-spin"></div>
                    <p className="mt-2">{t('loadingBookingsSupabase', 'Loading booking records from Supabase...')}</p>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-gray-500">
                    <p className="font-semibold text-gray-700">{t('noMatchingBookingsFound', 'No matching bookings found.')}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5">{t('clearFiltersHint', 'Try clearing filters or check back after an appointment is submitted.')}</p>
                  </td>
                </tr>
              ) : (
                filtered.map(b => (
                  <tr key={b.token_no} className="hover:bg-[#F2F8F4] transition-colors">
                    <td className="p-3 font-mono font-bold text-emerald-900 text-sm">
                      #{b.token_no}
                    </td>

                    <td className="p-3">
                      <p className="font-semibold text-gray-900">{b.farmer_name}</p>
                      <p className="text-[10px] text-gray-500 font-mono">{t('reg', 'Reg')}: {b.farmer_reg_no}</p>
                      {b.farmer_mobile && (
                        <p className="text-[10px] text-gray-400 flex items-center gap-1">
                          <Phone className="w-2.5 h-2.5" />
                          <span>{b.farmer_mobile}</span>
                        </p>
                      )}
                    </td>

                    <td className="p-3">
                      <p className="font-medium text-gray-800">{b.mandi_name || 'Karnal Mandi'}</p>
                      <p className="text-[10px] text-gray-400">{b.crop_year || '2024-2025'} ({b.marketing_season || 'Kharif'})</p>
                    </td>

                    <td className="p-3">
                      <span className="font-semibold text-gray-900">{t(b.commodity, b.commodity)}</span>
                      <p className="text-[10px] text-gray-500">{b.variety || 'Standard FAQ'}</p>
                    </td>

                    <td className="p-3">
                      <p className="font-medium text-gray-800">{b.schedule_date || 'N/A'}</p>
                      <p className="text-[10px] text-emerald-700 font-semibold">{b.scheduled_time || '10:00 AM'}</p>
                    </td>

                    <td className="p-3 text-center">
                      <span className="font-bold text-gray-900">₹{b.msp_per_qtl || 2275}</span>
                      <p className="text-[10px] text-gray-400">{t('perQuintal', 'per Quintal')}</p>
                    </td>

                    <td className="p-3 text-center">
                      {getStatusBadge(b.status)}
                    </td>

                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* Inspect modal button */}
                        <button
                          onClick={() => setSelectedBooking(b)}
                          className="px-2 py-1 bg-white hover:bg-gray-100 text-gray-700 border border-gray-300 rounded font-semibold text-[11px] flex items-center gap-1 shadow-sm"
                          title="View Full Booking Dossier"
                        >
                          <Eye className="w-3 h-3 text-emerald-700" />
                          <span>{t('view', 'View')}</span>
                        </button>

                        {/* Status update select */}
                        <select
                          value={b.status}
                          onChange={e => handleStatusChange(b.token_no, e.target.value)}
                          className="px-1.5 py-1 bg-white border border-gray-300 rounded text-[11px] font-semibold text-gray-700 hover:border-emerald-500 focus:outline-none cursor-pointer"
                          title="Change Booking Status"
                        >
                          <option value="BOOKED">BOOKED</option>
                          <option value="QUALITY_CHECKED">{t('acceptQuality', 'ACCEPT QUALITY')}</option>
                          <option value="WEIGHED">WEIGHED</option>
                          <option value="PAID">PAID</option>
                          <option value="CANCELLED">{t('cancel', 'CANCEL')}</option>
                        </select>

                        {/* Delete button */}
                        <button
                          onClick={() => handleDelete(b.token_no)}
                          className="p-1 hover:bg-red-50 text-red-600 rounded transition-colors"
                          title="Delete Booking"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info bar */}
        <div className="p-3 bg-gray-50 border-t border-gray-200 text-[11px] text-gray-500 flex items-center justify-between">
          <span>{t('showing', 'Showing')} {filtered.length} {t('of', 'of')} {allBookings.length} {t('totalAppointments', 'total appointments')}</span>
          <span className="font-mono text-emerald-800">Supabase Table: appointment_bookings</span>
        </div>
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-gray-300 max-w-lg w-full overflow-hidden animate-scaleIn">
            <div className="bg-[#0F623D] text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-300" />
                <h3 className="font-bold text-sm">{t('appointmentDossier', 'Appointment Dossier')} #{selectedBooking.token_no}</h3>
              </div>
              <button 
                onClick={() => setSelectedBooking(null)}
                className="text-white/80 hover:text-white p-1 rounded hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              {/* Farmer Info */}
              <div className="bg-emerald-50/60 p-3.5 rounded-lg border border-emerald-200/80">
                <h4 className="font-bold text-emerald-900 uppercase text-[11px] mb-2 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-700" />
                  {t('farmerProfile', 'Farmer Profile')}
                </h4>
                <div className="grid grid-cols-2 gap-2 text-gray-800">
                  <div>
                    <span className="text-gray-500 block text-[10px]">{t('farmerName', 'Farmer Name')}</span>
                    <strong className="text-sm">{selectedBooking.farmer_name}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[10px]">{t('farmerRegNo', 'Registration Number')}</span>
                    <strong className="font-mono">{selectedBooking.farmer_reg_no}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[10px]">{t('mobileNumber', 'Mobile Number')}</span>
                    <span>{selectedBooking.farmer_mobile || 'Not recorded'}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-[10px]">{t('address', 'Address')}</span>
                    <span>{selectedBooking.farmer_address || 'Karnal, Haryana'}</span>
                  </div>
                </div>
              </div>

              {/* Commodity & Schedule */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-500 block text-[10px]">{t('commodity', 'Commodity')}</span>
                  <strong className="text-gray-900 text-sm">{t(selectedBooking.commodity, selectedBooking.commodity)}</strong>
                  <span className="text-gray-400 block text-[10px] mt-1">{t('variety', 'Variety')}: {selectedBooking.variety || 'Common'}</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-500 block text-[10px]">{t('mspRate', 'MSP Rate')}</span>
                  <strong className="text-[#0F623D] text-sm">₹{selectedBooking.msp_per_qtl || 2275} / {t('perQuintal', 'Qtl')}</strong>
                  <span className="text-gray-400 block text-[10px] mt-1">{t('officialNotification', 'Official CCEA Notification')}</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-500 block text-[10px]">{t('mandiHub', 'Mandi Hub')}</span>
                  <strong className="text-gray-900">{selectedBooking.mandi_name || 'Karnal Mandi Hub'}</strong>
                  <span className="text-gray-400 block text-[10px] mt-1">{t('cropYear', 'Year')}: {selectedBooking.crop_year || '2024-2025'}</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                  <span className="text-gray-500 block text-[10px]">{t('scheduledSlot', 'Scheduled Slot')}</span>
                  <strong className="text-emerald-900">{selectedBooking.schedule_date}</strong>
                  <span className="text-gray-500 block text-[10px] mt-1">{t('time', 'Time')}: {selectedBooking.scheduled_time}</span>
                </div>
              </div>

              {/* Current Status Control */}
              <div className="pt-2 border-t border-gray-200 flex items-center justify-between">
                <div>
                  <span className="text-gray-500 text-[10px] block">{t('currentStatus', 'Current Status')}</span>
                  {getStatusBadge(selectedBooking.status)}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-[11px]">{t('update', 'Update')}:</span>
                  <select
                    value={selectedBooking.status}
                    onChange={e => handleStatusChange(selectedBooking.token_no, e.target.value)}
                    className="fci-input py-1 text-xs"
                  >
                    <option value="BOOKED">BOOKED</option>
                    <option value="QUALITY_CHECKED">QUALITY_CHECKED</option>
                    <option value="WEIGHED">WEIGHED</option>
                    <option value="PAID">PAID</option>
                    <option value="CANCELLED">CANCELLED</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex items-center justify-end">
              <button
                onClick={() => setSelectedBooking(null)}
                className="fci-btn-primary py-1.5 px-4 text-xs"
              >
                {t('closeDossier', 'Close Dossier')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
