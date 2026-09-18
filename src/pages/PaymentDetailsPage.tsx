import React, { useState, useEffect } from 'react';
import { useProcurement } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';
import { SuccessModal } from '../components/common/SuccessModal';
import { FarmerPaymentSlipModal } from '../components/slips/FarmerPaymentSlipModal';

export const PaymentDetailsPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { tokens, submitPayment, activeMandi, getMspForCommodity } = useProcurement();
  const { t } = useLanguage();

  const [selectedTokenNo, setSelectedTokenNo] = useState<string>(tokens[0]?.tokenNo || '7');
  const token = tokens.find(t => t.tokenNo === selectedTokenNo) || tokens[0];

  const quantity = token?.weighment?.quantityQtls || 5;
  const noOfBags = token?.weighment?.noOfBags || 10;

  const defaultMsp = getMspForCommodity(token?.commodity || 'Wheat');
  const [mspRate, setMspRate] = useState<string>(() => String(defaultMsp));
  const [deductions, setDeductions] = useState('100');
  const [paymentStatus, setPaymentStatus] = useState<'Pending' | 'Success' | 'Paid'>('Pending');

  const [showSuccess, setShowSuccess] = useState(false);
  const [showSlip, setShowSlip] = useState(false);

  // Calculate Net Amount: (MSP * Quantity) - Deductions
  const netAmount = Math.max(0, (Number(mspRate) || 0) * quantity - (Number(deductions) || 0));

  useEffect(() => {
    if (token?.payment) {
      setMspRate(String(token.payment.mspPerQtl));
      setDeductions(String(token.payment.deductions));
      setPaymentStatus(token.payment.status);
    } else if (token) {
      const rate = getMspForCommodity(token.commodity || 'Wheat');
      setMspRate(String(rate));
    }
  }, [selectedTokenNo, token]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitPayment(token.id, {
      mspPerQtl: Number(mspRate),
      deductions: Number(deductions),
      netAmount,
      status: 'Success',
      paidAt: new Date().toLocaleString(),
      slipNo: `SLIP-${token.mandiName?.substring(0, 3).toUpperCase() || 'MND'}-${token.tokenNo}`
    });
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('updatePaymentDetailsFor', 'Update Payment Details For')} {activeMandi.name}</h1>
        <p className="text-xs text-gray-500">{t('mspSettlementSubtitle', 'MSP Settlement, DBT Disbursement & Farmer Payment Voucher')}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Row 1: Token select */}
          <div className="max-w-xs">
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

          {/* Row 2: Metadata */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('farmerNameRegNo', 'Farmer Name - Registration Number')}
              </label>
              <input
                type="text"
                value={`${token?.farmerName || 'Karnal Farmer'}-${token?.farmerRegNo || 'f_hr070001'}`}
                readOnly
                className="fci-input-disabled"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('commodityVariety', 'Commodity / Variety')}
              </label>
              <input
                type="text"
                value={`${token?.commodity || 'Wheat'}/${token?.variety || 'Not Applicable'}`}
                readOnly
                className="fci-input-disabled"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('marketingSeasonSpec', 'Marketing Season / Specification')}
              </label>
              <input
                type="text"
                value={`RMS ${token?.cropYear || '2021-22'}/${token?.quality?.specification || 'FQA'}`}
                readOnly
                className="fci-input-disabled"
              />
            </div>
          </div>

          {/* Row 3: Weighment & Calculations */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('bagsQtls', 'No Of Bags / Quantity (Qtls)')}
              </label>
              <input
                type="text"
                value={`${noOfBags}/${quantity}`}
                readOnly
                className="fci-input-disabled font-bold text-emerald-800"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('mspPerQtl', 'MSP (Per Quintal)')} <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={mspRate}
                onChange={e => setMspRate(e.target.value)}
                className="fci-input font-bold text-gray-900"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('deductions', 'Deductions')}
              </label>
              <input
                type="number"
                value={deductions}
                onChange={e => setDeductions(e.target.value)}
                className="fci-input font-bold text-red-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">
                {t('netAmount', 'Net Amount')}
              </label>
              <input
                type="text"
                value={`₹ ${netAmount.toLocaleString('en-IN')}`}
                readOnly
                className="fci-input-disabled font-extrabold text-emerald-900 text-base bg-emerald-50 border-emerald-300"
              />
            </div>
          </div>

          {/* Row 4: Status */}
          <div className="max-w-xs">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              {t('paymentStatus', 'Payment Status')} <span className="text-red-500">*</span>
            </label>
            <select
              value={paymentStatus}
              onChange={e => setPaymentStatus(e.target.value as any)}
              className="fci-select font-semibold"
              required
            >
              <option value="Pending">{t('pending', 'Pending')}</option>
              <option value="Success">{t('successDbt', 'Success (Direct Bank DBT)')}</option>
              <option value="Paid">{t('paid', 'Paid')}</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="pt-6 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/mandiProcurement/updateWeighment')}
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

      {/* Success Modal matching frame_240s.jpg with OK & SLIP buttons! */}
      <SuccessModal
        isOpen={showSuccess}
        message="Payment details updated successfully"
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/viewMandiBalance');
        }}
        onViewSlip={() => {
          setShowSuccess(false);
          setShowSlip(true);
        }}
        slipButtonText="SLIP"
        showSlipButton={true}
      />

      {/* Printable Slip Modal */}
      {token && (
        <FarmerPaymentSlipModal
          isOpen={showSlip}
          onClose={() => {
            setShowSlip(false);
            onNavigate('/mandiProcurement/viewMandiBalance');
          }}
          token={token}
        />
      )}
    </div>
  );
};
