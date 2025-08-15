import React from 'react';
import { ExclamationCircleIcon } from './Icons';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
}

export const InputField: React.FC<InputFieldProps> = ({ label, id, error, className, ...props }) => {
  const baseInputClasses = "block w-full px-4 py-2.5 text-slate-700 bg-white border rounded-md focus:outline-none focus:ring-2 transition-colors duration-200";
  const normalClasses = "border-slate-300 focus:border-sky-500 focus:ring-sky-500/30";
  const errorClasses = "border-red-500 focus:border-red-500 focus:ring-red-500/30";

  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-medium text-slate-600 mb-1">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          className={`${baseInputClasses} ${error ? errorClasses : normalClasses} ${className}`}
          {...props}
        />
        {error && <ExclamationCircleIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-red-500" />}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
};
