import React from 'react';

export const CymbalLogo: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex items-center gap-4 ${className}`} aria-label="Cymbal Bank">
    <svg
      width="52"
      height="52"
      viewBox="0 0 52 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="26" cy="26" r="26" fill="#1E8E3E" />
      <path
        d="M18.7075 18.7075C18.7075 24.3223 13 26 13 26C13 26 18.7075 27.6777 18.7075 33.2925C24.3223 33.2925 26 39 26 39C26 39 27.6777 33.2925 33.2925 33.2925C33.2925 27.6777 39 26 39 26C39 26 33.2925 24.3223 33.2925 18.7075C27.6777 18.7075 26 13 26 13C26 13 24.3223 18.7075 18.7075 18.7075Z"
        fill="white"
      />
    </svg>
    <div className="flex flex-col">
      <span className="text-4xl font-black text-slate-800 leading-none tracking-tight">Cymbal</span>
      <span className="text-4xl font-black text-slate-800 leading-none tracking-tight">Bank</span>
    </div>
  </div>
);
