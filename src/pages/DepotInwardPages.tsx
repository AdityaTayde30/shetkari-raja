import React, { useState } from 'react';
import { useProcurement } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';
import { SuccessModal } from '../components/common/SuccessModal';
import { GatePassModal } from '../components/slips/GatePassModal';
import { DepotReceipt } from '../types';
import { Printer, CheckCircle, PackageCheck, Layers, Scale, LogOut, FileSpreadsheet } from 'lucide-react';

/* =========================================================
   1. DEPOT TOKEN CREATION (frame_330s.jpg)
   ========================================================= */
export const DepotCreateTokenPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { dispatches, createDepotToken } = useProcurement();
  const { t } = useLanguage();
  const [hasRefNo, setHasRefNo] = useState<'yes' | 'no'>('yes');
  const [selectedRefNo, setSelectedRefNo] = useState<string>(dispatches[0]?.refNo || '2');
  const [showSuccess, setShowSuccess] = useState(false);

  const activeChit = dispatches.find(d => d.refNo === selectedRefNo) || dispatches[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createDepotToken(selectedRefNo, `95 (${activeChit?.truckNumber || 'KA0534235'})`);
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('tokenCreationTitle', 'Token Creation - MANDI / AGENCY')}</h1>
        <p className="text-xs text-gray-500">{t('tokenCreationSubtitle', 'Depot Inward Gate Entry & Mandi Reference Number Verification')}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center gap-8 border-b pb-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                {t('isRefIssued', 'Is reference number issued?')}
              </label>
              <div className="flex items-center gap-4 text-xs">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="hasRef"
                    value="yes"
                    checked={hasRefNo === 'yes'}
                    onChange={() => setHasRefNo('yes')}
                    className="text-[#0F623D] focus:ring-[#0F623D]"
                  />
                  <span>{t('Yes', 'Yes')}</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="hasRef"
                    value="no"
                    checked={hasRefNo === 'no'}
                    onChange={() => setHasRefNo('no')}
                    className="text-[#0F623D] focus:ring-[#0F623D]"
                  />
                  <span>{t('No', 'No')}</span>
                </label>
              </div>
            </div>

            <div className="w-48">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('Reference Number', 'Reference Number')} <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedRefNo}
                onChange={e => setSelectedRefNo(e.target.value)}
                className="fci-select font-bold text-emerald-800"
                required
              >
                {dispatches.map(d => (
                  <option key={d.refNo} value={d.refNo}>
                    Ref #{d.refNo} ({d.truckNumber})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Consignor Details */}
          <div>
            <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">{t('Consignor Details', 'Consignor Details')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] text-gray-500 mb-0.5">{t('Mandi Name', 'Mandi Name')}</label>
                <input type="text" value={activeChit?.mandiName || 'KarnalMandi01'} readOnly className="fci-input-disabled" />
              </div>
              <div>
                <label className="block text-[11px] text-gray-500 mb-0.5">{t('Address', 'Address')}</label>
                <input type="text" value="a1" readOnly className="fci-input-disabled" />
              </div>
              <div>
                <label className="block text-[11px] text-gray-500 mb-0.5">{t('Transporter Name', 'Transporter Name')}</label>
                <input type="text" value={activeChit?.transportContractor || 'RAM'} readOnly className="fci-input-disabled" />
              </div>
              <div>
                <label className="block text-[11px] text-gray-500 mb-0.5">{t('Truck Number', 'Truck Number')}</label>
                <input type="text" value={activeChit?.truckNumber || 'KA0534235'} readOnly className="fci-input-disabled font-bold font-mono" />
              </div>
              <div>
                <label className="block text-[11px] text-gray-500 mb-0.5">{t('taName', 'TA Name')}</label>
                <input type="text" value={activeChit?.taName || 'user40_TA_Karnal'} readOnly className="fci-input-disabled" />
              </div>
            </div>
          </div>

          {/* Commodity Details */}
          <div>
            <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">{t('commodityDetails', 'Commodity Details')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] text-gray-500 mb-0.5">{t('Crop Year', 'Crop Year')}</label>
                <input type="text" value={activeChit?.cropYear || '2021-22'} readOnly className="fci-input-disabled" />
              </div>
              <div>
                <label className="block text-[11px] text-gray-500 mb-0.5">{t('seasonType', 'Season Type')}</label>
                <input type="text" value="Rabi Marketing Season" readOnly className="fci-input-disabled" />
              </div>
              <div>
                <label className="block text-[11px] text-gray-500 mb-0.5">{t('Commodity', 'Commodity')}</label>
                <input type="text" value={activeChit?.commodity || 'Wheat'} readOnly className="fci-input-disabled" />
              </div>
              <div>
                <label className="block text-[11px] text-gray-500 mb-0.5">{t('variety', 'Variety')}</label>
                <input type="text" value={activeChit?.variety || 'Not Applicable'} readOnly className="fci-input-disabled" />
              </div>
              <div>
                <label className="block text-[11px] text-gray-500 mb-0.5">{t('specification', 'Specification')}</label>
                <input type="text" value={activeChit?.specification || 'FQA'} readOnly className="fci-input-disabled" />
              </div>
              <div>
                <label className="block text-[11px] text-gray-500 mb-0.5">{t('noOfBags', 'No. of Bags')}</label>
                <input type="text" value={String(activeChit?.noOfBags || 10)} readOnly className="fci-input-disabled font-bold" />
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-center gap-4">
            <button type="button" onClick={() => onNavigate('/home')} className="fci-btn-cancel">{t('cancel', 'CANCEL')}</button>
            <button type="submit" className="fci-btn-primary">{t('submit', 'SUBMIT')}</button>
          </div>
        </form>
      </div>

      <SuccessModal
        isOpen={showSuccess}
        message={`Depot Inward Token generated for Truck: ${activeChit?.truckNumber || 'KA0534235'} (Ref: ${selectedRefNo})`}
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/inWeight');
        }}
        showSlipButton={false}
      />
    </div>
  );
};

/* =========================================================
   2. DEPOT IN-WEIGHT (GROSS) (frame_400s.jpg)
   ========================================================= */
export const DepotInWeightPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { depotReceipts, submitInWeight } = useProcurement();
  const { t } = useLanguage();
  const receipt = depotReceipts[0];
  const [grossWeight, setGrossWeight] = useState('1000.00000');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInWeight(receipt?.refNo || '2', Number(grossWeight));
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('inWeightTitle', 'In Weight - MANDI / AGENCY')}</h1>
        <p className="text-xs text-gray-500">{t('inWeightSubtitle', 'Weighbridge Electronic Scale Inward Gross Weight Logging')}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
            <div className="flex items-center gap-6 text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-gray-500">
                <input type="radio" name="tokenInputType" disabled />
                <span>{t('scanToken', 'Scan Token')}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-bold text-emerald-900">
                <input type="radio" name="tokenInputType" defaultChecked className="text-[#0F623D] focus:ring-[#0F623D]" />
                <span>{t('enterToken', 'Enter / Select Token')}</span>
              </label>
            </div>

            <div className="w-72">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('tokenNumber', 'Token Number')} <span className="text-red-500">*</span>
              </label>
              <select className="fci-select font-bold text-emerald-900">
                <option>{receipt?.tokenNo || '95 (KA0534235)'}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">{t('Truck Number', 'Truck Number')}</label>
              <input type="text" value={receipt?.truckNumber || 'KA0534235'} readOnly className="fci-input-disabled font-mono font-bold" />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">{t('commodityBags', 'Commodity / Bags')}</label>
              <input type="text" value={`${receipt?.commodity || 'Wheat'} (${receipt?.noOfBags || 10} Bags)`} readOnly className="fci-input-disabled" />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('grossWeightInQtls', 'Gross Weight (in Qtls)')} <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.00001"
                value={grossWeight}
                onChange={e => setGrossWeight(e.target.value)}
                className="fci-input font-mono font-bold text-lg text-emerald-900"
                required
              />
            </div>
          </div>

          <div className="pt-4 flex justify-center gap-4">
            <button type="button" onClick={() => onNavigate('/mandiProcurement/createToken')} className="fci-btn-cancel">{t('cancel', 'CANCEL')}</button>
            <button type="submit" className="fci-btn-primary">{t('submit', 'SUBMIT')}</button>
          </div>
        </form>
      </div>

      {/* Matching exact frame_400s.jpg modal: "Gross weight for truck : KA0534235 is 1000 Qtls" */}
      <SuccessModal
        isOpen={showSuccess}
        message={`Gross weight for truck : ${receipt?.truckNumber || 'KA0534235'} is ${Number(grossWeight).toFixed(0)} Qtls`}
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/recordQuality');
        }}
        onViewSlip={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/recordQuality');
        }}
        slipButtonText="SLIP"
        showSlipButton={true}
      />
    </div>
  );
};

/* =========================================================
   3. DEPOT RECORD QUALITY (frame_440s.jpg)
   ========================================================= */
export const DepotRecordQualityPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { depotReceipts, submitDepotQuality } = useProcurement();
  const { t } = useLanguage();
  const receipt = depotReceipts[0];
  const [consent, setConsent] = useState(true);
  const [remarks, setRemarks] = useState('Accepted');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitDepotQuality(receipt?.refNo || '2', remarks);
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('recordQualityTitle', 'Record Quality - MANDI / AGENCY')}</h1>
        <p className="text-xs text-gray-500">{t('recordQualitySubtitle', 'Depot Lab Technical Assistant Grain Assessment Confirmation')}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 md:p-8 w-full max-w-full overflow-hidden">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="border border-gray-200 rounded overflow-x-auto w-full max-w-full">
            <table className="w-full text-xs">
              <thead className="bg-[#CFE6D8] text-gray-900 font-bold uppercase">
                <tr>
                  <th className="p-2.5 text-left">{t('qualityParam', 'QUALITY PARAMETER')}</th>
                  <th className="p-2.5 text-center min-w-[90px]">{t('maxVal', 'MAX VALUE(%)')}</th>
                  <th className="p-2.5 text-center min-w-[120px]">{t('analysisResult', 'ANALYSIS RESULT(%)')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="p-2.5 font-medium">{t('otherFoodGrains', 'Other Food grains')}</td>
                  <td className="p-2.5 text-center font-bold">2</td>
                  <td className="p-2 text-center"><input type="number" defaultValue="1" className="w-32 px-2 py-1 text-center border rounded" /></td>
                </tr>
                <tr className="hover:bg-gray-50 bg-[#E8F5E9]/50">
                  <td className="p-2.5 font-medium">{t('damagedGrains', 'Damaged grains')}</td>
                  <td className="p-2.5 text-center font-bold">2</td>
                  <td className="p-2 text-center"><input type="number" defaultValue="1" className="w-32 px-2 py-1 text-center border rounded" /></td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-2.5 font-medium">{t('slightlyDamagedGrains', 'Slightly damaged grains')}</td>
                  <td className="p-2.5 text-center font-bold">4</td>
                  <td className="p-2 text-center"><input type="number" defaultValue="1" className="w-32 px-2 py-1 text-center border rounded" /></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">{t('qualityStatus', 'Quality Status')}</label>
              <div className="flex items-center gap-4 text-xs">
                <label className="flex items-center gap-1.5 font-bold text-emerald-800">
                  <input type="radio" name="qstat" defaultChecked className="text-[#0F623D]" />
                  <span>{t('Accepted', 'Accepted')}</span>
                </label>
                <label className="flex items-center gap-1.5 text-gray-500">
                  <input type="radio" name="qstat" className="text-[#0F623D]" />
                  <span>{t('Rejected', 'Rejected')}</span>
                </label>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-gray-800 font-medium">
              <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="w-4 h-4 text-[#0F623D] rounded" required />
              <span>{t('moistureConsent', 'Moisture has been recorded with the consent of the Shed In-charge.')} <span className="text-red-500">*</span></span>
            </label>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">{t('remarks', 'Remarks')}</label>
              <textarea rows={2} value={remarks} onChange={e => setRemarks(e.target.value)} className="fci-input" />
            </div>
          </div>

          <div className="pt-4 flex justify-center gap-4">
            <button type="button" onClick={() => onNavigate('/mandiProcurement/inWeight')} className="fci-btn-cancel">{t('cancel', 'CANCEL')}</button>
            <button type="submit" className="fci-btn-primary">{t('submit', 'SUBMIT')}</button>
          </div>
        </form>
      </div>

      <SuccessModal
        isOpen={showSuccess}
        message="Quality parameters recorded and accepted at Depot!"
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/stacking');
        }}
        showSlipButton={false}
      />
    </div>
  );
};

/* =========================================================
   4. DEPOT STACKING (frame_455s.jpg)
   ========================================================= */
export const DepotStackingPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { depotReceipts, submitStacking } = useProcurement();
  const { t } = useLanguage();
  const receipt = depotReceipts[0];
  const [shed, setShed] = useState('3');
  const [stack1, setStack1] = useState('3B01A');
  const [stack2, setStack2] = useState('3B03B');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitStacking(receipt?.refNo || '2', shed, [stack1, stack2]);
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('stackingTitle', 'Stacking - MANDI / AGENCY')}</h1>
        <p className="text-xs text-gray-500">{t('stackingSubtitle', 'Assign Commodity Bags into Dedicated Warehouse Sheds & Stack Identifiers')}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
            <div className="flex items-center gap-6 text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-gray-500">
                <input type="radio" name="stackTokenInput" disabled />
                <span>{t('scanToken', 'Scan Token')}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-bold text-emerald-900">
                <input type="radio" name="stackTokenInput" defaultChecked className="text-[#0F623D]" />
                <span>{t('enterToken', 'Enter / Select Token')}</span>
              </label>
            </div>

            <div className="w-72">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('tokenNumber', 'Token Number')} <span className="text-red-500">*</span>
              </label>
              <select className="fci-select font-bold text-emerald-900">
                <option>{receipt?.tokenNo || '95 (KA0534235)'}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('targetShed', 'Target Shed')} <span className="text-red-500">*</span>
              </label>
              <select value={shed} onChange={e => setShed(e.target.value)} className="fci-select font-bold">
                <option value="1">Shed 1 (Capacity: 2000 MT)</option>
                <option value="2">Shed 2 (Capacity: 2500 MT)</option>
                <option value="3">Shed 3 (Active Mandi Inward)</option>
                <option value="4">Shed 4 (Capacity: 1800 MT)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('stackPartition1', 'Stack Partition 1 (5 Bags / 0.25 MT)')} <span className="text-red-500">*</span>
              </label>
              <input type="text" value={stack1} onChange={e => setStack1(e.target.value)} className="fci-input font-bold font-mono text-emerald-900" required />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('stackPartition2', 'Stack Partition 2 (5 Bags / 0.25 MT)')} <span className="text-red-500">*</span>
              </label>
              <input type="text" value={stack2} onChange={e => setStack2(e.target.value)} className="fci-input font-bold font-mono text-emerald-900" required />
            </div>
          </div>

          <div className="pt-4 flex justify-center gap-4">
            <button type="button" onClick={() => onNavigate('/mandiProcurement/recordQuality')} className="fci-btn-cancel">{t('cancel', 'CANCEL')}</button>
            <button type="submit" className="fci-btn-primary">{t('submit', 'SUBMIT')}</button>
          </div>
        </form>
      </div>

      <SuccessModal
        isOpen={showSuccess}
        message={`Commodity bags stacked in Shed ${shed} (Stacks: ${stack1}, ${stack2}) successfully!`}
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/outWeight');
        }}
        showSlipButton={false}
      />
    </div>
  );
};

/* =========================================================
   5. DEPOT OUT-WEIGHT (TARE) (frame_480s.jpg & 495s.jpg)
   ========================================================= */
export const DepotOutWeightPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { depotReceipts, submitOutWeight } = useProcurement();
  const { t } = useLanguage();
  const receipt = depotReceipts[0];
  const [tareWeight, setTareWeight] = useState('900');
  const [showSuccess, setShowSuccess] = useState(false);

  const gross = receipt?.grossWeightQtls || 1000.00;
  const emptyBags = receipt?.emptyBagsWeightQtls || 0.0665;
  const net = Math.max(0, gross - (Number(tareWeight) || 0) - emptyBags);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitOutWeight(receipt?.refNo || '2', Number(tareWeight));
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('outWeightTitle', 'Out Weight - MANDI / AGENCY')}</h1>
        <p className="text-xs text-gray-500">{t('outWeightSubtitle', 'Weighbridge Empty Truck Tare Weight Logging & Net Calculation')}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
            <div className="flex items-center gap-6 text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-gray-500">
                <input type="radio" name="outTokenInput" disabled />
                <span>{t('scanToken', 'Scan Token')}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-bold text-emerald-900">
                <input type="radio" name="outTokenInput" defaultChecked className="text-[#0F623D]" />
                <span>{t('enterToken', 'Enter / Select Token')}</span>
              </label>
            </div>

            <div className="w-72">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('tokenNumber', 'Token Number')} <span className="text-red-500">*</span>
              </label>
              <select className="fci-select font-bold text-emerald-900">
                <option>{receipt?.tokenNo || '95 (KA0534235)'}</option>
              </select>
            </div>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-gray-500 mb-0.5">{t('transactionType', 'Transaction Type')}</label>
              <input type="text" value="Mandi" readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-gray-500 mb-0.5">{t('shed', 'Shed')}</label>
              <input type="text" value={receipt?.shed || '3'} readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-gray-500 mb-0.5">{t('stack', 'Stack')}</label>
              <input type="text" value={receipt?.stacks?.join(', ') || '3B01A, 3B03B'} readOnly className="fci-input-disabled font-mono" />
            </div>
            <div>
              <label className="block text-gray-500 mb-0.5">{t('Crop Year', 'Crop Year')}</label>
              <input type="text" value={receipt?.cropYear || '2021-22'} readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-gray-500 mb-0.5">{t('Marketing Season', 'Marketing Season')}</label>
              <input type="text" value="Rabi Marketing Season" readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-gray-500 mb-0.5">{t('specification', 'Specification')}</label>
              <input type="text" value="FQA" readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-gray-500 mb-0.5">{t('Commodity', 'Commodity')}</label>
              <input type="text" value={receipt?.commodity || 'Wheat'} readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-gray-500 mb-0.5">{t('bagType', 'Bag Type')}</label>
              <input type="text" value={receipt?.bagType || 'SBT'} readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-gray-500 mb-0.5">{t('noOfBags', 'No. of Bags')}</label>
              <input type="text" value={String(receipt?.noOfBags || 10)} readOnly className="fci-input-disabled font-bold" />
            </div>
          </div>

          {/* Truck Weight Breakdown (matching frame_495s.jpg) */}
          <div className="pt-4 border-t">
            <h3 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-3">{t('truckWeight', 'Truck Weight')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">{t('grossWeightInQtls', 'Gross Weight (in Qtls)')}</label>
                <input type="text" value={`${gross.toFixed(5)}`} readOnly className="fci-input-disabled font-mono font-bold" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">{t('emptyBagsWeight', 'Empty Bags Weight (in Qtls)')}</label>
                <input type="text" value={`${emptyBags.toFixed(5)}`} readOnly className="fci-input-disabled font-mono" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">{t('netWeightInQtls', 'Net Weight (in Qtls)')}</label>
                <input type="text" value={`${net.toFixed(5)}`} readOnly className="fci-input-disabled font-mono font-bold text-emerald-800" />
              </div>
            </div>

            <div className="max-w-xs">
              <label className="block text-xs font-bold text-gray-800 mb-1">
                {t('tareWeightInQtls', 'Tare Weight (in Qtls)')} <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.01"
                  value={tareWeight}
                  onChange={e => setTareWeight(e.target.value)}
                  className="fci-input font-bold font-mono text-base"
                  required
                />
                <button type="button" onClick={() => setTareWeight('')} className="p-2 border rounded hover:bg-gray-100 text-gray-500" title="clear Tare Weight">
                  ↺
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-center gap-4">
            <button type="button" onClick={() => onNavigate('/mandiProcurement/stacking')} className="fci-btn-cancel">{t('cancel', 'CANCEL')}</button>
            <button type="submit" className="fci-btn-primary">{t('submit', 'SUBMIT')}</button>
          </div>
        </form>
      </div>

      <SuccessModal
        isOpen={showSuccess}
        message={`Tare weight recorded: ${tareWeight} Qtls. Net commodity quantity confirmed: ${net.toFixed(5)} Qtls!`}
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/gatePassExit');
        }}
        showSlipButton={false}
      />
    </div>
  );
};

/* =========================================================
   6. DEPOT EXIT GATE PASS (frame_520s.jpg)
   ========================================================= */
export const DepotExitGatepassPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { depotReceipts, submitGatePassExit } = useProcurement();
  const { t } = useLanguage();
  const receipt = depotReceipts[0];
  const [showSuccess, setShowSuccess] = useState(false);
  const [showGatePassSlip, setShowGatePassSlip] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitGatePassExit(receipt?.refNo || '2');
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('gatePassExitTitle', 'Gate Pass Exit - MANDI / AGENCY')}</h1>
        <p className="text-xs text-gray-500">{t('gatePassExitSubtitle', 'Security Gate Authorization & Exit Clearance')}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4">
            <div className="flex items-center gap-6 text-xs">
              <label className="flex items-center gap-2 cursor-pointer text-gray-500">
                <input type="radio" name="gateTokenInput" disabled />
                <span>{t('scanToken', 'Scan Token')}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer font-bold text-emerald-900">
                <input type="radio" name="gateTokenInput" defaultChecked className="text-[#0F623D]" />
                <span>{t('enterToken', 'Enter / Select Token')}</span>
              </label>
            </div>

            <div className="w-72">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('tokenNumber', 'Token Number')} <span className="text-red-500">*</span>
              </label>
              <select className="fci-select font-bold text-emerald-900">
                <option>{receipt?.tokenNo || '95 (KA0534235)'}</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs text-gray-500 mb-1">{t('transactionType', 'Transaction Type')}</label>
              <input type="text" value="Mandi" readOnly className="fci-input-disabled font-medium" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">{t('shed', 'Shed')}</label>
              <input type="text" value={receipt?.shed || '3'} readOnly className="fci-input-disabled font-bold" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">{t('stack', 'Stack')}</label>
              <input type="text" value={receipt?.stacks?.join(', ') || '3B01A, 3B03B'} readOnly className="fci-input-disabled font-mono font-bold" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">{t('Crop Year', 'Crop Year')}</label>
              <input type="text" value={receipt?.cropYear || '2021-22'} readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">{t('Marketing Season', 'Marketing Season')}</label>
              <input type="text" value="Rabi Marketing Season" readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">{t('specification', 'Specification')}</label>
              <input type="text" value="FQA" readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">{t('Commodity', 'Commodity')}</label>
              <input type="text" value={receipt?.commodity || 'Wheat'} readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">{t('bagType', 'Bag Type')}</label>
              <input type="text" value={receipt?.bagType || 'SBT'} readOnly className="fci-input-disabled" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">{t('noOfBags', 'No. of Bags')}</label>
              <input type="text" value={String(receipt?.noOfBags || 10)} readOnly className="fci-input-disabled font-bold" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">{t('loadedCommodityWeight', 'Loaded commodity Weight')}</label>
              <input type="text" value="5.00000" readOnly className="fci-input-disabled font-mono font-bold text-emerald-800 text-base" />
            </div>
          </div>

          <div className="pt-4 flex justify-center gap-4">
            <button type="button" onClick={() => onNavigate('/mandiProcurement/outWeight')} className="fci-btn-cancel">{t('cancel', 'CANCEL')}</button>
            <button type="submit" className="fci-btn-primary">{t('submit', 'SUBMIT')}</button>
          </div>
        </form>
      </div>

      <SuccessModal
        isOpen={showSuccess}
        message={`Exit Gate Pass issued successfully for Truck: ${receipt?.truckNumber || 'KA0534235'}!`}
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/reports/depotDSRReport');
        }}
        onViewSlip={() => {
          setShowSuccess(false);
          setShowGatePassSlip(true);
        }}
        slipButtonText="GATE PASS"
        showSlipButton={true}
      />

      {receipt && (
        <GatePassModal
          isOpen={showGatePassSlip}
          onClose={() => {
            setShowGatePassSlip(false);
            onNavigate('/reports/depotDSRReport');
          }}
          receipt={receipt}
        />
      )}
    </div>
  );
};

/* =========================================================
   7. DAILY STATEMENT OF RECEIPT (DSR REPORT) (frame_560s.jpg)
   ========================================================= */
export const DepotDsrReportPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { getDsrRows } = useProcurement();
  const { t } = useLanguage();
  const rows = getDsrRows();

  const totalBags = rows.reduce((acc, r) => acc + r.transBags, 0);
  const totalNettMT = rows.reduce((acc, r) => acc + r.transNettMT, 0);

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      <div className="flex justify-between items-center no-print">
        <div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('depotReports', 'Depot Reports')}</h1>
          <p className="text-xs text-gray-500">{t('depotReportsSubtitle', 'Official Daily Statement of Receipt (DSR) by Shed & Stack')}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="fci-btn-secondary"
          >
            <Printer className="w-3.5 h-3.5" /> {t('printDsr', 'Print DSR')}
          </button>
          <button
            onClick={() => onNavigate('/home')}
            className="fci-btn-primary"
          >
            {t('returnToDashboard', 'Return to Dashboard')}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 md:p-8 w-full max-w-full overflow-hidden">
        {/* Report Header (matching frame_560s.jpg) */}
        <div className="text-center pb-4 mb-4 border-b">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
            {t('dsrReportHeader', 'DAILY STATEMENT OF RECEIPT (DSR) FROM 02-11-2025 TO 02-11-2025')}
          </h2>
          <p className="text-xs font-semibold text-emerald-800 mt-1">
            {t('Commodity', 'Commodity')} : Wheat
          </p>
        </div>

        {/* DSR Table matching frame_560s.jpg */}
        <div className="overflow-x-auto border border-gray-300 rounded">
          <table className="w-full text-xs">
            <thead className="bg-[#0F623D] text-white uppercase text-[11px]">
              <tr>
                <th className="p-2.5 border border-[#0A4A2D] text-left">{t('shedStack', 'Shed/Stack')}</th>
                <th className="p-2.5 border border-[#0A4A2D] text-left">{t('sourceOfReceipt', 'Source of Receipt')}</th>
                <th className="p-2.5 border border-[#0A4A2D] text-center">{t('variety', 'Variety')}</th>
                <th className="p-2.5 border border-[#0A4A2D] text-center">{t('cropYear', 'Crop Year')}</th>
                <th className="p-2.5 border border-[#0A4A2D] text-center">{t('bagType', 'Bag Type')}</th>
                <th className="p-2.5 border border-[#0A4A2D] text-center">{t('transBags', 'Trans. Bags')}</th>
                <th className="p-2.5 border border-[#0A4A2D] text-right">{t('transNett', 'Trans. Nett. (MT)')}</th>
                <th className="p-2.5 border border-[#0A4A2D] text-center">{t('truckNumber', 'Truck Number')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-800">
              {rows.map((row, idx) => (
                <React.Fragment key={idx}>
                  <tr className="hover:bg-gray-50">
                    <td className="p-2.5 border font-semibold text-emerald-900">{row.shedStack}</td>
                    <td className="p-2.5 border text-gray-500">{row.sourceOfReceipt}</td>
                    <td className="p-2.5 border text-center">{row.variety}</td>
                    <td className="p-2.5 border text-center">{row.cropYear}</td>
                    <td className="p-2.5 border text-center">{row.bagType}</td>
                    <td className="p-2.5 border text-center font-bold">{row.transBags}</td>
                    <td className="p-2.5 border text-right font-mono font-semibold">{row.transNettMT.toFixed(5)}</td>
                    <td className="p-2.5 border text-center font-mono font-bold text-gray-700">{row.truckNumber}</td>
                  </tr>
                  <tr className="bg-gray-50/80 font-semibold text-[11px]">
                    <td colSpan={5} className="p-1.5 border text-right text-gray-600">{t('total', 'Total:')}</td>
                    <td className="p-1.5 border text-center text-gray-800">{row.transBags}</td>
                    <td className="p-1.5 border text-right font-mono text-gray-800">{row.transNettMT.toFixed(5)}</td>
                    <td className="p-1.5 border"></td>
                  </tr>
                </React.Fragment>
              ))}

              {/* Grand Total Row (matching frame_560s.jpg) */}
              <tr className="bg-[#CFE6D8] font-extrabold text-gray-900 text-xs">
                <td colSpan={5} className="p-2.5 border border-gray-300 text-right uppercase">
                  {t('grandTotal', 'Grand Total:')}
                </td>
                <td className="p-2.5 border border-gray-300 text-center text-emerald-900 text-sm">
                  {totalBags}
                </td>
                <td className="p-2.5 border border-gray-300 text-right font-mono text-emerald-900 text-sm">
                  {totalNettMT.toFixed(5)}
                </td>
                <td className="p-2.5 border border-gray-300 text-center">
                  MT
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex justify-between items-center text-xs text-gray-500 pt-4 border-t">
          <span>{t('preparedBy', 'Prepared by: Shed In-charge')}</span>
          <span>{t('verifiedBy', 'Verified by: Manager (Depot), FCI FSD Karnal')}</span>
        </div>
      </div>
    </div>
  );
};
