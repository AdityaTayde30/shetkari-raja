import React from 'react';

interface FciLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'white' | 'color';
}

export const FciLogo: React.FC<FciLogoProps> = ({ 
  className = '', 
  size = 'md',
  variant = 'color' 
}) => {
  const sizeClasses = {
    sm: 'w-7 h-7',
    md: 'w-9 h-9',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24'
  };

  const isWhite = variant === 'white';

  return (
    <div className={`relative flex items-center justify-center rounded-full ${sizeClasses[size]} ${isWhite ? 'bg-white/10' : 'bg-white shadow-sm border border-emerald-100'} ${className}`}>
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full p-1"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Circular Ring */}
        <circle cx="50" cy="50" r="46" stroke={isWhite ? '#ffffff' : '#0F623D'} strokeWidth="3" />
        <circle cx="50" cy="50" r="42" stroke={isWhite ? '#ffffff' : '#0F623D'} strokeWidth="1" strokeDasharray="3 2" />

        {/* Central Wheat Grain Cluster */}
        <path
          d="M50 20 C45 28 45 40 50 55 C55 40 55 28 50 20 Z"
          fill={isWhite ? '#ffffff' : '#2E7D32'}
        />
        <path
          d="M48 24 C40 32 38 42 45 52 C48 46 49 38 48 24 Z"
          fill={isWhite ? '#ffffff' : '#43A047'}
        />
        <path
          d="M52 24 C60 32 62 42 55 52 C52 46 51 38 52 24 Z"
          fill={isWhite ? '#ffffff' : '#43A047'}
        />
        <path
          d="M44 32 C34 40 32 52 42 60 C44 54 45 46 44 32 Z"
          fill={isWhite ? '#ffffff' : '#1B5E20'}
        />
        <path
          d="M56 32 C66 40 68 52 58 60 C56 54 55 46 56 32 Z"
          fill={isWhite ? '#ffffff' : '#1B5E20'}
        />

        {/* Wheat Stalk base */}
        <path d="M50 55 L50 82" stroke={isWhite ? '#ffffff' : '#0F623D'} strokeWidth="3" strokeLinecap="round" />
        
        {/* Left & Right Wreath Leaves */}
        <path
          d="M26 65 C22 52 28 38 38 32 C34 42 36 56 46 64 C38 66 30 68 26 65 Z"
          fill={isWhite ? '#ffffff' : '#2E7D32'}
          opacity="0.9"
        />
        <path
          d="M74 65 C78 52 72 38 62 32 C66 42 64 56 54 64 C62 66 70 68 74 65 Z"
          fill={isWhite ? '#ffffff' : '#2E7D32'}
          opacity="0.9"
        />

        {/* Bottom Ribbon / Pedestal */}
        <path
          d="M32 78 C42 84 58 84 68 78 L65 83 C56 87 44 87 35 83 Z"
          fill={isWhite ? '#ffffff' : '#E75B26'}
        />
      </svg>
    </div>
  );
};

export const DecorativeSwoosh: React.FC<{ position?: 'bottom-left' | 'top-right' }> = ({ 
  position = 'bottom-left' 
}) => {
  if (position === 'bottom-left') {
    return (
      <div className="absolute bottom-0 left-0 w-36 h-36 pointer-events-none z-0 overflow-hidden opacity-90">
        <svg viewBox="0 0 100 100" className="w-full h-full text-[#E75B26] fill-current">
          <path d="M0 100 C20 70 50 60 100 75 C70 90 40 100 0 100 Z" />
          <path d="M0 100 C30 50 65 40 100 45 C60 65 30 90 0 100 Z" opacity="0.8" />
          <path d="M0 60 C30 65 60 80 80 100 L0 100 Z" opacity="0.6" />
        </svg>
      </div>
    );
  }

  return (
    <div className="absolute top-0 right-0 w-36 h-36 pointer-events-none z-0 overflow-hidden opacity-90">
      <svg viewBox="0 0 100 100" className="w-full h-full text-[#E75B26] fill-current">
        <path d="M100 0 C70 30 60 60 75 100 C90 70 100 40 100 0 Z" />
        <path d="M100 0 C50 30 40 65 45 100 C65 60 90 30 100 0 Z" opacity="0.8" />
      </svg>
    </div>
  );
};
