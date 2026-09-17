import React from 'react';
import { useProcurement } from '../../context/ProcurementContext';
import { useLanguage } from '../../context/LanguageContext';
import { UserRole } from '../../types';
import { Shield, ArrowRightLeft } from 'lucide-react';

export const RoleSwitcher: React.FC = () => {
  const { currentUser, switchRole } = useProcurement();
  const { t } = useLanguage();

  if (!currentUser) return null;

  const roles: { role: UserRole; label: string; desc: string }[] = [
    { role: 'mandi_ta', label: t('mandiTa', 'Mandi TA Officer'), desc: 'Book Token, Quality, Weigh, Pay, Dispatch Chit' },
    { role: 'weighbridge_incharge', label: t('weighbridgeIncharge', 'Weighbridge In-charge'), desc: 'In-Weight Gross & Out-Weight Tare' },
    { role: 'depot_manager', label: t('depotManager', 'Depot Manager'), desc: 'Depot Receipts, Stacking, Gatepass, DSR Report' }
  ];

  return (
    <div className="fixed bottom-3 right-4 z-40 bg-white/95 backdrop-blur-md border border-gray-300 rounded-lg shadow-xl p-2.5 flex items-center gap-3 text-xs text-gray-800 no-print">
      <div className="flex items-center gap-1.5 text-emerald-800 font-semibold border-r border-gray-200 pr-2.5">
        <Shield className="w-4 h-4 text-[#0F623D]" />
        <div>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">{t('actingRole', 'Acting Role')}</p>
          <p className="font-bold text-[#0F623D]">{t(currentUser.roleName, currentUser.roleName)}</p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <ArrowRightLeft className="w-3.5 h-3.5 text-gray-400 mr-1" />
        {roles.map(r => (
          <button
            key={r.role}
            onClick={() => switchRole(r.role)}
            className={`px-2 py-1 rounded text-[11px] font-semibold transition-all ${
              currentUser.role === r.role
                ? 'bg-[#0F623D] text-white shadow-sm'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
            title={r.desc}
          >
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
};
