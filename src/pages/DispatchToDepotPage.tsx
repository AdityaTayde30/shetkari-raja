import React, { useState } from 'react';
import { useProcurement } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';
import { SuccessModal } from '../components/common/SuccessModal';
import { DispatchTruckChitModal } from '../components/slips/DispatchTruckChitModal';
import { DispatchChit } from '../types';

export const DispatchToDepotPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { generateDispatchChit, currentUser } = useProcurement();
  const { t } = useLanguage();

  const [mandiName] = useState('KarnalMandi01');
  const [mandiDistrict] = useState('Karnal');
  const [cropYear, setCropYear] = useState('2021-22');
  const [seasonType, setSeasonType] = useState('RMS-RABI');
  const [agencyInvolved, setAgencyInvolved] = useState('AgencyKarnal');
  const [commodity, setCommodity] = useState('Wheat');
  const [variety, setVariety] = useState('Not Applicable');
  const [specification, setSpecification] = useState('FQA');
  const [bagType, setBagType] = useState('SBT[580]');
  const [bagWeightGrams, setBagWeightGrams] = useState(580);
  const [noOfBags, setNoOfBags] = useState('10');
  const [declaredQuantityQtls, setDeclaredQuantityQtls] = useState('5');
  const [truckNumber, setTruckNumber] = useState('KA0534235');
  const [transportContractor, setTransportContractor] = useState('RAM Logistics Pvt Ltd');
  const [remarks, setRemarks] = useState('Direct dispatch to Karnal Depot');

  const [generatedChit, setGeneratedChit] = useState<DispatchChit | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showSlip, setShowSlip] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refNo = String(Math.floor(Math.random() * 5) + 2);
    const newChit = generateDispatchChit({
      refNo,
      mandiName,
      mandiDistrict,
      cropYear,
      seasonType,
      agencyInvolved,
      commodity,
      variety,
      specification,
      bagType,
      bagWeightGrams,
      noOfBags: Number(noOfBags),
      declaredQuantityQtls: Number(declaredQuantityQtls),
      truckNumber,
      transportContractor,
      taName: currentUser?.username || 'user40_TA_Karnal',
      remarks
    });
    setGeneratedChit(newChit);
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('dispatchChit', 'Generate Dispatch Truck Chit')}</h1>
        <p className="text-xs text-gray-500">{t('dispatchChitSubtitle', 'Mandi Outward Movement & Depot Delivery Challan Generation')}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Row 1: Mandi & Crop */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('mandiName', 'Mandi Name')}
              </label>
              <input
                type="text"
                value={mandiName}
                readOnly
                className="fci-input-disabled font-semibold text-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('mandiDistrict', 'Mandi District')}
              </label>
              <input
                type="text"
                value={mandiDistrict}
                readOnly
                className="fci-input-disabled font-semibold text-gray-800"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('cropYear', 'Crop Year')} <span className="text-red-500">*</span>
              </label>
              <select
                value={cropYear}
                onChange={e => setCropYear(e.target.value)}
                className="fci-select font-semibold"
                required
              >
                <option value="2021-22">2021-22</option>
                <option value="2022-23">2022-23</option>
                <option value="2023-24">2023-24</option>
              </select>
            </div>
          </div>

          {/* Row 2: Season, Agency, Commodity */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('seasonType', 'Season Type')} <span className="text-red-500">*</span>
              </label>
              <select
                value={seasonType}
                onChange={e => setSeasonType(e.target.value)}
                className="fci-select"
                required
              >
                <option value="RMS-RABI">RMS-RABI</option>
                <option value="KMS-KHARIF">KMS-KHARIF</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('agencyInvolved', 'Agency Involved')} <span className="text-red-500">*</span>
              </label>
              <select
                value={agencyInvolved}
                onChange={e => setAgencyInvolved(e.target.value)}
                className="fci-select font-semibold"
                required
              >
                <option value="AgencyKarnal">AgencyKarnal</option>
                <option value="Suresh Sharma FPS">Suresh Sharma FPS</option>
                <option value="FOOD & SUPPLY DEPARTMENT">FOOD & SUPPLY DEPARTMENT</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('commodity', 'Commodity')} <span className="text-red-500">*</span>
              </label>
              <select
                value={commodity}
                onChange={e => setCommodity(e.target.value)}
                className="fci-select"
                required
              >
                <option value="Wheat">Wheat</option>
                <option value="Raw Rice">Raw Rice</option>
              </select>
            </div>
          </div>

          {/* Row 3: Variety, Spec, Bag Type */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('variety', 'Variety')} <span className="text-red-500">*</span>
              </label>
              <select
                value={variety}
                onChange={e => setVariety(e.target.value)}
                className="fci-select"
                required
              >
                <option value="Not Applicable">Not Applicable</option>
                <option value="PBW 343">PBW 343</option>
                <option value="HD 2967">HD 2967</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('specification', 'Specification')} <span className="text-red-500">*</span>
              </label>
              <select
                value={specification}
                onChange={e => setSpecification(e.target.value)}
                className="fci-select"
                required
              >
                <option value="FQA">FQA (Fair Average Quality)</option>
                <option value="URS">URS (Under Relaxed Specifications)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('bagType', 'Bag Type')} <span className="text-red-500">*</span>
              </label>
              <select
                value={bagType}
                onChange={e => {
                  setBagType(e.target.value);
                  setBagWeightGrams(e.target.value.includes('665') ? 665 : 580);
                }}
                className="fci-select"
                required
              >
                <option value="SBT[580]">SBT[580] (Standard Bag Tare)</option>
                <option value="SBT[665]">SBT[665] (Jute Gunny)</option>
              </select>
            </div>
          </div>

          {/* Row 4: Bag Weight, Bags, Declared Qtls, Truck Number */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('bagWeightGrams', 'Bag Weight (grams)')}
              </label>
              <input
                type="number"
                value={bagWeightGrams}
                readOnly
                className="fci-input-disabled font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('noOfBags', 'No. of Bags')} <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={noOfBags}
                onChange={e => setNoOfBags(e.target.value)}
                className="fci-input font-bold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('declaredQuantityQtls', 'Declared Quantity (Qtls)')} <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={declaredQuantityQtls}
                onChange={e => setDeclaredQuantityQtls(e.target.value)}
                className="fci-input font-bold text-emerald-800"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('truckNumber', 'Truck Number')} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={truckNumber}
                onChange={e => setTruckNumber(e.target.value)}
                className="fci-input font-mono font-bold uppercase text-emerald-900"
                placeholder="KA0534235"
                required
              />
            </div>
          </div>

          {/* Row 5: Contractor & Remarks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('transportContractor', 'Transport Contractor')} <span className="text-red-500">*</span>
              </label>
              <select
                value={transportContractor}
                onChange={e => setTransportContractor(e.target.value)}
                className="fci-select font-semibold"
                required
              >
                <option value="RAM Logistics Pvt Ltd">RAM Logistics Pvt Ltd</option>
                <option value="Haryana Roadways Transport">Haryana Roadways Transport</option>
                <option value="Northern Express Cargo">Northern Express Cargo</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('remarks', 'Remarks')}
              </label>
              <input
                type="text"
                value={remarks}
                onChange={e => setRemarks(e.target.value)}
                className="fci-input"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="pt-6 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/mandiProcurement/viewMandiBalance')}
              className="fci-btn-cancel"
            >
              {t('cancel', 'CANCEL')}
            </button>
            <button
              type="submit"
              className="fci-btn-primary"
            >
              {t('submit', 'SUBMIT')}
            </button>
          </div>
        </form>
      </div>

      <SuccessModal
        isOpen={showSuccess}
        message={`Dispatch Truck Chit generated successfully for Truck: ${truckNumber}! (Reference No: ${generatedChit?.refNo || '2'})`}
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/createToken');
        }}
        onViewSlip={() => {
          setShowSuccess(false);
          setShowSlip(true);
        }}
        slipButtonText="TRUCK CHIT"
        showSlipButton={true}
      />

      {generatedChit && (
        <DispatchTruckChitModal
          isOpen={showSlip}
          onClose={() => {
            setShowSlip(false);
            onNavigate('/mandiProcurement/createToken');
          }}
          chit={generatedChit}
        />
      )}
    </div>
  );
};
