import React, { useState } from 'react';
import { Search, Filter, AlignJustify, Download, ArrowRight } from 'lucide-react';
import { useProcurement } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';

export const ViewMandiBalancePage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { tokens, dispatches } = useProcurement();
  const { t } = useLanguage();
  const [farmerSearch, setFarmerSearch] = useState('');
  const [dispatchSearch, setDispatchSearch] = useState('');

  // Summarize tokens by farmer
  const farmerBalances = tokens
    .filter(t => t.farmerName.toLowerCase().includes(farmerSearch.toLowerCase()))
    .map(t => ({
      name: t.farmerName,
      noOfBags: t.weighment?.noOfBags || 10,
      quantityQtls: t.weighment?.quantityQtls || 5
    }));

  // Summarize dispatches by depot
  const depotBalances = [
    {
      depotName: 'Karnal',
      noOfBags: dispatches[0]?.noOfBags || 10,
      quantityQtls: dispatches[0]?.declaredQuantityQtls || 5
    }
  ].filter(d => d.depotName.toLowerCase().includes(dispatchSearch.toLowerCase()));

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('viewMandiBalance', 'View Mandi Balance')}</h1>
          <p className="text-xs text-gray-500">{t('viewMandiBalanceSubtitle', 'Live Inventory Audit of Procured Farmer Stocks & Dispatched Depot Inwards')}</p>
        </div>
        <button
          onClick={() => onNavigate('/mandiProcurement/dispatchToDepot')}
          className="fci-btn-primary flex items-center gap-2"
        >
          <span>{t('dispatchChit', 'Generate Dispatch Truck Chit')}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Table 1: Farmer Procurement Balance (matching thumbnail.jpg & frame_315s.jpg) */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder={t('searchPlaceholder', 'Search...')}
              value={farmerSearch}
              onChange={e => setFarmerSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-gray-300 rounded focus:outline-none focus:border-[#0F623D]"
            />
          </div>

          <div className="flex items-center gap-2">
            <button className="fci-btn-secondary">
              <Filter className="w-3.5 h-3.5" /> {t('filters', 'FILTERS')}
            </button>
            <button className="fci-btn-secondary">
              <AlignJustify className="w-3.5 h-3.5" /> {t('density', 'DENSITY')}
            </button>
            <button className="fci-btn-secondary">
              <Download className="w-3.5 h-3.5" /> {t('export', 'EXPORT')}
            </button>
          </div>
        </div>

        {/* Table 1 */}
        <div className="overflow-x-auto border border-gray-200 rounded">
          <table className="w-full text-xs">
            <thead className="bg-[#CFE6D8] text-gray-900 font-bold uppercase">
              <tr>
                <th className="p-3 text-left">{t('farmerName', 'NAME')}</th>
                <th className="p-3 text-center w-48">{t('noOfBags', 'NO OF BAGS')}</th>
                <th className="p-3 text-right w-56 pr-6">{t('quantityQtls', 'QUANTITY (QTLS)')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {farmerBalances.map((item, idx) => (
                <tr key={idx} className="hover:bg-[#F2F8F4]">
                  <td className="p-3 font-semibold text-gray-800">{item.name}</td>
                  <td className="p-3 text-center font-bold text-gray-700">{item.noOfBags}</td>
                  <td className="p-3 text-right font-bold text-emerald-800 pr-6">{item.quantityQtls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination 1 */}
        <div className="flex justify-between items-center text-xs text-gray-500 pt-1">
          <span>Page 1</span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span>Rows per page:</span>
              <select className="border border-gray-300 rounded px-1.5 py-0.5 text-xs">
                <option>5</option>
                <option>10</option>
                <option>25</option>
              </select>
            </div>
            <span>1–{farmerBalances.length} of {farmerBalances.length}</span>
            <div className="flex gap-1">
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400">|&lt;</button>
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400">&lt;</button>
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400">&gt;</button>
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400">&gt;|</button>
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Dispatch Details (matching thumbnail.jpg & frame_315s.jpg) */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 space-y-4">
        <h2 className="text-base font-bold text-gray-800">{t('dispatchDetails', 'Dispatch Details')}</h2>

        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder={t('searchPlaceholder', 'Search...')}
              value={dispatchSearch}
              onChange={e => setDispatchSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-gray-300 rounded focus:outline-none focus:border-[#0F623D]"
            />
          </div>

          <div className="flex items-center gap-2">
            <button className="fci-btn-secondary">
              <Filter className="w-3.5 h-3.5" /> {t('filters', 'FILTERS')}
            </button>
            <button className="fci-btn-secondary">
              <AlignJustify className="w-3.5 h-3.5" /> {t('density', 'DENSITY')}
            </button>
            <button className="fci-btn-secondary">
              <Download className="w-3.5 h-3.5" /> {t('export', 'EXPORT')}
            </button>
          </div>
        </div>

        {/* Table 2 */}
        <div className="overflow-x-auto border border-gray-200 rounded">
          <table className="w-full text-xs">
            <thead className="bg-[#CFE6D8] text-gray-900 font-bold uppercase">
              <tr>
                <th className="p-3 text-left">{t('depotName', 'DEPOT NAME')}</th>
                <th className="p-3 text-center w-48">{t('noOfBags', 'NO OF BAGS')}</th>
                <th className="p-3 text-right w-56 pr-6">{t('quantityQtls', 'QUANTITY (QTLS)')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {depotBalances.map((item, idx) => (
                <tr key={idx} className="hover:bg-[#F2F8F4]">
                  <td className="p-3 font-semibold text-gray-800">{item.depotName}</td>
                  <td className="p-3 text-center font-bold text-gray-700">{item.noOfBags}</td>
                  <td className="p-3 text-right font-bold text-emerald-800 pr-6">{item.quantityQtls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination 2 */}
        <div className="flex justify-between items-center text-xs text-gray-500 pt-1">
          <span>Page 1</span>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span>Rows per page:</span>
              <select className="border border-gray-300 rounded px-1.5 py-0.5 text-xs">
                <option>5</option>
                <option>10</option>
                <option>25</option>
              </select>
            </div>
            <span>1–{depotBalances.length} of {depotBalances.length}</span>
            <div className="flex gap-1">
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400">|&lt;</button>
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400">&lt;</button>
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400">&gt;</button>
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400">&gt;|</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
