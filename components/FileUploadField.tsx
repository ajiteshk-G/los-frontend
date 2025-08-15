import React, { useRef } from 'react';
import { ArrowUpTrayIcon, DocumentCheckIcon, TrashIcon } from './Icons';

interface FileUploadFieldProps {
  id: string;
  label: string;
  file: File | null;
  onFileSelect: (id: string, file: File | null) => void;
  error?: string;
  accept?: string;
  className?: string;
}

export const FileUploadField: React.FC<FileUploadFieldProps> = ({ id, label, file, onFileSelect, error, accept, className }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files ? e.target.files[0] : null;
    onFileSelect(id, selectedFile);
  };

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileSelect(id, null);
    if (inputRef.current) {
        inputRef.current.value = '';
    }
  };

  const baseClasses = "relative flex items-center h-12 px-4 text-slate-700 bg-white border-2 border-dashed rounded-md focus:outline-none focus:ring-2 focus:ring-offset-1 transition-colors duration-200 cursor-pointer";
  const normalClasses = "border-slate-300 hover:border-sky-500 focus:border-sky-500 focus:ring-sky-500/30";
  const errorClasses = "border-red-500 hover:border-red-600 focus:border-red-500 focus:ring-red-500/30";
  const successClasses = "border-emerald-500 bg-emerald-50 text-emerald-900";

  return (
    <div className={`w-full ${className || ''}`}>
      <label htmlFor={id} className="block text-sm font-medium text-slate-600 mb-1">
        {label}
      </label>
      <div 
        className={`${baseClasses} ${error ? errorClasses : (file ? successClasses : normalClasses)}`}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current?.click()}
        tabIndex={0}
        role="button"
        aria-label={`Upload ${label}`}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          className="hidden"
          onChange={handleFileChange}
          accept={accept || "image/*,application/pdf"}
        />
        {file ? (
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2 overflow-hidden">
                    <DocumentCheckIcon className="w-6 h-6 text-emerald-600 flex-shrink-0" />
                    <span className="text-sm font-medium truncate" title={file.name}>{file.name}</span>
                </div>
                <button
                    type="button"
                    onClick={handleRemoveFile}
                    className="p-1 rounded-full hover:bg-slate-200 flex-shrink-0 ml-2"
                    aria-label={`Remove ${file.name}`}
                >
                    <TrashIcon className="w-5 h-5 text-slate-500 hover:text-red-600" />
                </button>
            </div>
        ) : (
            <div className="flex items-center justify-center gap-2 text-slate-500 w-full">
                <ArrowUpTrayIcon className="w-5 h-5"/>
                <span className="text-sm font-medium">Click to upload</span>
            </div>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
};
