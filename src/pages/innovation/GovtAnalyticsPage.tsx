import React, { useState } from 'react';
import { 
  BarChart, 
  TrendingUp, 
  MapPin, 
  ShieldAlert, 
  FileText, 
  Sparkles,
  ArrowUpRight,
  Download,
  Building,
  CheckCircle
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const GovtAnalyticsPage: React.FC = () => {
  const { t } = useLanguage();
  const [selectedDistrict, setSelectedDistrict] = useState('All Haryana');

  const districtData = [
    { name: 'Karnal', targetLMT: 8.5, procuredLMT: 7.48, percentage: 88, status: 'On Track' },
    { name: 'Kurukshetra', targetLMT: 6.2, procuredLMT: 5.70, percentage: 92, status: 'Ahead' },
    { name: 'Panipat', targetLMT: 4.8, procuredLMT: 3.55, percentage: 74, status: 'Normal' },
    { name: 'Ambala', targetLMT: 5.5, procuredLMT: 5.12, percentage: 93, status: 'Ahead' },
    { name: 'Kaithal', targetLMT: 7.0, procuredLMT: 5.88, percentage: 84, status: 'On Track' },
    { name: 'Sirsa', targetLMT: 9.0, procuredLMT: 6.93, percentage: 77, status: 'Normal' }
  ];

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-emerald-100 text-[#0F623D] text-[10px] font-extrabold rounded-full flex items-center gap-1 uppercase tracking-wider">
              <Sparkles className="w-3 h-3" /> Accessibility Features #2 & #3
            </span>
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
            {t('govtAnalyticsTitle', 'State & District Procurement Surveillance Analytics')}
          </h1>
          <p className="text-xs text-gray-500">
            {t('govtAnalyticsSubtitle', 'Executive Decision Support System (DSS) for Ministry of Food & Public Distribution policy makers')}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => window.print()}
            className="fci-btn-secondary"
          >
            <Download className="w-3.5 h-3.5" /> {t('exportPdfDossier', 'Export PDF Dossier')}
          </button>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <span className="text-[10px] uppercase font-semibold text-gray-400">{t('totalStateTarget', 'Total State Target (RMS 2025)')}</span>
          <p className="text-2xl font-black text-gray-900 mt-1">41.0 LMT</p>
          <p className="text-xs text-gray-500 mt-1">Lakh Metric Tonnes</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <span className="text-[10px] uppercase font-semibold text-gray-400">{t('totalProcuredToDate', 'Total Procured To Date')}</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">34.66 LMT</p>
          <p className="text-xs text-emerald-700 font-bold mt-1">84.5% {t('achieved', 'Achieved')}</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <span className="text-[10px] uppercase font-semibold text-gray-400">{t('dbtFundsDisbursed', 'DBT Funds Disbursed')}</span>
          <p className="text-2xl font-black text-indigo-700 mt-1">₹7,885 Cr</p>
          <p className="text-xs text-indigo-600 font-semibold mt-1">100% {t('directToFarmers', 'Direct to Farmers')}</p>
        </div>

        <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
          <span className="text-[10px] uppercase font-semibold text-gray-400">{t('avgPaymentTime', 'Avg Payment Clearance Time')}</span>
          <p className="text-2xl font-black text-emerald-800 mt-1">18.4 Hrs</p>
          <p className="text-xs text-emerald-700 font-bold mt-1">{t('under48hrMandate', 'Under 48-hr Mandate')}</p>
        </div>
      </div>

      {/* District Performance Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 sm:p-6 space-y-4 w-full max-w-full overflow-hidden">
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="font-bold text-gray-800 text-sm">{t('districtProcurementTracking', 'District-Wise Procurement Tracking (Haryana Region)')}</h3>
          <span className="text-xs text-gray-400">Updated Hourly via InnerTube API</span>
        </div>

        <div className="overflow-x-auto border border-gray-200 rounded w-full max-w-full">
          <table className="w-full text-xs">
            <thead className="bg-[#CFE6D8] text-gray-900 font-bold uppercase">
              <tr>
                <th className="p-3 text-left">{t('district', 'District')}</th>
                <th className="p-3 text-center">{t('seasonTarget', 'Season Target (LMT)')}</th>
                <th className="p-3 text-center">{t('actualProcured', 'Actual Procured (LMT)')}</th>
                <th className="p-3 text-left min-w-[120px] max-w-xs">{t('completionProgress', 'Completion Progress')}</th>
                <th className="p-3 text-center">{t('status', 'Status')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {districtData.map((d, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="p-3 font-bold text-gray-800">{d.name}</td>
                  <td className="p-3 text-center font-mono">{d.targetLMT.toFixed(1)} LMT</td>
                  <td className="p-3 text-center font-bold font-mono text-emerald-900">{d.procuredLMT.toFixed(2)} LMT</td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                        <div 
                          className="bg-[#0F623D] h-2.5 rounded-full" 
                          style={{ width: `${d.percentage}%` }}
                        ></div>
                      </div>
                      <span className="font-bold text-gray-700 w-10 text-right">{d.percentage}%</span>
                    </div>
                  </td>
                  <td className="p-3 text-center">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      d.status === 'Ahead' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {d.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
