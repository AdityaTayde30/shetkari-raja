import React, { useState, useEffect } from 'react';
import { useProcurement } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';
import { SuccessModal } from '../components/common/SuccessModal';

export const UpdateWeighmentPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { tokens, submitWeighment } = useProcurement();
  const { t } = useLanguage();

  const [selectedTokenNo, setSelectedTokenNo] = useState<string>(tokens[0]?.tokenNo || '7');
  const token = tokens.find(t => t.tokenNo === selectedTokenNo) || tokens[0];

  const [bagType, setBagType] = useState('SBT[580]');
  const [bagWeightGrams, setBagWeightGrams] = useState(580);
  const [noOfBags, setNoOfBags] = useState('10');
  const [quantityQtls, setQuantityQtls] = useState('5');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (token?.weighment) {
      setBagType(token.weighment.bagType);
      setBagWeightGrams(token.weighment.bagWeightGrams);
      setNoOfBags(String(token.weighment.noOfBags));
      setQuantityQtls(String(token.weighment.quantityQtls));
    }
  }, [selectedTokenNo, token]);

  const handleBagTypeChange = (type: string) => {
    setBagType(type);
    if (type.includes('580')) setBagWeightGrams(580);
    else if (type.includes('665')) setBagWeightGrams(665);
    else setBagWeightGrams(500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitWeighment(token.id, {
      bagType,
      bagWeightGrams,
      noOfBags: Number(noOfBags),
      quantityQtls: Number(quantityQtls),
      weighedAt: new Date().toLocaleString()
    });
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('weighmentTitle', 'Electronic Weighbridge - Update Weighment')}</h1>
        <p className="text-xs text-gray-500">{t('weighmentSubtitle', 'Gross Procurement Scale Weight and Bag Tare Registration')}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Row 1: Token & Farmer metadata */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('tokenNumber', 'Token Number')} <span className="text-red-500">*</span>
              </label>
              <select
                value={selectedTokenNo}
                onChange={e => setSelectedTokenNo(e.target.value)}
                className="fci-select font-bold text-emerald-800"
                required
              >
                {tokens.map(t => (
                  <option key={t.id} value={t.tokenNo}>
                    {t.tokenNo} ({t.farmerName})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('farmerRegNo', 'Farmer Registration Number')}
              </label>
              <input
                type="text"
                value={token?.farmerRegNo || ''}
                readOnly
                className="fci-input-disabled font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('farmerName', 'Farmer Name')}
              </label>
              <input
                type="text"
                value={token?.farmerName || ''}
                readOnly
                className="fci-input-disabled"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('cropYear', 'Crop Year')}
              </label>
              <input
                type="text"
                value={token?.cropYear || '2021-22'}
                readOnly
                className="fci-input-disabled"
              />
            </div>
          </div>

          {/* Row 2: Marketing details */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('marketingSeason', 'Marketing Season')}
              </label>
              <input
                type="text"
                value={token?.marketingSeason || 'RMS-RABI'}
                readOnly
                className="fci-input-disabled"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('commodity', 'Commodity')}
              </label>
              <input
                type="text"
                value={token?.commodity || 'Wheat'}
                readOnly
                className="fci-input-disabled"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('variety', 'Variety')}
              </label>
              <input
                type="text"
                value={token?.variety || 'Not Applicable'}
                readOnly
                className="fci-input-disabled"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('moisture', 'Moisture')}
              </label>
              <input
                type="text"
                value={token?.quality?.moisture || '9'}
                readOnly
                className="fci-input-disabled font-bold"
              />
            </div>
          </div>

          {/* Row 3: Bag Type & Bag Weight */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('bagType', 'Bag Type')} <span className="text-red-500">*</span>
              </label>
              <select
                value={bagType}
                onChange={e => handleBagTypeChange(e.target.value)}
                className="fci-select font-semibold"
                required
              >
                <option value="SBT[580]">SBT[580] (Standard Bag Tare)</option>
                <option value="SBT[665]">SBT[665] (Jute Gunny Bag)</option>
                <option value="HDPE[500]">HDPE[500] (Poly Bag)</option>
              </select>
            </div>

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
                className="fci-input font-bold text-gray-900"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('quantityQtls', 'Quantity (Qtls)')} <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                value={quantityQtls}
                onChange={e => setQuantityQtls(e.target.value)}
                className="fci-input font-bold text-emerald-800 text-base"
                required
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="pt-6 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/mandiProcurement/qualityCheck')}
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
        message={`Weighment updated successfully: ${noOfBags} Bags (${quantityQtls} Qtls)!`}
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/paymentDetails');
        }}
        showSlipButton={false}
      />
    </div>
  );
};
