
import React from 'react';
import { CymbalLogo } from './CymbalLogo';

export const Header: React.FC = () => {
  return (
    <header className="flex flex-col items-start gap-2">
      <CymbalLogo />
      <p className="text-3xl font-bold text-slate-700 mt-4">Loan Application Portal</p>
    </header>
  );
};
