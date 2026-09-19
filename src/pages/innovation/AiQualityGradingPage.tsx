import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Camera, 
  CameraOff,
  Upload, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Scan, 
  Cpu, 
  ArrowRight,
  ShieldAlert,
  Key,
  Layers,
  Settings2,
  RefreshCw,
  Check,
  Zap,
  Sliders,
  AlertTriangle,
  Info,
  Image as ImageIcon,
  Smartphone
} from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { Camera as CapCamera, CameraResultType, CameraSource } from '@capacitor/camera';
import { useLanguage } from '../../context/LanguageContext';
import { useProcurement } from '../../context/ProcurementContext';
import { 
  runGrainQualityGrading, 
  ROBOFLOW_PRESET_MODELS, 
  getStoredApiKey, 
  setStoredApiKey, 
  resetStoredApiKey,
  DEFAULT_ROBOFLOW_API_KEY,
  GrainGradingResult,
  BoundingBox
} from '../../lib/roboflowService';

interface PresetItem {
  id: string;
  name: string;
  imgUrl: string;
  expectedStatus: 'Accepted' | 'Rejected';
  expectedGrade: string;
  description: string;
}

const BENCHMARK_PRESETS: PresetItem[] = [
  {
    id: 'sample_1',
    name: 'FAQ Standard Golden Wheat (Prime Quality)',
    imgUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80',
    expectedStatus: 'Accepted',
    expectedGrade: 'GRADE A (FAQ COMPLIANT)',
    description: 'Uniform golden amber kernels with intact vitreous endosperm. Zero weevil infestation.'
  },
  {
    id: 'sample_2',
    name: 'Rain-Damaged / High Moisture Wheat',
    imgUrl: 'https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=800&q=80',
    expectedStatus: 'Rejected',
    expectedGrade: 'REJECTED (HIGH DAMAGE / MOISTURE)',
    description: 'Elevated water content (14.6%) and swollen damp kernels. Depot mold risk.'
  },
  {
    id: 'sample_3',
    name: 'Heat-Stressed & Shriveled Kernels',
    imgUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    expectedStatus: 'Accepted',
    expectedGrade: 'GRADE B (UNDER RELAXED SPEC - URS)',
    description: 'Moderate terminal heat stress causing smaller caliber grains. Meets URS guidelines.'
  }
];

export const AiQualityGradingPage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const { tokens, submitQualityCheck } = useProcurement();

  // Mode state: 'presets' | 'camera' | 'upload'
  const [activeMode, setActiveMode] = useState<'presets' | 'camera' | 'upload'>('presets');

  // Roboflow Configuration
  const [apiKey, setApiKey] = useState<string>(getStoredApiKey());
  const [selectedModel, setSelectedModel] = useState<string>(ROBOFLOW_PRESET_MODELS[0].endpoint);
  const [customModelInput, setCustomModelInput] = useState<string>('');
  const [showConfig, setShowConfig] = useState<boolean>(false);
  const [keySavedToast, setKeySavedToast] = useState<boolean>(false);

  // Selected sample / image feed
  const [currentImageSrc, setCurrentImageSrc] = useState<string>(BENCHMARK_PRESETS[0].imgUrl);
  const [currentImageId, setCurrentImageId] = useState<string>('sample_1');

  // Scanner & AI grading state
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [gradingResult, setGradingResult] = useState<GrainGradingResult | null>(null);

  // Filter & overlay state
  const [activeBoxFilter, setActiveBoxFilter] = useState<'all' | 'healthy' | 'damaged' | 'broken' | 'impurity'>('all');
  const [showBoundingBoxes, setShowBoundingBoxes] = useState<boolean>(true);
  const [showConfidenceTags, setShowConfidenceTags] = useState<boolean>(true);

  // Mandi Token Sync state
  const [selectedTokenId, setSelectedTokenId] = useState<string>(tokens[0]?.id || '');
  const [syncSuccessToast, setSyncSuccessToast] = useState<string | null>(null);

  // Webcam stream state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isCameraActive, setIsCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Execute Grading Pipeline
  const executeGrading = useCallback(async (imagePayload: string) => {
    setIsScanning(true);
    try {
      const activeEndpoint = customModelInput.trim() ? customModelInput.trim() : selectedModel;
      const result = await runGrainQualityGrading(imagePayload, activeEndpoint, apiKey);
      setGradingResult(result);
    } catch (err) {
      console.error('Grading error:', err);
    } finally {
      setIsScanning(false);
    }
  }, [customModelInput, selectedModel, apiKey]);

  // Initial grading on load
  useEffect(() => {
    executeGrading('sample_1');
  }, [executeGrading]);

  // Cleanup camera stream on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  // Native Mobile Camera & Gallery Handlers (Capacitor)
  const handleNativeCamera = async (source: CameraSource = CameraSource.Camera) => {
    setCameraError(null);
    try {
      const photo = await CapCamera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: source,
        promptLabelHeader: 'धान्याचा फोटो निवडा',
        promptLabelPhoto: 'गॅलरीतून निवडा',
        promptLabelPicture: 'कॅमेऱ्याने फोटो काढा'
      });
      if (photo?.dataUrl) {
        setCurrentImageSrc(photo.dataUrl);
        setCurrentImageId(source === CameraSource.Photos ? 'gallery_photo' : 'captured_camera');
        stopCamera();
        setActiveMode('presets');
        executeGrading(photo.dataUrl);
      }
    } catch (err: any) {
      console.warn('Native camera capture note:', err);
      if (err?.message && !err.message.includes('User cancelled') && !err.message.includes('cancelled')) {
        if (!Capacitor.isNativePlatform()) {
          setActiveMode('camera');
          startCamera();
        } else {
          setCameraError('कॅमेरा उघडण्यात अडचण आली. कृपया मोबाईलमधील कॅमेरा परवानगी तपासा.');
        }
      }
    }
  };

  // Camera Handlers (Web / Fallback)
  const startCamera = async () => {
    setCameraError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      setIsCameraActive(true);
    } catch (err: any) {
      console.error('Camera access failed:', err);
      setCameraError('Camera access unavailable or permission denied. Please allow camera permissions or upload an image file.');
      setIsCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
  };

  const captureCameraSnapshot = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    setCurrentImageSrc(dataUrl);
    setCurrentImageId('captured_camera');
    stopCamera();
    setActiveMode('presets'); // Return to viewport
    executeGrading(dataUrl);
  };

  // Upload Handlers
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        setCurrentImageSrc(base64);
        setCurrentImageId('uploaded_file');
        setActiveMode('presets');
        executeGrading(base64);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePresetSelect = (preset: PresetItem) => {
    setCurrentImageSrc(preset.imgUrl);
    setCurrentImageId(preset.id);
    stopCamera();
    setActiveMode('presets');
    executeGrading(preset.id);
  };

  const handleSaveApiKey = () => {
    setStoredApiKey(apiKey);
    setKeySavedToast(true);
    setTimeout(() => setKeySavedToast(false), 2500);
    executeGrading(currentImageId.startsWith('sample_') ? currentImageId : currentImageSrc);
  };

  const handleResetApiKey = () => {
    const defaultKey = resetStoredApiKey();
    setApiKey(defaultKey);
    setKeySavedToast(true);
    setTimeout(() => setKeySavedToast(false), 2500);
  };

  // Sync with Mandi Procurement Context
  const handleSyncToMandi = () => {
    if (!gradingResult) return;
    const targetTokenId = selectedTokenId || tokens[0]?.id;
    if (!targetTokenId) {
      alert('No active Mandi Token available to update.');
      return;
    }

    const tokenObj = tokens.find(t => t.id === targetTokenId) || tokens[0];

    // Submit into official FCI context
    submitQualityCheck(targetTokenId, {
      moisture: gradingResult.moisture,
      specification: gradingResult.grade.includes('URS') ? 'URS' : 'FQA',
      parameters: [
        { id: '1', name: 'Luster Loss', maxValue: 1, result: gradingResult.lusterScore < 85 ? 1 : 0.5 },
        { id: '2', name: 'Other Food grains', maxValue: 2, result: 0.8 },
        { id: '3', name: 'Damaged grains', maxValue: 2, result: gradingResult.damagedGrains },
        { id: '4', name: 'Slightly damaged grains', maxValue: 4, result: gradingResult.slightlyDamaged },
      ],
      status: gradingResult.status,
      remarks: `[AI Roboflow Vision Graded] Model: ${gradingResult.modelUsed}. Moisture: ${gradingResult.moisture}%, Damaged: ${gradingResult.damagedGrains}%, Foreign Matter: ${gradingResult.foreignMatter}%. Latency: ${gradingResult.inferenceDurationMs}ms.`,
      consentGiven: true,
      checkedAt: new Date().toLocaleString()
    });

    setSyncSuccessToast(`Quality parameters synced to Token #${tokenObj.tokenNo} (${tokenObj.farmerName})!`);
    setTimeout(() => {
      onNavigate('/mandiProcurement/qualityCheck');
    }, 1200);
  };

  // Filtered Bounding Boxes
  const visibleBoxes = (gradingResult?.predictions || []).filter(box => {
    if (activeBoxFilter === 'all') return true;
    return box.type === activeBoxFilter;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="px-2.5 py-0.5 bg-emerald-100 text-[#0F623D] text-[10px] font-extrabold rounded-full flex items-center gap-1 uppercase tracking-wider">
              <Sparkles className="w-3 h-3" /> AI Vision Feature #4
            </span>
            <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-800 text-[10px] font-extrabold rounded-full flex items-center gap-1 uppercase tracking-wider">
              <Zap className="w-3 h-3 text-indigo-600" /> Roboflow Universe Integrated
            </span>
            <span className="px-2.5 py-0.5 bg-amber-100 text-amber-900 text-[10px] font-bold rounded-full flex items-center gap-1">
              <Key className="w-3 h-3 text-amber-700" /> API: {apiKey.substring(0, 8)}...{apiKey.slice(-4)}
            </span>
          </div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight flex items-center gap-2">
            {t('aiQualityGraderTitle', 'AI Computer Vision Grain Quality Grader')}
          </h1>
          <p className="text-xs text-gray-500 max-w-2xl">
            {t('aiQualityGraderSubtitle', 'Automated image segmentation and CNN model for Fair Average Quality (FAQ) grading to eliminate physical inspection bias')}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setShowConfig(!showConfig)}
            className="fci-btn-secondary flex items-center gap-1.5 text-xs py-2 px-3"
          >
            <Settings2 className="w-4 h-4 text-gray-600" />
            <span>Roboflow Config</span>
          </button>

          <button
            onClick={() => onNavigate('/mandiProcurement/qualityCheck')}
            className="fci-btn-primary flex items-center gap-1.5 text-xs py-2 px-3"
          >
            <span>{t('returnToQualityCheck', 'Return to Official Quality Check')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Roboflow Settings Drawer */}
      {showConfig && (
        <div className="bg-gradient-to-r from-gray-900 via-slate-900 to-emerald-950 text-white p-5 rounded-xl border border-emerald-500/30 shadow-lg space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-gray-700 pb-3">
            <div className="flex items-center gap-2">
              <Key className="w-4 h-4 text-emerald-400" />
              <h3 className="font-bold text-sm text-white">Roboflow Universe API & Model Configuration</h3>
            </div>
            <span className="text-[11px] text-emerald-400 font-mono bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-500/40">
              Active Key: {apiKey === DEFAULT_ROBOFLOW_API_KEY ? 'Official Key (Default)' : 'Custom Key'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block text-gray-300 font-semibold mb-1">
                Roboflow API Key:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="rf_..."
                  className="flex-1 bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white font-mono text-xs focus:border-emerald-500 focus:outline-none"
                />
                <button
                  onClick={handleSaveApiKey}
                  className="px-3 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded flex items-center gap-1 transition"
                >
                  <Check className="w-3.5 h-3.5" /> Save
                </button>
                <button
                  onClick={handleResetApiKey}
                  title="Reset to User Default Key"
                  className="px-2.5 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded flex items-center transition"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">
                Supplied Roboflow Key: <code className="text-emerald-400 font-mono font-bold">{DEFAULT_ROBOFLOW_API_KEY}</code>
              </p>
            </div>

            <div>
              <label className="block text-gray-300 font-semibold mb-1">
                Roboflow Universe Model Selector:
              </label>
              <select
                value={selectedModel}
                onChange={(e) => {
                  setSelectedModel(e.target.value);
                  setCustomModelInput('');
                }}
                className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white text-xs focus:border-emerald-500 focus:outline-none"
              >
                {ROBOFLOW_PRESET_MODELS.map(m => (
                  <option key={m.id} value={m.endpoint}>
                    {m.name} ({m.endpoint}) - {m.commodity}
                  </option>
                ))}
              </select>
              <div className="mt-2">
                <input
                  type="text"
                  placeholder="Or enter custom universe model ID (e.g., project-name/1)"
                  value={customModelInput}
                  onChange={(e) => setCustomModelInput(e.target.value)}
                  className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-1.5 text-white font-mono text-[11px] focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {keySavedToast && (
            <div className="p-2.5 bg-emerald-900/60 border border-emerald-500 rounded text-xs text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Roboflow configuration updated successfully and re-analyzing current grain sample!</span>
            </div>
          )}
        </div>
      )}

      {/* Main Vision Grader Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Image Feed & Camera Controls (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
            {/* Viewport Header & Mode Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-gray-100">
              <div className="flex flex-wrap items-center gap-1.5 max-w-full">
                {/* 1. Native Mobile Camera Button (Top Priority on Mobile) */}
                <button
                  onClick={() => handleNativeCamera(CameraSource.Camera)}
                  className="px-3 py-1.5 rounded-lg text-xs font-black transition flex items-center gap-1.5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white shadow-sm active:scale-95 border border-emerald-400/40"
                  title="मोबाईल कॅमेऱ्याने धान्याचा फोटो काढा"
                >
                  <Camera className="w-3.5 h-3.5 text-amber-300" />
                  <span>📸 कॅमेऱ्याने फोटो काढा</span>
                </button>

                {/* 2. Native Photo Gallery Button */}
                <button
                  onClick={() => handleNativeCamera(CameraSource.Photos)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-[#0F623D] border border-emerald-200"
                  title="गॅलरीतून फोटो निवडा"
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>🖼️ गॅलरीतून निवडा</span>
                </button>

                {/* 3. FCI Benchmarks */}
                <button
                  onClick={() => {
                    stopCamera();
                    setActiveMode('presets');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                    activeMode === 'presets' 
                      ? 'bg-emerald-100 text-[#0F623D]' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>FCI नमुने</span>
                </button>

                {/* 4. Desktop Live Webcam */}
                <button
                  onClick={() => {
                    setActiveMode('camera');
                    startCamera();
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
                    activeMode === 'camera' 
                      ? 'bg-emerald-100 text-[#0F623D]' 
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>वेबकॅम</span>
                </button>

                {/* 5. Custom File Upload */}
                <label className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  activeMode === 'upload' 
                    ? 'bg-emerald-100 text-[#0F623D]' 
                    : 'text-gray-600 hover:bg-gray-100'
                }`}>
                  <Upload className="w-3.5 h-3.5" />
                  <span>अपलोड</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-[11px] text-emerald-800 font-mono font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  {gradingResult?.inferenceSource.includes('Roboflow') ? 'Roboflow API' : 'Edge AI Engine'}
                </span>
              </div>
            </div>

            {/* Viewport Display (Webcam or Image with Dynamic Bounding Boxes) */}
            <div className="relative w-full h-84 md:h-96 rounded-lg overflow-hidden border-2 border-gray-300 bg-gray-950 flex items-center justify-center select-none shadow-inner">
              {activeMode === 'camera' ? (
                <div className="w-full h-full relative bg-black flex items-center justify-center">
                  <video
                    ref={videoRef}
                    playsInline
                    autoPlay
                    muted
                    className="w-full h-full object-cover"
                  />
                  {cameraError ? (
                    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-6 text-center text-red-300">
                      <CameraOff className="w-10 h-10 text-red-400 mb-2" />
                      <p className="text-xs font-semibold mb-3">{cameraError}</p>
                      <button
                        onClick={startCamera}
                        className="fci-btn-primary text-xs py-1.5 px-3 flex items-center gap-1"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Retry Camera
                      </button>
                    </div>
                  ) : (
                    <div className="absolute bottom-4 inset-x-0 flex justify-center gap-3">
                      <button
                        onClick={captureCameraSnapshot}
                        className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-full shadow-lg flex items-center gap-2 text-xs transition border-2 border-white/40"
                      >
                        <Camera className="w-4 h-4" />
                        <span>Capture & Run Roboflow Vision</span>
                      </button>
                      <button
                        onClick={() => {
                          stopCamera();
                          setActiveMode('presets');
                        }}
                        className="px-3 py-2 bg-black/70 hover:bg-black text-white text-xs rounded-full border border-gray-600"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <img
                    src={currentImageSrc}
                    alt="Grain sample under analysis"
                    className="w-full h-full object-cover opacity-90 transition-opacity duration-300"
                  />

                  {/* Scanning Animation */}
                  {isScanning && (
                    <div className="absolute inset-0 bg-emerald-500/10 pointer-events-none flex flex-col justify-between">
                      <div className="w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_20px_#10B981] animate-bounce"></div>
                      <div className="flex items-center justify-center my-auto">
                        <div className="bg-black/85 px-4 py-2 rounded-full text-emerald-400 font-mono text-xs font-bold flex items-center gap-2 border border-emerald-500/50 shadow-2xl">
                          <Cpu className="w-4 h-4 animate-spin text-emerald-400" />
                          <span>ROBOFLOW KERNEL SEGMENTATION & LUSTER INFERENCE...</span>
                        </div>
                      </div>
                      <div className="w-full h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_20px_#10B981] animate-bounce"></div>
                    </div>
                  )}

                  {/* Real Dynamic Bounding Box Overlay */}
                  {!isScanning && showBoundingBoxes && visibleBoxes.map((box) => (
                    <div
                      key={box.id}
                      style={{
                        position: 'absolute',
                        left: `${box.x}%`,
                        top: `${box.y}%`,
                        width: `${box.width}%`,
                        height: `${box.height}%`,
                        borderColor: box.color,
                        borderWidth: '2px',
                        borderStyle: 'solid',
                        backgroundColor: `${box.color}22`
                      }}
                      className="rounded pointer-events-none transition-all duration-200"
                    >
                      {showConfidenceTags && (
                        <div 
                          style={{ backgroundColor: box.color }}
                          className="absolute -top-4 left-0 text-[8px] font-mono text-white font-bold px-1 rounded-sm shadow whitespace-nowrap"
                        >
                          {box.class} ({box.confidence}%)
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Viewport Crosshair Reticle Corners */}
                  <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-emerald-400 pointer-events-none"></div>
                  <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-emerald-400 pointer-events-none"></div>
                  <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-emerald-400 pointer-events-none"></div>
                  <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-emerald-400 pointer-events-none"></div>
                </>
              )}
            </div>

            {/* Bounding Box Filter Toolbar */}
            {gradingResult && activeMode !== 'camera' && (
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-100 text-xs">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] font-bold text-gray-500 mr-1 flex items-center gap-1">
                    <Sliders className="w-3 h-3 text-gray-400" /> Bounding Filters:
                  </span>
                  <button
                    onClick={() => setActiveBoxFilter('all')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition ${
                      activeBoxFilter === 'all' 
                        ? 'bg-gray-800 text-white border-gray-800' 
                        : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    All ({gradingResult.totalGrainsDetected})
                  </button>
                  <button
                    onClick={() => setActiveBoxFilter('healthy')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition ${
                      activeBoxFilter === 'healthy' 
                        ? 'bg-emerald-600 text-white border-emerald-600' 
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    Healthy ({gradingResult.healthyGrainsCount})
                  </button>
                  <button
                    onClick={() => setActiveBoxFilter('damaged')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition ${
                      activeBoxFilter === 'damaged' 
                        ? 'bg-red-600 text-white border-red-600' 
                        : 'bg-red-50 text-red-800 border-red-200 hover:bg-red-100'
                    }`}
                  >
                    Damaged ({gradingResult.damagedGrainsCount})
                  </button>
                  <button
                    onClick={() => setActiveBoxFilter('broken')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition ${
                      activeBoxFilter === 'broken' 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'bg-blue-50 text-blue-800 border-blue-200 hover:bg-blue-100'
                    }`}
                  >
                    Broken / Small ({gradingResult.brokenGrainsCount})
                  </button>
                  <button
                    onClick={() => setActiveBoxFilter('impurity')}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border transition ${
                      activeBoxFilter === 'impurity' 
                        ? 'bg-amber-600 text-white border-amber-600' 
                        : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                    }`}
                  >
                    Trash / Chaff ({gradingResult.foreignMatterCount})
                  </button>
                </div>

                <div className="flex items-center gap-3 text-[11px] text-gray-600">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showBoundingBoxes}
                      onChange={(e) => setShowBoundingBoxes(e.target.checked)}
                      className="rounded text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                    />
                    <span>Boxes</span>
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showConfidenceTags}
                      onChange={(e) => setShowConfidenceTags(e.target.checked)}
                      className="rounded text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                    />
                    <span>Scores</span>
                  </label>
                </div>
              </div>
            )}

            {/* Test Benchmark Selector Buttons */}
            <div className="mt-4 space-y-2">
              <p className="text-xs font-bold text-gray-700">{t('selectTestSample', 'Select FCI Calibrated Benchmark Sample:')}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {BENCHMARK_PRESETS.map(p => (
                  <button
                    key={p.id}
                    onClick={() => handlePresetSelect(p)}
                    className={`p-2 rounded-lg border text-left text-xs transition-all ${
                      currentImageId === p.id
                        ? 'border-[#0F623D] bg-emerald-50/80 font-bold text-emerald-950 shadow-sm ring-1 ring-[#0F623D]'
                        : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <div className="truncate text-[11px] font-bold">{p.name}</div>
                    <div className={`text-[10px] mt-0.5 ${p.expectedStatus === 'Accepted' ? 'text-emerald-700 font-semibold' : 'text-red-600 font-semibold'}`}>
                      {p.expectedGrade}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="mt-4 pt-3 border-t flex flex-wrap justify-between items-center gap-2">
              <button
                onClick={() => executeGrading(currentImageId.startsWith('sample_') ? currentImageId : currentImageSrc)}
                disabled={isScanning}
                className="fci-btn-primary flex items-center gap-1.5 text-xs py-2 px-3"
              >
                <Scan className="w-4 h-4" />
                <span>{isScanning ? 'Analyzing with Roboflow...' : t('rerunAiInspection', 'Re-Run AI Vision Inspection')}</span>
              </button>

              <div className="text-[11px] text-gray-500 flex items-center gap-1">
                <span>Latency:</span>
                <span className="font-mono font-bold text-gray-700">{gradingResult?.inferenceDurationMs || 0}ms</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: AI Grading Results & Official Standards (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5">
            {/* Status Banner */}
            {gradingResult && (
              <div className={`p-4 rounded-xl border flex items-center gap-3.5 ${
                gradingResult.status === 'Accepted'
                  ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                  : 'bg-red-50/90 border-red-200 text-red-950'
              }`}>
                {gradingResult.status === 'Accepted' ? (
                  <CheckCircle2 className="w-9 h-9 text-emerald-600 flex-shrink-0" />
                ) : (
                  <XCircle className="w-9 h-9 text-red-600 flex-shrink-0" />
                )}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider opacity-75">{t('aiVerdict', 'AI Classification Verdict')}</p>
                  <h4 className="text-base font-extrabold tracking-tight">{gradingResult.grade}</h4>
                  <p className="text-xs font-medium mt-0.5">
                    {gradingResult.status === 'Accepted' 
                      ? t('recommendedInward', 'Recommended for Immediate Inward Procurement') 
                      : t('failsFaqStandards', 'Fails Statutory FCI Fair Average Quality Standards')}
                  </p>
                </div>
              </div>
            )}

            {/* Objective Parameter Diagnostics */}
            {gradingResult && (
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b pb-1.5">
                  <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[11px]">
                    {t('objectiveParams', 'Objective Parameter Diagnostics')}
                  </h4>
                  <span className="text-[10px] text-gray-500 font-mono">FCI Specs 2024-25</span>
                </div>

                {/* Moisture */}
                <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200 flex justify-between items-center">
                  <div>
                    <span className="font-medium text-gray-700">{t('moistureContent', 'Moisture Content')}:</span>
                    <p className="text-[10px] text-gray-400">{t('fciMaxPermissible', 'FCI Max Permissible: 12.0%')}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-base font-bold font-mono ${gradingResult.moisture > 12.0 ? 'text-red-600' : 'text-emerald-800'}`}>
                      {gradingResult.moisture}%
                    </span>
                    <p className="text-[9px] font-bold uppercase text-gray-500">
                      {gradingResult.moisture > 12.0 ? t('fail', 'FAIL') : t('pass', 'PASS')}
                    </p>
                  </div>
                </div>

                {/* Damaged Grains */}
                <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200 flex justify-between items-center">
                  <div>
                    <span className="font-medium text-gray-700">{t('damagedDiscolored', 'Damaged / Discolored Grains')}:</span>
                    <p className="text-[10px] text-gray-400">{t('damagedMaxLimit', 'FCI Max Limit: 2.0%')}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-base font-bold font-mono ${gradingResult.damagedGrains > 2.0 ? 'text-red-600' : 'text-emerald-800'}`}>
                      {gradingResult.damagedGrains}%
                    </span>
                    <p className="text-[9px] font-bold uppercase text-gray-500">
                      {gradingResult.damagedGrains > 2.0 ? t('fail', 'FAIL') : t('pass', 'PASS')}
                    </p>
                  </div>
                </div>

                {/* Foreign Matter */}
                <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200 flex justify-between items-center">
                  <div>
                    <span className="font-medium text-gray-700">{t('foreignMatterTrash', 'Foreign Matter & Trash')}:</span>
                    <p className="text-[10px] text-gray-400">{t('foreignMatterMaxLimit', 'FCI Max Limit: 0.75%')}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-base font-bold font-mono ${gradingResult.foreignMatter > 0.75 ? 'text-red-600' : 'text-emerald-800'}`}>
                      {gradingResult.foreignMatter}%
                    </span>
                    <p className="text-[9px] font-bold uppercase text-gray-500">
                      {gradingResult.foreignMatter > 0.75 ? t('fail', 'FAIL') : t('pass', 'PASS')}
                    </p>
                  </div>
                </div>

                {/* Luster Sheen */}
                <div className="bg-gray-50 p-2.5 rounded-lg border border-gray-200 flex justify-between items-center">
                  <div>
                    <span className="font-medium text-gray-700">{t('lusterSheen', 'Luster & Vitreous Sheen')}:</span>
                    <p className="text-[10px] text-gray-400">{t('spectralReflectance', 'Spectral Reflectance Index')}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-base font-bold font-mono text-emerald-800">
                      {gradingResult.lusterScore} / 100
                    </span>
                    <p className="text-[9px] font-bold text-emerald-700 uppercase">
                      {gradingResult.lusterScore >= 80 ? t('highLuster', 'HIGH LUSTER') : 'REDUCED LUSTER'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* AI Explanation Box */}
            {gradingResult && (
              <div className="p-3.5 bg-indigo-50/70 border border-indigo-200 rounded-lg text-xs text-indigo-950 space-y-1">
                <p className="font-bold flex items-center gap-1.5 text-[11px] text-indigo-900">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> {t('modelRationale', 'Model Diagnostic Rationale')}:
                </p>
                <p className="leading-relaxed text-[11px] text-gray-700">
                  {gradingResult.aiExplanation}
                </p>
              </div>
            )}

            {/* Serverless Notice (if Edge Vision fallback active) */}
            {gradingResult?.serverlessStatus && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-[11px] text-amber-900 flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block">Roboflow Hybrid Fallback Active:</span>
                  <span className="text-amber-800">{gradingResult.serverlessStatus}</span>
                </div>
              </div>
            )}

            {/* Mandi Token Sync Section */}
            <div className="pt-3 border-t border-gray-200 space-y-3">
              <div className="space-y-1">
                <label className="block text-[11px] font-bold text-gray-700">
                  Select Active Mandi Token to Sync:
                </label>
                <select
                  value={selectedTokenId}
                  onChange={(e) => setSelectedTokenId(e.target.value)}
                  className="w-full text-xs font-semibold text-gray-800 bg-gray-50 border border-gray-300 rounded-lg px-2.5 py-2 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                >
                  {tokens.map(tk => (
                    <option key={tk.id} value={tk.id}>
                      Token #{tk.tokenNo} - {tk.farmerName} ({tk.commodity})
                    </option>
                  ))}
                </select>
              </div>

              {syncSuccessToast && (
                <div className="p-2.5 bg-emerald-100 border border-emerald-400 rounded-lg text-xs text-emerald-900 font-bold flex items-center gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>{syncSuccessToast}</span>
                </div>
              )}

              <button
                onClick={handleSyncToMandi}
                disabled={!gradingResult}
                className="w-full py-3 bg-[#0F623D] hover:bg-[#0A4A2D] text-white font-bold rounded-lg text-xs transition-all shadow-md flex items-center justify-center gap-2"
              >
                <span>{t('syncToMandiRecord', 'Sync Results to Mandi Quality Record')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
