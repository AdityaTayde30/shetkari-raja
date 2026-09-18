import React from 'react';
import { Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface SuccessModalProps {
  isOpen: boolean;
  message: string;
  onOk: () => void;
  onViewSlip?: () => void;
  slipButtonText?: string;
  showSlipButton?: boolean;
  extraContent?: React.ReactNode;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  isOpen,
  message,
  onOk,
  onViewSlip,
  slipButtonText = 'SLIP',
  showSlipButton = true,
  extraContent
}) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-8 flex flex-col items-center text-center transform transition-all border border-gray-100">
        {/* Green Check Circle */}
        <div className="w-16 h-16 rounded-full bg-[#27A867] flex items-center justify-center mb-6 shadow-md shadow-green-500/20">
          <Check className="w-10 h-10 text-white stroke-[3]" />
        </div>

        {/* Message */}
        <p className="text-gray-800 text-lg font-medium mb-4 leading-relaxed">
          {t(message, message)}
        </p>

        {extraContent && (
          <div className="w-full mb-6">
            {extraContent}
          </div>
        )}

        {/* Buttons */}
        <div className="flex items-center justify-center gap-4 w-full">
          <button
            onClick={onOk}
            className="min-w-[90px] py-2 px-5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white font-semibold rounded text-sm transition-all shadow-sm active:scale-95"
          >
            {t('ok', 'OK')}
          </button>
          
          {showSlipButton && onViewSlip && (
            <button
              onClick={onViewSlip}
              className="min-w-[90px] py-2 px-5 bg-[#0F623D] hover:bg-[#0A4A2D] text-white font-semibold rounded text-sm transition-all shadow-sm active:scale-95 flex items-center justify-center gap-1"
            >
              {t(slipButtonText, slipButtonText)}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
