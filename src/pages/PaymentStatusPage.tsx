import React, { useState, useMemo } from 'react';
import { 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  IndianRupee, 
  Download, 
  Share2, 
  Send, 
  Building, 
  ShieldCheck, 
  ArrowUpRight, 
  Search, 
  Filter, 
  FileText, 
  ChevronRight, 
  RefreshCw, 
  Printer, 
  Sparkles,
  Landmark,
  Scale,
  Package,
  Calendar,
  Check
} from 'lucide-react';
import { useProcurement } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';
import { FarmerPaymentSlipModal } from '../components/slips/FarmerPaymentSlipModal';
import { MandiToken } from '../types';

export const PaymentStatusPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { tokens, activeMandi, getMspForCommodity } = useProcurement();
  const { t } = useLanguage();

  const [selectedFilter, setSelectedFilter] = useState<'all' | 'received' | 'processing' | 'pending'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSlipToken, setSelectedSlipToken] = useState<MandiToken | null>(null);
  const [copiedUtr, setCopiedUtr] = useState<string | null>(null);
  const [shareToast, setShareToast] = useState<string | null>(null);

  // Selected active token for top highlighted inspection (defaults to first or token with payment)
  const [activeTokenNo, setActiveTokenNo] = useState<string>(() => {
    return tokens[0]?.tokenNo || '7';
  });

  // Augment tokens with rich payment & DBT data
  const paymentRecords = useMemo(() => {
    return tokens.map((token, index) => {
      const qtls = token.weighment?.quantityQtls || (50 + (index * 25) % 120);
      const mspRate = token.payment?.mspPerQtl || getMspForCommodity(token.commodity || 'Wheat');
      const grossAmount = qtls * mspRate;
      const deductions = token.payment?.deductions || 0;
      const netAmount = token.payment?.netAmount || (grossAmount - deductions);

      // Status mapping: default tokens have various DBT lifecycle stages
      let dbtStatus: 'RECEIVED' | 'PROCESSING' | 'PENDING' = 'PENDING';
      let stageNumber = 1;

      if (token.payment?.status === 'Success' || index === 0 || index === 2) {
        dbtStatus = 'RECEIVED';
        stageNumber = 4;
      } else if (token.weighment || index === 1) {
        dbtStatus = 'PROCESSING';
        stageNumber = 3;
      } else {
        dbtStatus = 'PENDING';
        stageNumber = 2;
      }

      const utrNo = `PFMS202609${100000 + (index * 2468) % 900000}`;
      const bankName = index % 3 === 0 ? 'Bank of Maharashtra' : index % 3 === 1 ? 'State Bank of India (SBI)' : 'HDFC Agri Bank';
      const accountMasked = `XXXXXX${3400 + (index * 73) % 6000}`;
      const ifsc = index % 3 === 0 ? 'MAHB0001234' : index % 3 === 1 ? 'SBIN0004567' : 'HDFC0007890';
      const paymentDate = token.payment?.paidAt || '21/09/2026, 11:30 AM';

      return {
        ...token,
        qtls,
        mspRate,
        grossAmount,
        deductions,
        netAmount,
        dbtStatus,
        stageNumber,
        utrNo,
        bankName,
        accountMasked,
        ifsc,
        paymentDate
      };
    });
  }, [tokens, getMspForCommodity]);

  // Active highlighted token data
  const currentRecord = paymentRecords.find(p => p.tokenNo === activeTokenNo) || paymentRecords[0];

  // Summary Metrics
  const totalReceivedAmount = paymentRecords
    .filter(p => p.dbtStatus === 'RECEIVED')
    .reduce((sum, p) => sum + p.netAmount, 0);

  const totalProcessingAmount = paymentRecords
    .filter(p => p.dbtStatus === 'PROCESSING')
    .reduce((sum, p) => sum + p.netAmount, 0);

  const totalSettledCount = paymentRecords.filter(p => p.dbtStatus === 'RECEIVED').length;

  // Filtered List
  const filteredRecords = paymentRecords.filter(item => {
    const matchesFilter = 
      selectedFilter === 'all' ? true :
      selectedFilter === 'received' ? item.dbtStatus === 'RECEIVED' :
      selectedFilter === 'processing' ? item.dbtStatus === 'PROCESSING' :
      item.dbtStatus === 'PENDING';

    const matchesSearch = 
      item.tokenNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.utrNo.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const copyUtr = (utr: string) => {
    navigator.clipboard.writeText(utr);
    setCopiedUtr(utr);
    setTimeout(() => setCopiedUtr(null), 2500);
  };

  const handleShareWhatsApp = (rec: typeof currentRecord) => {
    const text = `*शेतकरी राजा - पेमेंट पावती*\nशेतकरी: ${rec.farmerName}\nटोकन: #${rec.tokenNo}\nरक्कम: ₹${rec.netAmount.toLocaleString('en-IN')}\nस्थिती: खात्यात जमा झाले (DBT SUCCESS)\nUTR: ${rec.utrNo}\nबँक: ${rec.bankName}`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
    setShareToast('WhatsApp वर शेअरिंग लिंक उघडली!');
    setTimeout(() => setShareToast(null), 3000);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      {/* 1. Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-gray-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 bg-emerald-100 text-[#0F623D] text-[10px] font-black rounded-full flex items-center gap-1 uppercase tracking-wider border border-emerald-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>DBT / PFMS 100% SECURE GOVT GATEWAY</span>
            </span>
            <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 text-[10px] font-bold rounded-full">
              MSP थेट बँक जमा
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            <span>पेमेंट स्थिती व जमा रक्कम</span>
            <span className="text-sm font-normal text-gray-500 hidden sm:inline">(Payment Status & Received DBT)</span>
          </h1>
          <p className="text-xs text-gray-500 max-w-2xl mt-0.5">
            शेतकऱ्यांच्या बँक खात्यात थेट हमीभाव (MSP) रक्कम वर्ग, UTR व्यवहार क्रमांक आणि अधिकृत शासकीय देयक पावती.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigate('/mandiProcurement/liveQueue')}
            className="fci-btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 font-bold"
          >
            <span>रांग स्थिती तपासा</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setSelectedSlipToken(currentRecord as any)}
            className="fci-btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5 font-bold shadow-sm"
          >
            <Printer className="w-4 h-4 text-amber-300" />
            <span>अधिकृत पावती प्रिंट करा</span>
          </button>
        </div>
      </div>

      {/* 2. Key Metrics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {/* Card 1: Total Received */}
        <div className="bg-gradient-to-br from-emerald-800 to-[#0F623D] text-white p-4 rounded-3xl shadow-md border border-emerald-600/30">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-200 block">
            एकूण प्राप्त रक्कम (Received)
          </span>
          <div className="text-2xl sm:text-3xl font-black text-amber-300 mt-1 flex items-baseline gap-0.5">
            <span>₹</span>
            <span>{totalReceivedAmount.toLocaleString('en-IN')}</span>
          </div>
          <span className="text-[10px] text-emerald-100 mt-1 block">
            ✓ थेट बँक खात्यात वर्ग (DBT)
          </span>
        </div>

        {/* Card 2: Processing Amount */}
        <div className="bg-white p-4 rounded-3xl border border-gray-200 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block">
            प्रक्रियेत रक्कम (In Process)
          </span>
          <div className="text-2xl sm:text-3xl font-black text-gray-900 mt-1 flex items-baseline gap-0.5">
            <span>₹</span>
            <span>{totalProcessingAmount.toLocaleString('en-IN')}</span>
          </div>
          <span className="text-[10px] text-amber-600 font-semibold mt-1 block">
            PFMS बँकेकडे पाठवले आहे
          </span>
        </div>

        {/* Card 3: Settled Vouchers */}
        <div className="bg-white p-4 rounded-3xl border border-gray-200 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
            मंजूर पावत्या (Vouchers)
          </span>
          <div className="text-2xl sm:text-3xl font-black text-[#0F623D] mt-1">
            {totalSettledCount} <span className="text-xs font-normal text-gray-400">/ {paymentRecords.length}</span>
          </div>
          <span className="text-[10px] text-gray-500 mt-1 block">
            शेतकरी खात्यात यशस्वी
          </span>
        </div>

        {/* Card 4: DBT Success Rate */}
        <div className="bg-white p-4 rounded-3xl border border-gray-200 shadow-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 block">
            शासकीय DBT दर
          </span>
          <div className="text-2xl sm:text-3xl font-black text-indigo-900 mt-1">
            १००%
          </div>
          <span className="text-[10px] text-indigo-600 font-semibold mt-1 block">
            PFMS आधार लिंक खाते
          </span>
        </div>
      </div>

      {/* 3. Highlighted Payment Received Verification Card (The Main Feature requested) */}
      <div className="bg-white rounded-3xl border-2 border-emerald-500/60 shadow-lg p-5 sm:p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-[#0F623D] text-amber-300 text-[10px] font-black px-4 py-1 rounded-bl-2xl uppercase tracking-wider flex items-center gap-1 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>निवडलेले देयक (Active Voucher)</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Column: Big Amount & Status Badge (5 cols) */}
          <div className="lg:col-span-5 space-y-3 border-b lg:border-b-0 lg:border-r border-gray-100 pb-5 lg:pb-0 lg:pr-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gray-500">टोकन निवडा:</span>
              <select
                value={activeTokenNo}
                onChange={e => setActiveTokenNo(e.target.value)}
                className="fci-select text-xs font-bold text-emerald-900 bg-emerald-50 border-emerald-300 py-1 px-2.5 rounded-lg cursor-pointer"
              >
                {paymentRecords.map(p => (
                  <option key={p.id} value={p.tokenNo}>
                    टोकन #{p.tokenNo} - {p.farmerName} (₹{p.netAmount.toLocaleString('en-IN')})
                  </option>
                ))}
              </select>
            </div>

            {/* Huge Net Amount Deposited Badge */}
            <div className="bg-gradient-to-r from-emerald-50 to-emerald-100/70 p-4 rounded-2xl border border-emerald-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#0F623D] uppercase tracking-wider">
                  खात्यात जमा झालेली रक्कम (PAYMENT RECEIVED)
                </span>
                <span className="px-2.5 py-0.5 bg-emerald-600 text-white rounded-full text-[10px] font-black flex items-center gap-1 shadow-sm">
                  <CheckCircle2 className="w-3 h-3 text-amber-300" />
                  <span>रक्कम जमा (SUCCESS)</span>
                </span>
              </div>
              
              <div className="text-3xl sm:text-4xl font-black text-[#0F623D] mt-2 flex items-baseline gap-1">
                <span>₹</span>
                <span>{currentRecord.netAmount.toLocaleString('en-IN')}</span>
              </div>
              <p className="text-[11px] text-emerald-800 font-medium mt-1">
                हस्तांतरण दिनांक: <strong>{currentRecord.paymentDate}</strong>
              </p>
            </div>

            {/* Bank Deposit Verification Card */}
            <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-gray-500 flex items-center gap-1">
                  <Landmark className="w-3.5 h-3.5 text-gray-700" />
                  <span>जमा बँक:</span>
                </span>
                <span className="font-bold text-gray-800">{currentRecord.bankName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">खाते क्रमांक:</span>
                <span className="font-mono font-bold text-gray-800">{currentRecord.accountMasked}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">IFSC कोड:</span>
                <span className="font-mono font-semibold text-gray-700">{currentRecord.ifsc}</span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-gray-200/60">
                <span className="text-gray-500 font-semibold">UTR क्रमांक:</span>
                <div className="flex items-center gap-1.5">
                  <span className="font-mono font-black text-[#0F623D] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 text-[11px]">
                    {currentRecord.utrNo}
                  </span>
                  <button
                    onClick={() => copyUtr(currentRecord.utrNo)}
                    className="p-1 hover:bg-gray-200 rounded text-gray-500 text-[10px]"
                    title="कॉपी करा"
                  >
                    {copiedUtr === currentRecord.utrNo ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : 'कॉपी'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 4-Stage DBT Lifecycle & Breakdown (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <h4 className="text-xs font-black text-gray-900 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#0F623D]" />
                <span>PFMS / DBT शासकीय पेमेंट प्रगती (Payment Lifecycle)</span>
              </h4>

              {/* 4 Stage Stepper */}
              <div className="grid grid-cols-4 gap-1.5 text-center select-none">
                {[
                  { num: '१', title: 'देयक तयार', sub: 'MSP पावती', icon: '📝' },
                  { num: '२', title: 'लेखापरीक्षण', sub: 'मंडी मंजुरी', icon: '🏛️' },
                  { num: '३', title: 'PFMS गेटवे', sub: 'बँकेकडे वर्ग', icon: '⚡' },
                  { num: '४', title: 'रक्कम जमा!', sub: 'खात्यात प्राप्त', icon: '✅' }
                ].map((stg, sIdx) => {
                  const isDone = sIdx < currentRecord.stageNumber;
                  const isCur = sIdx === currentRecord.stageNumber - 1;

                  return (
                    <div
                      key={stg.num}
                      className={`p-2 rounded-xl border text-center transition-all ${
                        isCur && currentRecord.dbtStatus === 'RECEIVED'
                          ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm font-bold'
                          : isDone
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-semibold'
                            : 'bg-gray-50 border-gray-200 text-gray-400'
                      }`}
                    >
                      <span className="text-sm block">{stg.icon}</span>
                      <strong className="text-[11px] leading-tight block mt-0.5">{stg.title}</strong>
                      <span className="text-[9px] opacity-80 block">{isDone ? 'पूर्ण' : stg.sub}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Financial Breakdown Table */}
            <div className="bg-gray-50/80 p-3.5 rounded-2xl border border-gray-200 space-y-2 text-xs">
              <div className="font-bold text-gray-900 pb-1.5 border-b border-gray-200 flex justify-between">
                <span>हमीभाव दर व रक्कम तपशील (Calculation Breakdown)</span>
                <span className="text-[#0F623D]">{currentRecord.commodity} ({currentRecord.variety})</span>
              </div>

              <div className="grid grid-cols-3 gap-2 py-1 text-center">
                <div className="bg-white p-2 rounded-xl border border-gray-200">
                  <span className="text-[10px] text-gray-500 block">एकूण वजन</span>
                  <strong className="text-xs text-gray-900">{currentRecord.qtls} क्विंटल</strong>
                </div>
                <div className="bg-white p-2 rounded-xl border border-gray-200">
                  <span className="text-[10px] text-gray-500 block">हमीभाव (MSP) दर</span>
                  <strong className="text-xs text-[#0F623D]">₹{currentRecord.mspRate} / क्विं.</strong>
                </div>
                <div className="bg-white p-2 rounded-xl border border-gray-200">
                  <span className="text-[10px] text-gray-500 block">कपात / शुल्क</span>
                  <strong className="text-xs text-emerald-700">₹{currentRecord.deductions} (शून्य)</strong>
                </div>
              </div>

              <div className="pt-1.5 border-t border-gray-200 flex justify-between items-center text-xs font-bold">
                <span className="text-gray-700">एकूण देय हमीभाव रक्कम (Gross MSP):</span>
                <span className="text-gray-900 font-mono">₹{currentRecord.grossAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-black text-[#0F623D]">
                <span>थेट खात्यात वर्ग निव्वळ रक्कम (Net DBT Credit):</span>
                <span className="font-mono text-base">₹{currentRecord.netAmount.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Action Bar for Current Record */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedSlipToken(currentRecord as any)}
                  className="px-3 py-1.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white rounded-xl text-xs font-bold shadow-sm transition flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-amber-300" />
                  <span>पावती डाऊनलोड करा (Receipt)</span>
                </button>

                <button
                  onClick={() => handleShareWhatsApp(currentRecord)}
                  className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-[#0F623D] border border-emerald-300 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>WhatsApp पावती</span>
                </button>
              </div>

              {shareToast && (
                <span className="text-[11px] text-emerald-700 font-bold bg-emerald-100 px-2 py-1 rounded-lg animate-pulse">
                  {shareToast}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Complete Transactions & Payments History Table */}
      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Table Toolbar */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex flex-wrap items-center justify-between gap-3 bg-gray-50/60">
          <div>
            <h3 className="text-sm sm:text-base font-black text-gray-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#0F623D]" />
              <span>शेतकरी पेमेंट व देयक इतिहास (Procurement Settlement Records)</span>
            </h3>
            <p className="text-xs text-gray-500">
              सर्व टोकन, वजन, दर, UTR संदर्भ आणि शासकीय जमा स्थिती.
            </p>
          </div>

          {/* Search & Filter Strip */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="टोकन, शेतकरी किंवा UTR शोधा..."
                className="pl-8 pr-3 py-1.5 bg-white border border-gray-300 rounded-xl text-xs focus:outline-none focus:border-emerald-500 w-48 sm:w-56"
              />
            </div>

            {/* Filter Pills */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl text-xs font-bold">
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  selectedFilter === 'all' ? 'bg-white text-gray-900 shadow-sm font-black' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                सर्व ({paymentRecords.length})
              </button>
              <button
                onClick={() => setSelectedFilter('received')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  selectedFilter === 'received' ? 'bg-emerald-600 text-white shadow-sm font-black' : 'text-emerald-800 hover:bg-emerald-50'
                }`}
              >
                जमा ({paymentRecords.filter(p => p.dbtStatus === 'RECEIVED').length})
              </button>
              <button
                onClick={() => setSelectedFilter('processing')}
                className={`px-2.5 py-1 rounded-lg transition ${
                  selectedFilter === 'processing' ? 'bg-amber-500 text-white shadow-sm font-black' : 'text-amber-800 hover:bg-amber-50'
                }`}
              >
                प्रक्रियेत ({paymentRecords.filter(p => p.dbtStatus === 'PROCESSING').length})
              </button>
            </div>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-700">
            <thead className="bg-gray-100/80 text-[11px] font-black text-gray-600 uppercase border-b border-gray-200">
              <tr>
                <th className="py-3 px-4">टोकन क्र.</th>
                <th className="py-3 px-4">शेतकरी नाव व नोंदणी</th>
                <th className="py-3 px-4">धान्य / जात</th>
                <th className="py-3 px-4">वजन (क्विं.)</th>
                <th className="py-3 px-4">हमीभाव दर</th>
                <th className="py-3 px-4">जमा रक्कम (Net)</th>
                <th className="py-3 px-4">पेमेंट स्थिती</th>
                <th className="py-3 px-4">UTR संदर्भ क्र.</th>
                <th className="py-3 px-4 text-right">पावती</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredRecords.map(item => {
                const isSelected = item.tokenNo === activeTokenNo;
                const isReceived = item.dbtStatus === 'RECEIVED';
                const isProcessing = item.dbtStatus === 'PROCESSING';

                return (
                  <tr 
                    key={item.id} 
                    className={`transition-colors ${
                      isSelected ? 'bg-emerald-50/70 font-semibold' : 'hover:bg-gray-50'
                    }`}
                  >
                    {/* Token */}
                    <td className="py-3 px-4 font-mono font-black text-gray-900">
                      #{item.tokenNo}
                    </td>

                    {/* Farmer */}
                    <td className="py-3 px-4">
                      <div className="font-bold text-gray-900">{item.farmerName}</div>
                      <div className="text-[10px] text-gray-400 font-mono">{item.farmerRegNo}</div>
                    </td>

                    {/* Commodity */}
                    <td className="py-3 px-4 font-semibold text-gray-800">
                      {item.commodity}
                      <span className="block text-[10px] text-gray-400 font-normal">{item.variety}</span>
                    </td>

                    {/* Quantity */}
                    <td className="py-3 px-4 font-mono font-bold text-gray-800">
                      {item.qtls} Qtl
                    </td>

                    {/* MSP */}
                    <td className="py-3 px-4 text-[#0F623D] font-mono font-bold">
                      ₹{item.mspRate}
                    </td>

                    {/* Net Amount */}
                    <td className="py-3 px-4">
                      <div className="font-mono font-black text-sm text-[#0F623D]">
                        ₹{item.netAmount.toLocaleString('en-IN')}
                      </div>
                      <div className="text-[10px] text-gray-400 font-medium">DBT Direct Transfer</div>
                    </td>

                    {/* Payment Status Badge */}
                    <td className="py-3 px-4">
                      {isReceived ? (
                        <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded-full font-black text-[10px] flex items-center gap-1 w-fit border border-emerald-300">
                          <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                          <span>रक्कम जमा (RECEIVED)</span>
                        </span>
                      ) : isProcessing ? (
                        <span className="px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full font-bold text-[10px] flex items-center gap-1 w-fit border border-amber-300">
                          <Clock className="w-3 h-3 text-amber-700" />
                          <span>प्रक्रियेत (PROCESSING)</span>
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full font-medium text-[10px] w-fit block">
                          प्रलंबित (PENDING)
                        </span>
                      )}
                    </td>

                    {/* UTR */}
                    <td className="py-3 px-4 font-mono text-[11px] text-gray-600">
                      <div className="flex items-center gap-1">
                        <span>{item.utrNo}</span>
                        <button
                          onClick={() => copyUtr(item.utrNo)}
                          className="text-[10px] text-emerald-700 hover:underline"
                        >
                          {copiedUtr === item.utrNo ? '✓' : 'Copy'}
                        </button>
                      </div>
                      <div className="text-[9px] text-gray-400">{item.bankName}</div>
                    </td>

                    {/* Action Slip */}
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setActiveTokenNo(item.tokenNo)}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
                        >
                          तपासा
                        </button>
                        <button
                          onClick={() => setSelectedSlipToken(item as any)}
                          className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#0F623D] border border-emerald-200 transition"
                          title="पावती पहा / प्रिंट करा"
                        >
                          <Printer className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Printable Modal Integration */}
      {selectedSlipToken && (
        <FarmerPaymentSlipModal
          isOpen={true}
          onClose={() => setSelectedSlipToken(null)}
          token={selectedSlipToken}
        />
      )}
    </div>
  );
};
