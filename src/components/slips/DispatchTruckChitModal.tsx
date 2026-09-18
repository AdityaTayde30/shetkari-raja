import React from 'react';
import { Printer, X } from 'lucide-react';
import { DispatchChit } from '../../types';
import { FciLogo } from '../common/FciLogo';
import { useLanguage } from '../../context/LanguageContext';

interface DispatchTruckChitModalProps {
  isOpen: boolean;
  onClose: () => void;
  chit: DispatchChit;
}

export const DispatchTruckChitModal: React.FC<DispatchTruckChitModalProps> = ({
  isOpen,
  onClose,
  chit
}) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full p-6 relative border border-gray-200">
        <div className="flex justify-between items-center pb-4 border-b border-gray-200 no-print">
          <h3 className="font-bold text-gray-800 text-base flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
            {t('dispatchTruckChit', 'Dispatch Truck Chit (Challan)')}
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white text-xs font-semibold rounded shadow transition-all"
            >
              <Printer className="w-4 h-4" /> {t('printTruckChit', 'Print Truck Chit')}
            </button>
            <button
              onClick={onClose}
              className="p-1 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="mt-4 p-6 border-2 border-gray-400 rounded-lg bg-white text-xs text-gray-800">
          <div className="flex justify-between items-center border-b-2 pb-3 mb-3">
            <div className="flex items-center gap-3">
              <FciLogo size="md" />
              <div>
                <h2 className="text-sm font-bold text-[#0F623D]">{t('fciGovtIndia', 'FOOD CORPORATION OF INDIA')}</h2>
                <p className="text-[11px] font-semibold text-gray-600">{t('mandiDispatchTruckChit', 'MANDI DISPATCH TRUCK CHIT')}</p>
              </div>
            </div>
            <div className="text-right font-mono">
              <p className="text-sm font-bold text-red-600">{t('refNo', 'REF NO')}: {chit.refNo}</p>
              <p className="text-[10px] text-gray-500">{t('date', 'Date')}: {chit.dispatchDate}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 py-2 border-b">
            <div>
              <p className="text-gray-500">{t('mandiNameConsignor', 'Mandi Name (Consignor)')}:</p>
              <p className="font-bold text-gray-900">{chit.mandiName} ({chit.mandiDistrict})</p>
              <p className="text-gray-500 mt-2">{t('procuringAgency', 'Procuring Agency')}:</p>
              <p className="font-semibold text-gray-800">{chit.agencyInvolved}</p>
              <p className="text-gray-500 mt-2">{t('technicalAssistant', 'Technical Assistant')}:</p>
              <p className="font-semibold text-gray-800">{chit.taName}</p>
            </div>
            <div>
              <p className="text-gray-500">{t('assignedTruckNumber', 'Assigned Truck Number')}:</p>
              <p className="font-bold text-emerald-800 text-sm bg-emerald-50 px-2 py-0.5 inline-block rounded border border-emerald-200">
                {chit.truckNumber}
              </p>
              <p className="text-gray-500 mt-2">{t('transportContractor', 'Transport Contractor')}:</p>
              <p className="font-semibold text-gray-800">{chit.transportContractor}</p>
              <p className="text-gray-500 mt-2">{t('destinationDepot', 'Destination Depot')}:</p>
              <p className="font-bold text-gray-900">Karnal FSD Depot</p>
            </div>
          </div>

          <table className="w-full my-3 border border-gray-300">
            <thead className="bg-[#CFE6D8] text-gray-900">
              <tr>
                <th className="p-1.5 border text-left">{t('commodity', 'Commodity')}</th>
                <th className="p-1.5 border text-center">{t('season', 'Season')}</th>
                <th className="p-1.5 border text-center">{t('bagType', 'Bag Type')}</th>
                <th className="p-1.5 border text-center">{t('noOfBags', 'No. of Bags')}</th>
                <th className="p-1.5 border text-right">{t('declaredQuantity', 'Declared Quantity')}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-1.5 border font-semibold">{t(chit.commodity, chit.commodity)} ({chit.specification})</td>
                <td className="p-1.5 border text-center">{chit.seasonType} {chit.cropYear}</td>
                <td className="p-1.5 border text-center">{chit.bagType}</td>
                <td className="p-1.5 border text-center font-bold text-sm">{chit.noOfBags}</td>
                <td className="p-1.5 border text-right font-bold text-emerald-800 text-sm">{chit.declaredQuantityQtls} {t('quintals', 'Qtls')}</td>
              </tr>
            </tbody>
          </table>

          <div className="p-2 bg-gray-50 rounded border text-[11px] text-gray-600 mb-6">
            <strong>{t('remarks', 'Remarks')}:</strong> {chit.remarks || 'Direct transit from KarnalMandi01 to Depot for weighing and stacking.'}
          </div>

          <div className="flex justify-between items-end pt-4 text-center">
            <div>
              <div className="w-24 h-6 border-b border-gray-400"></div>
              <p className="mt-1 font-semibold text-[11px]">{t('driverSignature', 'Driver Signature')}</p>
            </div>
            <div className="font-mono text-[9px] text-gray-400">
              ||||| |||||| |||| |||||||||||
              <p>CHIT-FCI-{chit.refNo}-{chit.truckNumber}</p>
            </div>
            <div>
              <div className="w-24 h-6 border-b border-gray-400"></div>
              <p className="mt-1 font-semibold text-[11px]">{t('mandiInchargeSeal', 'Mandi In-charge Seal')}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-end no-print">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded text-sm transition-all"
          >
            {t('close', 'Close')}
          </button>
        </div>
      </div>
    </div>
  );
};
