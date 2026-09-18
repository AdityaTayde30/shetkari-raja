import React, { useState } from 'react';
import { Search, Filter, AlignJustify, Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SuccessModal } from '../components/common/SuccessModal';

export const TaMappingPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [selectedMandis, setSelectedMandis] = useState<Record<string, boolean>>({
    '1': true,
    '2': true
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const mandis = [
    { id: '1', sno: 1, name: 'Gharaunda Mandi' },
    { id: '2', sno: 2, name: 'KarnalMandi01' },
    { id: '3', sno: 3, name: 'Taraori Mandi' },
    { id: '4', sno: 4, name: 'Assandh Mandi' }
  ];

  const filtered = mandis.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const handleToggle = (id: string) => {
    setSelectedMandis(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('taMandiMapping', 'TA - Mandi Association')}</h1>
        <p className="text-xs text-gray-500">{t('taMandiSubtitle', 'Map Technical Assistants and Quality Officers to Mandi Purchasing Centers')}</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-base font-bold text-gray-800 mb-4">{t('availableMandis', 'Available Mandis')}</h2>

        {/* Action Toolbar (Search, Filter, Density, Export - matching video) */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
            <input
              type="text"
              placeholder={t('Search...', 'Search...')}
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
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

        {/* Table matching frame_045s.jpg */}
        <form onSubmit={handleSubmit}>
          <div className="overflow-x-auto border border-gray-200 rounded">
            <table className="w-full text-xs">
              <thead className="bg-[#CFE6D8] text-gray-800 font-bold uppercase">
                <tr>
                  <th className="p-3 text-left w-20">{t('sno', 'S.NO')}</th>
                  <th className="p-3 text-left">{t('mandi', 'MANDI')}</th>
                  <th className="p-3 text-center w-28">{t('select', 'SELECT')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filtered.map(m => (
                  <tr 
                    key={m.id} 
                    className={`hover:bg-[#F2F8F4] cursor-pointer transition-colors ${
                      selectedMandis[m.id] ? 'bg-emerald-50/50' : ''
                    }`}
                    onClick={() => handleToggle(m.id)}
                  >
                    <td className="p-3 font-semibold text-gray-700">{m.sno}</td>
                    <td className="p-3 font-medium text-gray-900">{m.name}</td>
                    <td className="p-3 text-center">
                      <input
                        type="checkbox"
                        checked={!!selectedMandis[m.id]}
                        onChange={() => handleToggle(m.id)}
                        className="w-4 h-4 text-[#0F623D] rounded border-gray-300 focus:ring-[#0F623D]"
                        onClick={e => e.stopPropagation()}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-between items-center text-xs text-gray-500">
            <span>Page 1 | Rows per page: 5 | 1-2 of 2</span>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/home')}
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
        message="TA to Mandi Association mapped successfully!"
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/tokenBooking');
        }}
        showSlipButton={false}
      />
    </div>
  );
};
