import React from 'react';
import { Printer, X, CheckCircle } from 'lucide-react';
import { DepotReceipt } from '../../types';
import { FciLogo } from '../common/FciLogo';

interface GatePassModalProps {
  isOpen: boolean;
  onClose: () => void;
  receipt: DepotReceipt;
}

export const GatePassModal: React.FC<GatePassModalProps> = ({
  isOpen,
  onClose,
  receipt
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-6 relative border border-gray-200">
        <div className="flex justify-between items-center pb-4 border-b border-gray-200 no-print">
          <h3 className="font-bold text-gray-800 text-base flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-600" />
            Depot Exit Gate Pass
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white text-xs font-semibold rounded shadow transition-all"
            >
              <Printer className="w-4 h-4" /> Print Gate Pass
            </button>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="mt-4 p-6 border-2 border-emerald-600 rounded-lg bg-white text-xs text-gray-800">
          <div className="flex justify-between items-center border-b pb-3 mb-3">
            <div className="flex items-center gap-3">
              <FciLogo size="md" />
              <div>
                <h2 className="text-sm font-bold text-[#0F623D]">FOOD CORPORATION OF INDIA</h2>
                <p className="text-[11px] font-semibold text-gray-600">DEPOT EXIT GATE PASS - MANDI INWARD</p>
                <p className="text-[10px] text-gray-500">Location: FSD Karnal Depot</p>
              </div>
            </div>
            <div className="text-right">
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-xs font-bold rounded">
                GATE PASS VALIDATED
              </span>
              <p className="text-[11px] font-mono mt-1">Token: {receipt.tokenNo}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 py-2 border-b">
            <div>
              <p className="text-gray-500">Vehicle / Truck Number:</p>
              <p className="font-bold text-gray-900 text-sm">{receipt.truckNumber}</p>
              <p className="text-gray-500 mt-2">Transporter:</p>
              <p className="font-semibold text-gray-800">{receipt.transporterName}</p>
              <p className="text-gray-500 mt-2">Origin Mandi:</p>
              <p className="font-semibold text-gray-800">{receipt.mandiName}</p>
            </div>
            <div>
              <p className="text-gray-500">Assigned Shed & Stacks:</p>
              <p className="font-bold text-emerald-800 text-sm">
                Shed {receipt.shed || '3'} | Stacks: {receipt.stacks?.join(', ') || '3B01A, 3B03B'}
              </p>
              <p className="text-gray-500 mt-2">Commodity / Variety:</p>
              <p className="font-semibold text-gray-800">{receipt.commodity} / {receipt.variety}</p>
              <p className="text-gray-500 mt-2">Total Unloaded Bags:</p>
              <p className="font-bold text-gray-900">{receipt.noOfBags} Bags ({receipt.bagType})</p>
            </div>
          </div>

          {/* Weighment Summary */}
          <div className="my-3 bg-gray-50 p-3 rounded border text-xs">
            <h4 className="font-bold text-gray-800 mb-2 border-b pb-1">Depot Weighbridge Summary</h4>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white p-2 rounded border">
                <p className="text-[10px] text-gray-500 uppercase">Gross Weight</p>
                <p className="font-bold text-gray-800 text-sm">{receipt.grossWeightQtls || 1000.00} Qtls</p>
              </div>
              <div className="bg-white p-2 rounded border">
                <p className="text-[10px] text-gray-500 uppercase">Tare Weight</p>
                <p className="font-bold text-gray-800 text-sm">{receipt.tareWeightQtls || 900.00} Qtls</p>
              </div>
              <div className="bg-emerald-50 p-2 rounded border border-emerald-200">
                <p className="text-[10px] text-emerald-800 uppercase font-semibold">Net Commodity Weight</p>
                <p className="font-bold text-emerald-800 text-sm">{receipt.netWeightQtls || 99.9335} Qtls</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-end pt-4 border-t text-center">
            <div>
              <div className="w-24 h-6 border-b border-gray-400"></div>
              <p className="mt-1 font-semibold text-[11px]">Weighbridge In-Charge</p>
            </div>
            <div>
              <div className="w-24 h-6 border-b border-gray-400"></div>
              <p className="mt-1 font-semibold text-[11px]">Shed In-Charge</p>
            </div>
            <div>
              <div className="w-24 h-6 border-b border-gray-400"></div>
              <p className="mt-1 font-semibold text-[11px]">Security Gate Officer</p>
            </div>
          </div>
        </div>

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
