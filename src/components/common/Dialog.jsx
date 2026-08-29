import React from 'react';
import { X } from 'lucide-react';

export default function Dialog({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div 
        className="w-full max-w-lg bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-borderColor">
          <h3 className="font-bold text-sm text-textPrimary tracking-tight">{title}</h3>
          <button 
            onClick={onClose}
            className="p-1 text-textSecondary hover:text-textPrimary bg-bgTertiary border border-borderColor rounded-md transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 max-h-[80vh] overflow-y-auto text-xs md:text-sm">
          {children}
        </div>
      </div>
    </div>
  );
}
