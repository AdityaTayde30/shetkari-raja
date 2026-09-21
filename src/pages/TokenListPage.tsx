import React, { useState, useEffect } from 'react';
import { useProcurement } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';
import { Search, PlusCircle, CheckCircle, Scale, CreditCard, RefreshCw, Database, Cloud, Radio } from 'lucide-react';
import { FarmerPaymentSlipModal } from '../components/slips/FarmerPaymentSlipModal';
import { MandiToken } from '../types';
import { fetchAppointmentBookings } from '../lib/supabaseClient';

export const TokenListPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { tokens, bookToken } = useProcurement();
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSlipToken, setSelectedSlipToken] = useState<MandiToken | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const handleSyncSupabase = async () => {
    setIsSyncing(true);
    setSyncMessage(null);
    try {
      const records = await fetchAppointmentBookings();
      if (records && records.length > 0) {
        let addedCount = 0;
        const existingNos = new Set(tokens.map(t => t.tokenNo));
        records.forEach(rec => {
          if (!existingNos.has(rec.token_no)) {
            bookToken({
              tokenNo: rec.token_no,
              mandiName: rec.mandi_name || 'Karnal Mandi Hub',
              cropYear: rec.crop_year || '2024-2025',
              marketingSeason: rec.marketing_season || 'Kharif',
              farmerRegNo: rec.farmer_reg_no || 'F-REG',
              farmerName: rec.farmer_name,
              farmerAddress: rec.farmer_address || '',
              farmerMobile: rec.farmer_mobile || '',
              commodity: rec.commodity || 'Wheat',
              variety: rec.variety || 'Common',
              scheduleDate: rec.schedule_date || new Date().toISOString().split('T')[0],
              scheduledTime: rec.scheduled_time || '10:00 AM'
            });
            addedCount++;
          }
        });
        setSyncMessage(
          addedCount > 0
            ? `Synced ${addedCount} new appointment(s) from Supabase Cloud!`
            : `All ${records.length} cloud records already synchronized.`
        );
      } else {
        setSyncMessage('Supabase connected: 0 remote appointments found yet.');
      }
    } catch (err: any) {
      setSyncMessage(`Sync failed: ${err.message}`);
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSyncMessage(null), 5000);
    }
  };

  const filtered = tokens.filter(t => 
    t.tokenNo.includes(searchTerm) || 
    t.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.farmerRegNo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'PAID':
        return <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px]">PAID (DBT SETTLED)</span>;
      case 'WEIGHED':
        return <span className="px-2.5 py-0.5 bg-blue-100 text-blue-800 rounded-full font-bold text-[10px]">WEIGHMENT DONE</span>;
      case 'QUALITY_CHECKED':
        return <span className="px-2.5 py-0.5 bg-amber-100 text-amber-800 rounded-full font-bold text-[10px]">QUALITY ACCEPTED</span>;
      case 'BOOKED':
      default:
        return <span className="px-2.5 py-0.5 bg-gray-100 text-gray-800 rounded-full font-bold text-[10px]">TOKEN BOOKED</span>;
    }
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('tokenList', 'Token Management List')}</h1>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Cloud className="w-3 h-3 text-emerald-600" />
              Supabase Connected
            </span>
          </div>
          <p className="text-xs text-gray-500">{t('tokenListSubtitle', 'Mandi Procurement Schedule & Farmer Verification Queue')}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSyncSupabase}
            disabled={isSyncing}
            className="px-3 py-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-md font-semibold text-xs flex items-center gap-1.5 shadow-sm transition-colors disabled:opacity-50"
            title="Fetch and sync records from Supabase backend"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin text-emerald-600' : 'text-gray-500'}`} />
            <span>{isSyncing ? t('syncing', 'Syncing...') : t('syncFromCloud', 'Sync from Supabase')}</span>
          </button>
          <button
            onClick={() => onNavigate('/mandiProcurement/tokenBooking')}
            className="fci-btn-primary flex items-center gap-1.5"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{t('bookNewToken', 'Book New Token')}</span>
          </button>
        </div>
      </div>

      {syncMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-md text-xs font-semibold text-emerald-800 flex items-center gap-2 animate-fadeIn">
          <Database className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>{syncMessage}</span>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 space-y-4 w-full max-w-full overflow-hidden">
        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder={t('searchTokenPlaceholder', 'Search token #, farmer name, reg no...')}
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="fci-input pl-9"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto border border-gray-200 rounded w-full max-w-full">
          <table className="w-full text-xs">
            <thead className="bg-[#CFE6D8] text-gray-900 font-bold uppercase">
              <tr>
                <th className="p-3 text-left">{t('tokenNo', 'Token #')}</th>
                <th className="p-3 text-left">{t('farmerName', 'Farmer Name')}</th>
                <th className="p-3 text-left">{t('regNo', 'Reg No')}</th>
                <th className="p-3 text-left">{t('commodity', 'Commodity')}</th>
                <th className="p-3 text-center">{t('bagsQtls', 'Bags / Qtls')}</th>
                <th className="p-3 text-center">{t('status', 'Status')}</th>
                <th className="p-3 text-right">{t('actions', 'Actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filtered.map(tok => (
                <tr key={tok.id} className="hover:bg-[#F2F8F4]">
                  <td className="p-3 font-bold text-emerald-900 text-sm">#{tok.tokenNo}</td>
                  <td className="p-3">
                    <p className="font-semibold text-gray-900">{tok.farmerName}</p>
                    <p className="text-[10px] text-gray-400">{tok.farmerMobile}</p>
                  </td>
                  <td className="p-3 font-mono text-gray-600">{tok.farmerRegNo}</td>
                  <td className="p-3">
                    <p className="font-medium text-gray-800">{tok.commodity}</p>
                    <p className="text-[10px] text-gray-400">{tok.cropYear} ({tok.marketingSeason})</p>
                  </td>
                  <td className="p-3 text-center">
                    <span className="font-bold text-gray-800">{tok.weighment?.noOfBags || 10}</span> {t('bags', 'Bags')}
                    <p className="text-[10px] text-emerald-700 font-semibold">{tok.weighment?.quantityQtls || 5} {t('qtls', 'Qtls')}</p>
                  </td>
                  <td className="p-3 text-center">{getStatusBadge(tok.status)}</td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-1.5 flex-wrap">
                      <button
                        onClick={() => onNavigate('/mandiProcurement/liveQueue')}
                        className="px-2 py-1 bg-red-50 hover:bg-red-100 text-red-700 rounded font-bold text-[10px] flex items-center gap-1 border border-red-200"
                        title="थेट रांग स्थिती तपासा"
                      >
                        <Radio className="w-2.5 h-2.5 text-red-600 animate-pulse" />
                        <span>रांग</span>
                      </button>

                      <button
                        onClick={() => onNavigate('/mandiProcurement/paymentStatus')}
                        className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-[#0F623D] rounded font-bold text-[10px] flex items-center gap-1 border border-emerald-200"
                        title="पेमेंट स्थिती व जमा पावती"
                      >
                        <CreditCard className="w-2.5 h-2.5 text-[#0F623D]" />
                        <span>पेमेंट</span>
                      </button>

                      {tok.status === 'BOOKED' && (
                        <button
                          onClick={() => onNavigate('/mandiProcurement/qualityCheck')}
                          className="px-2 py-1 bg-amber-50 hover:bg-amber-100 text-amber-800 rounded font-semibold text-[11px] flex items-center gap-1"
                        >
                          <CheckCircle className="w-3 h-3" /> {t('quality', 'Quality')}
                        </button>
                      )}
                      {tok.status === 'QUALITY_CHECKED' && (
                        <button
                          onClick={() => onNavigate('/mandiProcurement/updateWeighment')}
                          className="px-2 py-1 bg-blue-50 hover:bg-blue-100 text-blue-800 rounded font-semibold text-[11px] flex items-center gap-1"
                        >
                          <Scale className="w-3 h-3" /> {t('weigh', 'Weigh')}
                        </button>
                      )}
                      {tok.status === 'WEIGHED' && (
                        <button
                          onClick={() => onNavigate('/mandiProcurement/paymentDetails')}
                          className="px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 rounded font-semibold text-[11px] flex items-center gap-1"
                        >
                          <CreditCard className="w-3 h-3" /> {t('pay', 'Pay')}
                        </button>
                      )}
                      {tok.status === 'PAID' && (
                        <button
                          onClick={() => setSelectedSlipToken(tok)}
                          className="px-2 py-1 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded font-semibold text-[11px]"
                        >
                          {t('viewSlip', 'View Slip')}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {selectedSlipToken && (
        <FarmerPaymentSlipModal
          isOpen={!!selectedSlipToken}
          onClose={() => setSelectedSlipToken(null)}
          token={selectedSlipToken}
        />
      )}
    </div>
  );
};
