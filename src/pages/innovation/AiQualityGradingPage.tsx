import React, { useState } from 'react';
import { 
  Camera, 
  Upload, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Scan, 
  Cpu, 
  Eye, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface SamplePreset {
  id: string;
  name: string;
  imgUrl: string;
  status: 'Accepted' | 'Rejected';
  grade: string;
  moisture: number;
  foreignMatter: number;
  damagedGrains: number;
  slightlyDamaged: number;
  lusterScore: number;
  aiExplanation: string;
}

const PRESETS: SamplePreset[] = [
  {
    id: 'sample_1',
    name: 'Sample 1: FAQ Standard Golden Wheat (Prime Quality)',
    imgUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80',
    status: 'Accepted',
    grade: 'GRADE A (FAQ COMPLIANT)',
    moisture: 9.4,
    foreignMatter: 0.42,
    damagedGrains: 0.85,
    slightlyDamaged: 1.20,
    lusterScore: 96,
    aiExplanation: 'Grain kernels exhibit uniform amber coloration with intact vitreous endosperm. Zero weevil infestation detected. Moisture level is well within FCI procurement guidelines.'
  },
  {
    id: 'sample_2',
    name: 'Sample 2: Wet / High Moisture Wheat (Unseasonal Rain)',
    imgUrl: 'https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=600&q=80',
    status: 'Rejected',
    grade: 'REJECTED (HIGH MOISTURE)',
    moisture: 14.6,
    foreignMatter: 0.90,
    damagedGrains: 2.80,
    slightlyDamaged: 4.50,
    lusterScore: 68,
    aiExplanation: 'Hyperspectral density analysis reveals elevated water content (14.6% vs max 12.0% allowable). Risk of mold germination in depot storage. Sun-drying mandatory before re-testing.'
  },
  {
    id: 'sample_3',
    name: 'Sample 3: Shriveled & Broken Kernels (Heat Stress)',
    imgUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
    status: 'Accepted',
    grade: 'GRADE B (UNDER RELAXED SPEC - URS)',
    moisture: 10.2,
    foreignMatter: 0.65,
    damagedGrains: 1.80,
    slightlyDamaged: 3.90,
    lusterScore: 82,
    aiExplanation: 'Moderate terminal heat stress causing smaller kernel size. Meets URS (Under Relaxed Specifications) guidelines with statutory ₹5.50/qtl deduction.'
  }
];

export const AiQualityGradingPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [selectedSample, setSelectedSample] = useState<SamplePreset>(PRESETS[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [scanCompleted, setScanCompleted] = useState(true);

  const getPresetName = (preset: SamplePreset) => {
    if (preset.id === 'sample_1') return t('sample1Name', preset.name);
    if (preset.id === 'sample_2') return t('sample2Name', preset.name);
    if (preset.id === 'sample_3') return t('sample3Name', preset.name);
    return preset.name;
  };

  const getPresetGrade = (preset: SamplePreset) => {
    if (preset.id === 'sample_1') return t('sample1Grade', preset.grade);
    if (preset.id === 'sample_2') return t('sample2Grade', preset.grade);
    if (preset.id === 'sample_3') return t('sample3Grade', preset.grade);
    return preset.grade;
  };

  const getPresetExplanation = (preset: SamplePreset) => {
    if (preset.id === 'sample_1') return t('sample1Explanation', preset.aiExplanation);
    if (preset.id === 'sample_2') return t('sample2Explanation', preset.aiExplanation);
    if (preset.id === 'sample_3') return t('sample3Explanation', preset.aiExplanation);
    return preset.aiExplanation;
  };

  const handleScan = () => {
    setIsScanning(true);
    setScanCompleted(false);
    setTimeout(() => {
      setIsScanning(false);
      setScanCompleted(true);
    }, 1200);
  };

  const handleSelectPreset = (preset: SamplePreset) => {
    setSelectedSample(preset);
    handleScan();
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 bg-emerald-100 text-[#0F623D] text-[10px] font-extrabold rounded-full flex items-center gap-1 uppercase tracking-wider">
              <Sparkles className="w-3 h-3" /> SIH AI Vision Feature #4
            </span>
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
            {t('aiQualityGraderTitle', 'AI Computer Vision Grain Quality Grader')}
          </h1>
          <p className="text-xs text-gray-500">
            {t('aiQualityGraderSubtitle', 'Automated image segmentation and CNN model for Fair Average Quality (FAQ) grading to eliminate physical inspection bias')}
          </p>
        </div>

        <button
          onClick={() => onNavigate('/mandiProcurement/qualityCheck')}
          className="fci-btn-primary flex items-center gap-2"
        >
          <span>{t('returnToQualityCheck', 'Return to Official Quality Check')}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Image Feed & Scanner (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-800 text-sm flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-[#0F623D]" /> {t('liveGrainScanner', 'Live Grain Sample Scanner')}
              </h3>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-[11px] text-emerald-700 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  {t('aiVisionModel', 'AI Vision Model: v3.2-ResNet50')}
                </span>
              </div>
            </div>

            {/* Visual Viewport with Scanning Overlay */}
            <div className="relative w-full h-80 rounded-lg overflow-hidden border-2 border-gray-300 bg-gray-950 flex items-center justify-center">
              <img
                src={selectedSample.imgUrl}
                alt="Grain sample"
                className="w-full h-full object-cover opacity-90"
              />

              {/* Laser Scanning Animation */}
              {isScanning && (
                <div className="absolute inset-0 bg-emerald-500/10 pointer-events-none">
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_15px_#10B981] animate-bounce"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black/80 px-4 py-2 rounded-full text-emerald-400 font-mono text-xs font-bold flex items-center gap-2 border border-emerald-500/50">
                      <Cpu className="w-4 h-4 animate-spin" />
                      ANALYZING KERNEL SEGMENTATION & REFRACTION...
                    </div>
                  </div>
                </div>
              )}

              {/* Real-time Bounding Box Overlays (simulated edge detections) */}
              {!isScanning && scanCompleted && (
                <>
                  <div className="absolute top-12 left-16 border-2 border-emerald-400 bg-emerald-500/10 rounded px-1.5 py-0.5 text-[9px] font-mono text-white font-bold">
                    {t('kernelFaqTag', 'Kernel: FAQ Grade (98%)')}
                  </div>
                  <div className="absolute top-36 left-48 border-2 border-emerald-400 bg-emerald-500/10 rounded px-1.5 py-0.5 text-[9px] font-mono text-white font-bold">
                    {t('lusterHealthyTag', 'Luster: Healthy Natural Sheen')}
                  </div>
                  {selectedSample.status === 'Rejected' && (
                    <div className="absolute bottom-16 right-20 border-2 border-red-500 bg-red-500/20 rounded px-1.5 py-0.5 text-[9px] font-mono text-white font-bold animate-pulse">
                      {t('highMoistureCoreTag', 'High Moisture Core: 14.6%')}
                    </div>
                  )}
                </>
              )}

              {/* Viewport Reticle Corners */}
              <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-emerald-400"></div>
              <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-emerald-400"></div>
              <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-emerald-400"></div>
              <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-emerald-400"></div>
            </div>

            {/* Test Sample Selector Buttons */}
            <div className="mt-4 space-y-2">
              <p className="text-xs font-bold text-gray-700">{t('selectTestSample', 'Select Test Sample to Simulate:')}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {PRESETS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => handleSelectPreset(p)}
                    className={`p-2 rounded border text-left text-xs transition-all ${
                      selectedSample.id === p.id
                        ? 'border-[#0F623D] bg-emerald-50 font-bold text-emerald-900 shadow-sm'
                        : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="truncate text-[11px]">{getPresetName(p)}</div>
                    <div className={`text-[10px] ${p.status === 'Accepted' ? 'text-emerald-700' : 'text-red-600'}`}>
                      {getPresetGrade(p)}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t flex justify-between items-center">
              <button
                onClick={handleScan}
                disabled={isScanning}
                className="fci-btn-primary flex items-center gap-1.5"
              >
                <Scan className="w-4 h-4" />
                <span>{t('rerunAiInspection', 'Re-Run AI Vision Inspection')}</span>
              </button>

              <button
                onClick={() => alert('Camera access simulation active. Using high-resolution camera sensor.')}
                className="fci-btn-secondary"
              >
                <Upload className="w-3.5 h-3.5" /> {t('uploadCustomPhoto', 'Upload Custom Photo')}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: AI Grading Results & FCI Standards (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-5">
            {/* Status Banner */}
            <div className={`p-4 rounded-lg border flex items-center gap-3 ${
              selectedSample.status === 'Accepted'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-red-50 border-red-200 text-red-900'
            }`}>
              {selectedSample.status === 'Accepted' ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-600 flex-shrink-0" />
              ) : (
                <XCircle className="w-8 h-8 text-red-600 flex-shrink-0" />
              )}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">{t('aiVerdict', 'AI Classification Verdict')}</p>
                <h4 className="text-base font-extrabold">{getPresetGrade(selectedSample)}</h4>
                <p className="text-xs font-semibold">
                  {selectedSample.status === 'Accepted' ? t('recommendedInward', 'Recommended for Immediate Inward Procurement') : t('failsFaqStandards', 'Fails Statutory FCI Fair Average Quality Standards')}
                </p>
              </div>
            </div>

            {/* Parameter Cards */}
            <div className="space-y-3 text-xs">
              <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[11px] border-b pb-1">
                {t('objectiveParams', 'Objective Parameter Diagnostics')}
              </h4>

              {/* Moisture */}
              <div className="bg-gray-50 p-2.5 rounded border flex justify-between items-center">
                <div>
                  <span className="font-medium text-gray-700">{t('moistureContent', 'Moisture Content')}:</span>
                  <p className="text-[10px] text-gray-400">{t('fciMaxPermissible', 'FCI Max Permissible: 12.0%')}</p>
                </div>
                <div className="text-right">
                  <span className={`text-base font-bold font-mono ${selectedSample.moisture > 12 ? 'text-red-600' : 'text-emerald-800'}`}>
                    {selectedSample.moisture}%
                  </span>
                  <p className="text-[9px] font-bold uppercase text-gray-500">
                    {selectedSample.moisture > 12 ? t('fail', 'FAIL') : t('pass', 'PASS')}
                  </p>
                </div>
              </div>

              {/* Damaged Grains */}
              <div className="bg-gray-50 p-2.5 rounded border flex justify-between items-center">
                <div>
                  <span className="font-medium text-gray-700">{t('damagedDiscolored', 'Damaged / Discolored Grains')}:</span>
                  <p className="text-[10px] text-gray-400">{t('damagedMaxLimit', 'FCI Max Limit: 2.0%')}</p>
                </div>
                <div className="text-right">
                  <span className={`text-base font-bold font-mono ${selectedSample.damagedGrains > 2 ? 'text-red-600' : 'text-emerald-800'}`}>
                    {selectedSample.damagedGrains}%
                  </span>
                  <p className="text-[9px] font-bold uppercase text-gray-500">
                    {selectedSample.damagedGrains > 2 ? t('fail', 'FAIL') : t('pass', 'PASS')}
                  </p>
                </div>
              </div>

              {/* Foreign Matter */}
              <div className="bg-gray-50 p-2.5 rounded border flex justify-between items-center">
                <div>
                  <span className="font-medium text-gray-700">{t('foreignMatterTrash', 'Foreign Matter & Trash')}:</span>
                  <p className="text-[10px] text-gray-400">{t('foreignMatterMaxLimit', 'FCI Max Limit: 0.75%')}</p>
                </div>
                <div className="text-right">
                  <span className={`text-base font-bold font-mono ${selectedSample.foreignMatter > 0.75 ? 'text-red-600' : 'text-emerald-800'}`}>
                    {selectedSample.foreignMatter}%
                  </span>
                  <p className="text-[9px] font-bold uppercase text-gray-500">
                    {selectedSample.foreignMatter > 0.75 ? t('fail', 'FAIL') : t('pass', 'PASS')}
                  </p>
                </div>
              </div>

              {/* Luster Score */}
              <div className="bg-gray-50 p-2.5 rounded border flex justify-between items-center">
                <div>
                  <span className="font-medium text-gray-700">{t('lusterSheen', 'Luster & Vitreous Sheen')}:</span>
                  <p className="text-[10px] text-gray-400">{t('spectralReflectance', 'Spectral Reflectance Index')}</p>
                </div>
                <div className="text-right">
                  <span className="text-base font-bold font-mono text-emerald-800">
                    {selectedSample.lusterScore} / 100
                  </span>
                  <p className="text-[9px] font-bold text-emerald-700 uppercase">{t('highLuster', 'HIGH LUSTER')}</p>
                </div>
              </div>
            </div>

            {/* AI Explanation Box */}
            <div className="p-3 bg-indigo-50 border border-indigo-200 rounded text-xs text-indigo-950 space-y-1">
              <p className="font-bold flex items-center gap-1 text-[11px] text-indigo-900">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> {t('modelRationale', 'Model Diagnostic Rationale')}:
              </p>
              <p className="leading-relaxed text-[11px]">
                {getPresetExplanation(selectedSample)}
              </p>
            </div>

            {/* Auto Populate Button */}
            <button
              onClick={() => {
                alert(`AI Quality metrics recorded! Returning to Mandi Flow.`);
                onNavigate('/mandiProcurement/qualityCheck');
              }}
              className="w-full py-2.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white font-bold rounded text-xs transition-all shadow flex items-center justify-center gap-1.5"
            >
              <span>{t('syncToMandiRecord', 'Sync Results to Mandi Quality Record')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
