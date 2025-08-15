
import React from 'react';
import { XMarkIcon } from './Icons';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-slate-900/60 z-50 flex justify-center items-center p-4 backdrop-blur-sm" 
      onClick={onClose} 
      role="dialog" 
      aria-modal="true"
    >
      <div 
        className="bg-white rounded-xl shadow-2xl w-full max-w-md relative animate-fade-in" 
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose} 
          className="absolute top-3 right-3 p-1 text-slate-400 hover:text-slate-600 transition-colors rounded-full hover:bg-slate-100" 
          aria-label="Close dialog"
        >
          <XMarkIcon className="w-6 h-6" />
        </button>
        <div className="p-6 sm:p-8">
            {children}
        </div>
      </div>
    </div>
  );
};
