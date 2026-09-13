import React, { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';
import { isSingleAdminRegistered } from '../../lib/adminAuth';
import { useLanguage } from '../../context/LanguageContext';

interface FooterProps {
  onNavigate?: (route: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  const [adminExists, setAdminExists] = useState<boolean>(false);

  useEffect(() => {
    isSingleAdminRegistered().then(setAdminExists);
  }, []);

  const handleAdminClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('/admin/login');
    } else {
      window.location.hash = '/admin/login';
    }
  };

  return (
    <footer className="bg-[#072B1A] text-emerald-200/80 border-t border-emerald-800/80 py-3 px-4 sm:px-6 lg:px-8 mt-auto no-print">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[11px]">
        {/* Left: Official Copyright & System Info */}
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-amber-400/20 border border-amber-400/40 flex items-center justify-center font-serif font-bold text-amber-300 text-[10px]">
            श
          </div>
          <span>
            {t('footerCopyright', `© ${new Date().getFullYear()} शेतकरी राजा Portal. Designed & Maintained by National Informatics Centre (NIC).`)}
          </span>
        </div>

        {/* Right: Discrete Admin Portal Link (Strictly in Footer) */}
        <div className="flex items-center gap-3">
          <span className="text-[10px] text-emerald-400/50 hidden sm:inline">
            {t('govtEgovPortal', 'Government E-Governance Portal')}
          </span>
          <span className="text-emerald-700 hidden sm:inline">|</span>
          <a
            href="#/admin/login"
            onClick={handleAdminClick}
            className="inline-flex items-center gap-1.5 text-emerald-200 hover:text-amber-300 bg-emerald-900/60 hover:bg-emerald-800/80 px-2.5 py-1 rounded text-[11px] font-semibold transition-all border border-emerald-700/50 shadow-sm"
            title="Official Administrative & Management Terminal"
          >
            <Lock className="w-3 h-3 text-amber-400" />
            <span>
              {adminExists ? t('adminPortalLogin', 'Admin Portal Login') : t('adminSetup', 'Admin Setup (Single Slot)')}
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
};
