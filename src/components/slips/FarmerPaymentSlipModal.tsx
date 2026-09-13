import React from 'react';
import { Printer, X } from 'lucide-react';
import { MandiToken } from '../../types';
import { FciLogo } from '../common/FciLogo';

interface FarmerPaymentSlipModalProps {
  isOpen: boolean;
  onClose: () => void;
  token: MandiToken;
}

export const FarmerPaymentSlipModal: React.FC<FarmerPaymentSlipModalProps> = ({
  isOpen,
  onClose,
  token
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const payment = token.payment || {
    mspPerQtl: 560,
    deductions: 100,
    netAmount: 2700,
    status: 'Success',
    slipNo: `SLIP-KRN-${token.tokenNo}`
  };

  const weighment = token.weighment || {
    bagType: 'SBT[580]',
    bagWeightGrams: 580,
    noOfBags: 10,
    quantityQtls: 5
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-6 relative border border-gray-200">
        {/* Header Action Buttons */}
        <div className="flex justify-between items-center pb-4 border-b border-gray-200 no-print">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
            <h3 className="font-bold text-gray-800 text-base">Farmer Procurement Payment Voucher</h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white text-xs font-semibold rounded shadow transition-all"
            >
              <Printer className="w-4 h-4" /> Print Slip
            </button>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Slip Content */}
        <div className="mt-4 p-6 border-2 border-dashed border-gray-300 rounded-lg bg-[#FCFDFD] text-sm text-gray-800">
          {/* Organization Header */}
          <div className="flex items-center justify-between border-b pb-4 mb-4">
            <div className="flex items-center gap-3">
              <FciLogo size="lg" />
              <div>
                <h2 className="text-base font-bold text-[#0F623D] tracking-wide">
                  FOOD CORPORATION OF INDIA
                </h2>
                <p className="text-xs font-semibold text-gray-600">
                  भारतीय खाद्य निगम | शेतकरी राजा Procurement System
                </p>
                <p className="text-[11px] text-gray-500">
                  Mandi Center: <span className="font-bold text-gray-800">{token.mandiName}</span> | Haryana Region
                </p>
              </div>
            </div>
            <div className="text-right">
              <span className="inline-block px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded">
                PAYMENT RECEIPT
              </span>
              <p className="text-[11px] text-gray-500 mt-1">Slip #: {payment.slipNo || `SLIP-${token.tokenNo}`}</p>
              <p className="text-[11px] text-gray-500">Date: {token.scheduleDate} {token.scheduledTime}</p>
            </div>
          </div>

          {/* Farmer & Token Details Grid */}
          <div className="grid grid-cols-2 gap-4 py-2 border-b text-xs">
            <div>
              <p className="text-gray-500">Farmer Registration No:</p>
              <p className="font-bold text-gray-900 text-sm">{token.farmerRegNo}</p>
              <p className="text-gray-500 mt-2">Farmer Name:</p>
              <p className="font-bold text-gray-900">{token.farmerName}</p>
              <p className="text-gray-500 mt-2">Address:</p>
              <p className="font-medium text-gray-800">{token.farmerAddress}</p>
            </div>
            <div>
              <p className="text-gray-500">Token Number:</p>
              <p className="font-bold text-emerald-700 text-base">#{token.tokenNo}</p>
              <p className="text-gray-500 mt-2">Crop Year & Season:</p>
              <p className="font-bold text-gray-900">{token.cropYear} / {token.marketingSeason}</p>
              <p className="text-gray-500 mt-2">Mobile Number:</p>
              <p className="font-medium text-gray-800">{token.farmerMobile}</p>
            </div>
          </div>

          {/* Commodity & Weighment Table */}
          <table className="w-full my-4 text-xs border border-gray-200">
            <thead className="bg-[#CFE6D8] text-gray-900">
              <tr>
                <th className="p-2 text-left border">Commodity / Variety</th>
                <th className="p-2 text-left border">Quality Spec</th>
                <th className="p-2 text-center border">Bag Type</th>
                <th className="p-2 text-center border">No. of Bags</th>
                <th className="p-2 text-right border">Quantity (Qtls)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2 border font-medium">{token.commodity} / {token.variety}</td>
                <td className="p-2 border font-medium">{token.quality?.specification || 'FQA'}</td>
                <td className="p-2 border text-center">{weighment.bagType}</td>
                <td className="p-2 border text-center font-bold">{weighment.noOfBags}</td>
                <td className="p-2 border text-right font-bold text-emerald-800">{weighment.quantityQtls} Qtls</td>
              </tr>
            </tbody>
          </table>

          {/* Payment Calculation Box */}
          <div className="bg-[#F0F6F2] p-3 rounded border border-[#CFE6D8] text-xs">
            <div className="flex justify-between py-1 border-b border-gray-200">
              <span className="text-gray-600">MSP Rate (Per Quintal):</span>
              <span className="font-bold text-gray-900">₹ {payment.mspPerQtl.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-200">
              <span className="text-gray-600">Gross Payable Amount ({weighment.quantityQtls} Qtls × ₹{payment.mspPerQtl}):</span>
              <span className="font-bold text-gray-900">₹ {(payment.mspPerQtl * weighment.quantityQtls).toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-gray-200 text-rose-700">
              <span>Statutory Deductions / Charges:</span>
              <span className="font-bold">- ₹ {payment.deductions.toFixed(2)}</span>
            </div>
            <div className="flex justify-between pt-2 text-sm font-extrabold text-[#0F623D]">
              <span>NET DISBURSEMENT AMOUNT:</span>
              <span className="text-base">₹ {payment.netAmount.toLocaleString('en-IN')}.00</span>
            </div>
            <div className="mt-2 text-[11px] text-gray-500 flex items-center justify-between">
              <span>Status: <strong className="text-emerald-700 uppercase">{payment.status} (Direct DBT to Aadhaar Linked Bank)</strong></span>
            </div>
          </div>

          {/* Signatures & Barcode */}
          <div className="mt-8 flex justify-between items-end pt-4 border-t border-gray-200 text-center text-xs">
            <div>
              <div className="w-28 h-8 mx-auto border-b border-gray-400"></div>
              <p className="mt-1 font-semibold text-gray-700">Farmer Signature / Thumb</p>
            </div>
            <div className="font-mono text-[10px] text-gray-400">
              ||||||| | ||||| |||| |||||||| ||||
              <p>SHETKARI-RAJA-{token.tokenNo}</p>
            </div>
            <div>
              <div className="w-28 h-8 mx-auto border-b border-gray-400"></div>
              <p className="mt-1 font-semibold text-gray-700">Mandi Officer / TA Sign</p>
            </div>
          </div>
        </div>

        {/* Close button */}
        <div className="mt-4 flex justify-end no-print">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded text-sm transition-all"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
