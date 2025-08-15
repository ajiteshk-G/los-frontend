
import React, { useRef, useState, useCallback } from 'react';
import { ArrowUpTrayIcon, DocumentIcon, TrashIcon } from './Icons';

interface MultiFileUploadFieldProps {
  id: string;
  files: File[];
  onFilesSelect: (id: string, files: File[]) => void;
  error?: string;
  accept?: string;
}

export const MultiFileUploadField: React.FC<MultiFileUploadFieldProps> = ({ id, files, onFilesSelect, error, accept }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      const uniqueNewFiles = newFiles.filter(nf => !files.some(ef => ef.name === nf.name && ef.size === nf.size));
      onFilesSelect(id, [...files, ...uniqueNewFiles]);
    }
  };

  const handleRemoveFile = (fileToRemove: File) => {
    const updatedFiles = files.filter(file => file !== fileToRemove);
    onFilesSelect(id, updatedFiles);
    if (inputRef.current) {
        inputRef.current.value = '';
    }
  };
  
  const onDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);
  
  const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);
  
  const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles = Array.from(e.dataTransfer.files);
      const uniqueNewFiles = newFiles.filter(nf => !files.some(ef => ef.name === nf.name && ef.size === nf.size));
      onFilesSelect(id, [...files, ...uniqueNewFiles]);
      e.dataTransfer.clearData();
    }
  }, [files, id, onFilesSelect]);


  const baseClasses = "relative flex flex-col items-center justify-center p-6 text-slate-700 bg-white border-2 border-dashed rounded-md focus:outline-none focus:ring-2 focus:ring-offset-1 transition-colors duration-200 cursor-pointer";
  const normalClasses = "border-slate-300 hover:border-sky-500 focus:border-sky-500 focus:ring-sky-500/30";
  const errorClasses = "border-red-500 hover:border-red-600 focus:border-red-500 focus:ring-red-500/30";
  const dragOverClasses = "border-sky-500 bg-sky-50";

  return (
    <div className="w-full">
      <div 
        className={`${baseClasses} ${error ? errorClasses : (isDragging ? dragOverClasses : normalClasses)}`}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current?.click()}
        tabIndex={0}
        role="button"
        aria-label="Upload documents"
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
      >
        <input
          ref={inputRef}
          id={id}
          type="file"
          multiple
          className="hidden"
          onChange={handleFileChange}
          accept={accept || "image/*,application/pdf"}
        />
        <div className="flex flex-col items-center justify-center gap-2 text-slate-500 text-center">
            <ArrowUpTrayIcon className="w-8 h-8"/>
            <p className="font-semibold">Click to upload or drag and drop</p>
            <p className="text-xs">PDF, PNG, JPG accepted</p>
        </div>
      </div>
      <div className="mt-4">
        {files.length > 0 && (
            <ul className="space-y-2">
                {files.map((file, index) => (
                    <li key={index} className="flex items-center justify-between bg-slate-50 p-3 rounded-md border border-slate-200 animate-fade-in">
                        <div className="flex items-center gap-3 overflow-hidden">
                            <DocumentIcon className="w-6 h-6 text-slate-500 flex-shrink-0" />
                            <span className="text-sm font-medium text-slate-700 truncate" title={file.name}>{file.name}</span>
                        </div>
                        <button
                            type="button"
                            onClick={() => handleRemoveFile(file)}
                            className="p-1 rounded-full hover:bg-slate-200 flex-shrink-0 ml-2"
                            aria-label={`Remove ${file.name}`}
                        >
                            <TrashIcon className="w-5 h-5 text-slate-500 hover:text-red-600" />
                        </button>
                    </li>
                ))}
            </ul>
        )}
      </div>
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
};