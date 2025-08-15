import React from 'react';
import type { LoanInfo } from '../types';

interface LoanTypeCardProps {
  loan: LoanInfo;
  isSelected: boolean;
  onSelect: () => void;
}

export const LoanTypeCard: React.FC<LoanTypeCardProps> = ({ loan, isSelected, onSelect }) => {
  const baseClasses = "flex flex-col items-center justify-center p-6 rounded-lg border-2 cursor-pointer transition-all duration-200 ease-in-out transform hover:-translate-y-1";
  const selectedClasses = "bg-sky-100 border-sky-500 shadow-md text-sky-800";
  const unselectedClasses = "bg-white border-slate-200 hover:border-sky-400 hover:shadow-sm text-slate-600";
  
  const Icon = loan.icon;
  
  return (
    <div
      onClick={onSelect}
      className={`${baseClasses} ${isSelected ? selectedClasses : unselectedClasses}`}
      role="radio"
      aria-checked={isSelected}
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect()}
    >
      <Icon className={`w-8 h-8 mb-2 ${isSelected ? 'text-sky-600' : 'text-slate-500'}`} />
      <span className="font-semibold text-sm">{loan.name}</span>
    </div>
  );
};
