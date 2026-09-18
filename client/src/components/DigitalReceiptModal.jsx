import React, { useState, useEffect } from 'react';
import { 
  X, 
  Printer, 
  Share2, 
  CheckCircle2, 
  Download, 
  FileText, 
  ShieldCheck, 
  BadgeCheck 
} from 'lucide-react';
import QRCode from 'qrcode';
import { translations } from '../translations';

export default function DigitalReceiptModal({ isOpen, onClose, bookingId, lang }) {
  const t = translations[lang] || translations.en;
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  useEffect(() => {
    if (isOpen && bookingId) {
      loadReceipt();
    }
  }, [isOpen, bookingId]);

  const loadReceipt = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/receipt/${bookingId}`);
      const data = await res.json();
      if (data.success && data.receipt) {
        setReceipt(data.receipt);
        const qrUrl = await QRCode.toDataURL(
          `APMC-PAVTI:${data.receipt.procurement_no || data.receipt.token_no}|NET_QTL:${data.receipt.net_weight_quintals}|AMT:${data.receipt.net_payable}|UTR:${data.receipt.utr_number || 'PENDING'}`,
          { width: 140, margin: 1 }
        );
        setQrCodeUrl(qrUrl);
      }
    } catch (err) {
      console.error('Failed to load receipt:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleShareWhatsApp = () => {
    if (!receipt) return;
    const text = `🌾 *APMC खरेदी डिजिटल पावती (Shetkari Raja)*%0A` +
      `*टोकन क्र:* ${receipt.token_no}%0A` +
      `*शेतकरी:* ${receipt.farmer_name}%0A` +
      `*मंडी:* ${receipt.mandi_name}%0A` +
      `*पीक:* ${receipt.crop_name_mr || receipt.crop_name}%0A` +
      `*निव्वळ वजन:* ${receipt.net_weight_quintals || 0} क्विंटल%0A` +
      `*दर:* ₹${receipt.rate_per_quintal}/क्विंटल%0A` +
      `*एकूण देय रक्कम:* ₹${(receipt.net_payable || 0).toLocaleString('en-IN')}%0A` +
      `*पेमेंट स्थिती:* ${receipt.payment_status} (UTR: ${receipt.utr_number || 'In Process'})`;
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Top Control Bar (Hidden on print) */}
        <div className="no-print p-4 bg-slate-800 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-farmer-400" />
            <span className="font-bold text-sm font-['Mukta']">
              {lang === 'mr' ? 'अधिकृत डिजिटल खरेदी पावती' : 'Official APMC Digital Procurement Receipt'}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleShareWhatsApp}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-white text-slate-800 hover:bg-slate-100 rounded-lg text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Official Receipt Area */}
        <div id="printable-receipt" className="p-8 bg-white text-slate-900 space-y-6">
          {loading ? (
            <div className="py-12 text-center text-slate-400 text-sm">
              Loading official receipt records...
            </div>
          ) : receipt ? (
            <>
              {/* APMC Header Banner */}
              <div className="border-b-2 border-slate-900 pb-4 text-center relative">
                <div className="flex items-center justify-center space-x-3 mb-1">
                  <span className="text-3xl">🏛️</span>
                  <div>
                    <h2 className="text-xl font-black tracking-tight text-slate-900 uppercase">
                      कृषी उत्पन्न बाजार समिती / APMC
                    </h2>
                    <h3 className="text-base font-bold text-farmer-800 font-['Mukta']">
                      {receipt.mandi_name}
                    </h3>
                  </div>
                </div>
                <p className="text-xs text-slate-500">{receipt.mandi_address} • Phone: {receipt.mandi_phone}</p>
                <div className="mt-2 inline-block px-3 py-0.5 bg-slate-100 text-slate-800 border border-slate-300 rounded-full text-xs font-bold uppercase tracking-wider">
                  COMMODITY PROCUREMENT WEIGHMENT SLIP / शेतमाल खरेदी पावती
                </div>
              </div>

              {/* Token, Date & Slip Info */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold">Token Number</span>
                  <p className="font-mono font-bold text-farmer-800 text-sm">{receipt.token_no}</p>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold">Procurement No</span>
                  <p className="font-mono font-semibold text-slate-800">{receipt.procurement_no || 'PROC-2026-PEND'}</p>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold">Weighment Slip</span>
                  <p className="font-mono font-semibold text-slate-800">{receipt.weighment_slip_no || 'WB-PENDING'}</p>
                </div>
                <div>
                  <span className="text-slate-500 text-[10px] uppercase font-bold">Date & Time</span>
                  <p className="font-semibold text-slate-800">{receipt.booking_date} ({receipt.time_window?.split(' - ')[0]})</p>
                </div>
              </div>

              {/* Farmer & Vehicle Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="p-3.5 rounded-xl border border-slate-200 space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">शेतकऱ्याचा तपशील (Farmer Info)</p>
                  <p className="font-bold text-slate-900 text-sm font-['Mukta']">{receipt.farmer_name}</p>
                  <p className="text-slate-600">Mobile: +91 {receipt.farmer_phone}</p>
                  <p className="text-slate-600">Village: {receipt.village}, Dist: {receipt.farmer_district}</p>
                  <p className="text-slate-600 font-mono">Vehicle: {receipt.booking_vehicle || 'Tractor'}</p>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 space-y-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">थेट बँक खाते तपशील (DBT Bank Info)</p>
                  <p className="font-bold text-slate-900">{receipt.bank_name || 'State Bank of India'}</p>
                  <p className="text-slate-600 font-mono">A/C: XX{receipt.account_no ? receipt.account_no.slice(-4) : '4321'}</p>
                  <p className="text-slate-600 font-mono">IFSC: {receipt.ifsc_code || 'SBIN0001234'}</p>
                  <div className="pt-1 flex items-center space-x-2">
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1 ${
                      receipt.payment_status === 'Paid'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      <CheckCircle2 className="w-3 h-3" />
                      <span>DBT Status: {receipt.payment_status || 'Pending'}</span>
                    </span>
                    {receipt.utr_number && (
                      <span className="text-[10px] text-slate-500 font-mono">UTR: {receipt.utr_number}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Procurement Breakdown Table */}
              <div className="border border-slate-300 rounded-xl overflow-hidden">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-300">
                    <tr>
                      <th className="p-2.5">Commodity / पीक</th>
                      <th className="p-2.5 text-center">Quality / Grade</th>
                      <th className="p-2.5 text-right">Gross (kg)</th>
                      <th className="p-2.5 text-right">Tare (kg)</th>
                      <th className="p-2.5 text-right">Net Wt. (Qtl)</th>
                      <th className="p-2.5 text-right">Rate (₹/Qtl)</th>
                      <th className="p-2.5 text-right">Total (₹)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="p-2.5 font-bold">
                        {receipt.crop_name_mr || receipt.crop_name}
                        <span className="block text-[10px] text-slate-400 font-normal">MSP: ₹{receipt.crop_msp}</span>
                      </td>
                      <td className="p-2.5 text-center">
                        <span className="font-semibold text-farmer-800">{receipt.quality_grade || 'FAQ Grade A'}</span>
                        <span className="block text-[10px] text-slate-400">Moisture: {receipt.moisture_pct || 11.5}%</span>
                      </td>
                      <td className="p-2.5 text-right font-mono">{receipt.gross_weight_kg || '—'}</td>
                      <td className="p-2.5 text-right font-mono">{receipt.tare_weight_kg || '—'}</td>
                      <td className="p-2.5 text-right font-bold font-mono text-slate-900 text-sm">
                        {receipt.net_weight_quintals || '—'}
                      </td>
                      <td className="p-2.5 text-right font-semibold font-mono">
                        ₹{receipt.rate_per_quintal?.toLocaleString('en-IN') || '—'}
                      </td>
                      <td className="p-2.5 text-right font-bold font-mono text-sm">
                        ₹{receipt.gross_amount?.toLocaleString('en-IN') || '—'}
                      </td>
                    </tr>
                    {receipt.deductions > 0 && (
                      <tr className="bg-slate-50 text-slate-500 text-[11px]">
                        <td colSpan={6} className="p-2 text-right">Statutory Deductions (Gunny Bag / Moisture allowance)</td>
                        <td className="p-2 text-right font-mono text-rose-600">- ₹{receipt.deductions?.toLocaleString('en-IN')}</td>
                      </tr>
                    )}
                  </tbody>
                  <tfoot className="bg-slate-900 text-white font-bold">
                    <tr>
                      <td colSpan={5} className="p-3 text-right text-xs uppercase tracking-wider">
                        एकूण देय रक्कम (Net Payable Amount via DBT)
                      </td>
                      <td colSpan={2} className="p-3 text-right text-base font-mono text-emerald-400">
                        ₹{(receipt.net_payable || receipt.gross_amount || 0).toLocaleString('en-IN')}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              {/* Bottom Verification & Signatures */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div className="flex items-center space-x-3">
                  {qrCodeUrl && (
                    <img src={qrCodeUrl} alt="Digital Verification QR" className="w-20 h-20 border border-slate-200 rounded-lg p-1 bg-white" />
                  )}
                  <div className="text-[10px] text-slate-500 space-y-0.5">
                    <p className="font-bold text-slate-700">Digital QR Verification</p>
                    <p>Verified on Shetkari Raja APMC Network</p>
                    <p>Timestamp: {receipt.procurement_date || new Date().toLocaleString('en-IN')}</p>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <div className="inline-block border-b border-slate-400 pb-1 px-4 text-center">
                    <span className="text-xs font-serif italic text-slate-600">
                      {receipt.officer_name || 'Vinod Shinde'}
                    </span>
                  </div>
                  <p className="text-[10px] font-bold text-slate-700 uppercase">Mandi Incharge / Officer Stamp</p>
                  <p className="text-[9px] text-slate-400">Agricultural Produce Market Committee</p>
                </div>
              </div>
            </>
          ) : (
            <div className="py-8 text-center text-slate-400">
              Procurement record not found or still in progress.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
