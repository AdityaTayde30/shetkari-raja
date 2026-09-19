import React, { useState, useEffect } from 'react';
import { Sparkles, Camera } from 'lucide-react';
import { useProcurement } from '../context/ProcurementContext';
import { useLanguage } from '../context/LanguageContext';
import { SuccessModal } from '../components/common/SuccessModal';

export const QualityCheckPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { tokens, submitQualityCheck } = useProcurement();
  const { t } = useLanguage();

  const [selectedTokenNo, setSelectedTokenNo] = useState<string>(tokens[0]?.tokenNo || '7');
  const token = tokens.find(t => t.tokenNo === selectedTokenNo) || tokens[0];

  const [specification, setSpecification] = useState('FAQ');
  const [moisture, setMoisture] = useState('9');
  const [lusterLoss, setLusterLoss] = useState('1');
  const [otherGrains, setOtherGrains] = useState('1');
  const [damagedGrains, setDamagedGrains] = useState('1');
  const [slightlyDamaged, setSlightlyDamaged] = useState('1');
  const [status, setStatus] = useState<'Accepted' | 'Rejected'>('Accepted');
  const [consent, setConsent] = useState(true);
  const [remarks, setRemarks] = useState('Accepted FAQ standard quality commodity');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (token?.quality) {
      setMoisture(String(token.quality.moisture));
      setSpecification(token.quality.specification || 'FAQ');
      setStatus(token.quality.status);
      setRemarks(token.quality.remarks);
      if (token.quality.parameters) {
        const dmg = token.quality.parameters.find(p => p.name === 'Damaged grains');
        if (dmg) setDamagedGrains(String(dmg.result));
        const slight = token.quality.parameters.find(p => p.name === 'Slightly damaged grains');
        if (slight) setSlightlyDamaged(String(slight.result));
        const lust = token.quality.parameters.find(p => p.name === 'Luster Loss');
        if (lust) setLusterLoss(String(lust.result));
      }
    }
  }, [selectedTokenNo, token]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitQualityCheck(token.id, {
      moisture: Number(moisture),
      specification,
      parameters: [
        { id: '1', name: 'Luster Loss', maxValue: 1, result: Number(lusterLoss) },
        { id: '2', name: 'Other Food grains', maxValue: 2, result: Number(otherGrains) },
        { id: '3', name: 'Damaged grains', maxValue: 2, result: Number(damagedGrains) },
        { id: '4', name: 'Slightly damaged grains', maxValue: 4, result: Number(slightlyDamaged) },
      ],
      status,
      remarks,
      consentGiven: consent,
      checkedAt: new Date().toLocaleString()
    });
    setShowSuccess(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('updateQualityTitle', 'Update Quality Details at Mandi Lab')}</h1>
          <p className="text-xs text-gray-500">{t('mandiLabAnalysis', 'Mandi Lab Analysis & Fair Average Quality (FAQ) Assessment')}</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/innovation/qualityGrading')}
          className="px-3.5 py-2 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-bold text-xs rounded-lg shadow flex items-center gap-2 transition"
        >
          <Sparkles className="w-4 h-4 text-yellow-300" />
          <span>{t('launchAiGrader', 'Launch AI Grain Grader (Roboflow)')}</span>
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 md:p-8 w-full max-w-full overflow-hidden">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Row 1: Token select & farmer meta */}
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
                    Token #{t.tokenNo} ({t.farmerName})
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
                {t('appointmentTime', 'Appointment Time')}
              </label>
              <input
                type="text"
                value={`${token?.scheduleDate || ''} ${token?.scheduledTime || ''}`}
                readOnly
                className="fci-input-disabled"
              />
            </div>
          </div>

          {/* Row 2: Commodity specs */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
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
                {t('cropYear', 'Crop Year')}
              </label>
              <input
                type="text"
                value={token?.cropYear || '2021-22'}
                readOnly
                className="fci-input-disabled"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('specification', 'Specification')} <span className="text-red-500">*</span>
              </label>
              <select
                value={specification}
                onChange={e => setSpecification(e.target.value)}
                className="fci-select font-semibold"
                required
              >
                <option value="FQA">FQA (Fair Average Quality)</option>
                <option value="URS">URS (Under Relaxed Specifications)</option>
              </select>
            </div>
          </div>

          {/* Row 3: Moisture */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('moisturePercent', 'Moisture %')} <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                step="0.1"
                max="14"
                value={moisture}
                onChange={e => setMoisture(e.target.value)}
                className="fci-input font-bold text-gray-900"
                required
              />
              <span className="text-[10px] text-gray-400">{t('maxPermissible', 'Max permissible: 12-14%')}</span>
            </div>
          </div>

          {/* Quality Parameter Limits Table (matching frame_135s.jpg & 150s.jpg) */}
          <div className="border border-gray-200 rounded overflow-x-auto w-full max-w-full">
            <table className="w-full text-xs">
              <thead className="bg-[#CFE6D8] text-gray-900 font-bold uppercase">
                <tr>
                  <th className="p-2.5 text-left">{t('qualityParameter', 'QUALITY PARAMETER')}</th>
                  <th className="p-2.5 text-center min-w-[90px]">{t('maxValue', 'MAX VALUE(%)')}</th>
                  <th className="p-2.5 text-center min-w-[120px]">{t('analysisResult', 'ANALYSIS RESULT(%)')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="p-2.5 font-medium">{t('lusterLoss', 'Luster Loss')}</td>
                  <td className="p-2.5 text-center font-bold text-gray-600">1</td>
                  <td className="p-2 text-center">
                    <input
                      type="number"
                      value={lusterLoss}
                      onChange={e => setLusterLoss(e.target.value)}
                      className="w-32 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:border-[#0F623D]"
                    />
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 bg-[#E8F5E9]/40">
                  <td className="p-2.5 font-medium">{t('otherFoodGrains', 'Other Food grains')}</td>
                  <td className="p-2.5 text-center font-bold text-gray-600">2</td>
                  <td className="p-2 text-center">
                    <input
                      type="number"
                      value={otherGrains}
                      onChange={e => setOtherGrains(e.target.value)}
                      className="w-32 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:border-[#0F623D]"
                    />
                  </td>
                </tr>
                <tr className="hover:bg-gray-50 bg-[#E8F5E9]/60">
                  <td className="p-2.5 font-medium">{t('damagedGrains', 'Damaged grains')}</td>
                  <td className="p-2.5 text-center font-bold text-gray-600">2</td>
                  <td className="p-2 text-center">
                    <input
                      type="number"
                      value={damagedGrains}
                      onChange={e => setDamagedGrains(e.target.value)}
                      className="w-32 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:border-[#0F623D]"
                    />
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-2.5 font-medium">{t('slightlyDamagedGrains', 'Slightly damaged grains')}</td>
                  <td className="p-2.5 text-center font-bold text-gray-600">4</td>
                  <td className="p-2 text-center">
                    <input
                      type="number"
                      value={slightlyDamaged}
                      onChange={e => setSlightlyDamaged(e.target.value)}
                      className="w-32 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:border-[#0F623D]"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Quality Status Radio & Consent Checkbox */}
          <div className="space-y-4 pt-2">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-2">
                {t('qualityStatus', 'Quality Status')}
              </label>
              <div className="flex items-center gap-6 text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="qualityStatus"
                    value="Accepted"
                    checked={status === 'Accepted'}
                    onChange={() => setStatus('Accepted')}
                    className="w-4 h-4 text-[#0F623D] focus:ring-[#0F623D]"
                  />
                  <span className="font-semibold text-emerald-800">{t('accepted', 'Accepted')}</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="qualityStatus"
                    value="Rejected"
                    checked={status === 'Rejected'}
                    onChange={() => setStatus('Rejected')}
                    className="w-4 h-4 text-red-600 focus:ring-red-500"
                  />
                  <span className="font-semibold text-red-700">{t('rejected', 'Rejected')}</span>
                </label>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-gray-800 font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={e => setConsent(e.target.checked)}
                className="w-4 h-4 text-[#0F623D] rounded border-gray-300 focus:ring-[#0F623D]"
                required
              />
              <span>{t('moistureConsent', 'Moisture has been recorded with the consent of the Shed In-charge.')} <span className="text-red-500">*</span></span>
            </label>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                {t('remarks', 'Remarks')}
              </label>
              <textarea
                rows={2}
                value={remarks}
                onChange={e => setRemarks(e.target.value)}
                className="fci-input"
                placeholder={t('enterRemarks', 'Enter quality verification remarks...')}
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 flex justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/mandiProcurement/tokenBooking')}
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
        message={`Quality details updated and accepted for Token #${token.tokenNo}!`}
        onOk={() => {
          setShowSuccess(false);
          onNavigate('/mandiProcurement/updateWeighment');
        }}
        showSlipButton={false}
      />
    </div>
  );
};
