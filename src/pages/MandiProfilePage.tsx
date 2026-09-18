import React from 'react';
import { Building2, MapPin, Phone, Mail, CheckCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const MandiProfilePage: React.FC<{ onNavigate: (route: string) => void }> = ({ onNavigate }) => {
  const { t } = useLanguage();
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Title */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">{t('welcomeMandi', 'Welcome to KarnalMandi01')}</h1>
          <p className="text-xs text-gray-500">{t('mandiProfile', 'Mandi Profile & Depot Linkage Specification')}</p>
        </div>
        <button
          onClick={() => onNavigate('/mandiProcurement/tokenBooking')}
          className="fci-btn-primary flex items-center gap-1.5"
        >
          <span>{t('startTokenBooking', 'Start Token Booking')}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Main Profile Card (matching frame_075s.jpg) */}
      <div className="bg-[#B9C9C2] p-8 rounded-lg shadow-sm border border-[#9BB2A8] text-gray-900 text-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('name', 'Name')}:</span>
            <span className="font-bold text-gray-900">KarnalMandi01</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('address1', 'Address 1')}:</span>
            <span>a1</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('address2', 'Address 2')}:</span>
            <span className="text-gray-600">{t('notAvailable', 'Not Available')}</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('address3', 'Address 3')}:</span>
            <span className="text-gray-600">{t('notAvailable', 'Not Available')}</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('city', 'City')}:</span>
            <span>a2</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('state', 'State')}:</span>
            <span className="font-bold">HARYANA</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('revenueDistrict', 'Revenue District')}:</span>
            <span>Karnal</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('pinCode', 'PIN Code')}:</span>
            <span className="font-mono">455555</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('associatedPincode', 'Associated Pincode')}:</span>
            <span className="font-mono">565656</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('emailId', 'Email Id')}:</span>
            <span className="font-mono">abc@company.com</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('isPurchasingCenter', 'Is Purchasing Center ?')}:</span>
            <span className="font-bold text-emerald-900 uppercase">{t('yes', 'YES')}</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('phoneNumber', 'PhoneNumber')}:</span>
            <span className="font-mono">0343243434</span>
          </div>

          <div className="flex justify-between items-center py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('status', 'Status')}:</span>
            <span className="px-2.5 py-0.5 bg-emerald-800 text-white rounded text-xs font-bold uppercase">
              {t('active', 'ACTIVE')}
            </span>
          </div>

          <div className="flex justify-between items-start py-1 border-b border-black/10">
            <span className="font-semibold text-gray-800">{t('depotsAssociated', 'Depots Associated')}:</span>
            <div className="text-right font-medium">
              <p>Karnal</p>
              <p className="font-bold text-emerald-900">FSD_KARNAL</p>
              <p>BG Panipat</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
