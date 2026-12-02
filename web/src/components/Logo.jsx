import React from 'react';

export const CognyxLogo = ({ size = "md", showText = true, className = "" }) => {
  const sizeMap = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
    xl: "w-12 h-12"
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* 3D Layered Cyan Stack Mark */}
      <div className={`relative ${sizeMap[size] || sizeMap.md} flex items-center justify-center`}>
        <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-[0_0_12px_rgba(0,213,232,0.4)]">
          {/* Layer 4: Reflection Memory (Top) */}
          <polygon points="20,4 36,12 20,20 4,12" fill="#00D5E8" />
          <polygon points="20,20 36,12 36,14 20,22 4,14 4,12" fill="#00AEC0" opacity="0.8" />

          {/* Layer 3: Long-Term Memory */}
          <polygon points="20,11 36,19 20,27 4,19" fill="#2590E8" opacity="0.85" />
          <polygon points="20,27 36,19 36,21 20,29 4,21 4,19" fill="#1C6FB5" opacity="0.8" />

          {/* Layer 2: Mid-Term Memory */}
          <polygon points="20,18 36,26 20,34 4,26" fill="#1952B3" opacity="0.7" />
          <polygon points="20,34 36,26 36,28 20,36 4,28 4,26" fill="#133D85" opacity="0.8" />

          {/* Layer 1: Short-Term Memory (Bottom) */}
          <polygon points="20,25 36,33 20,41 4,33" fill="#0F3375" opacity="0.55" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5 leading-none">
            <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white font-sans">
              Cogn<span className="text-[#0284C7] dark:text-[#00D5E8]">yx</span>
            </span>
          </div>
          <span className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono mt-0.5">
            Cognitive Intelligence
          </span>
        </div>
      )}
    </div>
  );
};

export const EdgeQuantLogo = CognyxLogo;
export default CognyxLogo;

