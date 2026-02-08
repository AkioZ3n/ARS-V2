import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-10" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Blue and Gold Radial Dot Logo */}
      <svg viewBox="0 0 100 100" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        
        {/* Blue Side (Left/Bottom) */}
        <g fill="#1D4ED8"> {/* Corporate Blue */}
            {/* Outer Ring Blue */}
            <circle cx="20" cy="50" r="3.5" />
            <circle cx="25" cy="65" r="3.5" />
            <circle cx="35" cy="78" r="3.5" />
            <circle cx="50" cy="85" r="3.5" />
            <circle cx="65" cy="78" r="3.5" />
            <circle cx="22" cy="35" r="3.5" />
            
            {/* Middle Ring Blue */}
            <circle cx="32" cy="50" r="2.5" />
            <circle cx="36" cy="60" r="2.5" />
            <circle cx="43" cy="68" r="2.5" />
            <circle cx="50" cy="72" r="2.5" />
            <circle cx="57" cy="68" r="2.5" />
            <circle cx="34" cy="40" r="2.5" />

            {/* Inner Ring Blue */}
            <circle cx="42" cy="50" r="1.8" />
            <circle cx="44" cy="56" r="1.8" />
            <circle cx="48" cy="60" r="1.8" />
            <circle cx="52" cy="60" r="1.8" />
        </g>

        {/* Gold Side (Right/Top) */}
        <g fill="#D4AF37"> {/* Gold */}
             {/* Outer Ring Gold */}
            <circle cx="80" cy="50" r="3.5" />
            <circle cx="75" cy="35" r="3.5" />
            <circle cx="65" cy="22" r="3.5" />
            <circle cx="50" cy="15" r="3.5" />
            <circle cx="35" cy="22" r="3.5" />
            <circle cx="78" cy="65" r="3.5" />

            {/* Middle Ring Gold */}
            <circle cx="68" cy="50" r="2.5" />
            <circle cx="64" cy="40" r="2.5" />
            <circle cx="57" cy="32" r="2.5" />
            <circle cx="50" cy="28" r="2.5" />
            <circle cx="43" cy="32" r="2.5" />
            <circle cx="66" cy="60" r="2.5" />

            {/* Inner Ring Gold */}
            <circle cx="58" cy="50" r="1.8" />
            <circle cx="56" cy="44" r="1.8" />
            <circle cx="52" cy="40" r="1.8" />
            <circle cx="48" cy="40" r="1.8" />
        </g>
        
        {/* Star */}
        <path d="M 75 25 L 78 32 L 85 35 L 78 38 L 75 45 L 72 38 L 65 35 L 72 32 Z" fill="#D4AF37" />

      </svg>
      <div className="flex flex-col justify-center">
        <span className="font-bold text-[18px] leading-tight tracking-tight text-slate-900">
          Axion
        </span>
        <span className="font-medium text-[14px] leading-none tracking-wide text-gold">
          Remote Services
        </span>
      </div>
    </div>
  );
};