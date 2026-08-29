import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmationDialog({ isOpen, onClose, onConfirm, title, message, confirmText = 'Confirm' }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
      <div 
        className="w-full max-w-sm bg-bgSecondary border border-borderColor rounded-xl overflow-hidden shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-borderColor">
          <h3 className="font-bold text-sm text-textPrimary tracking-tight flex items-center gap-1.5">
            <AlertTriangle size={15} className="text-warningColor" />
            <span>{title}</span>
          </h3>
          <button 
            onClick={onClose}
            className="p-1 text-textSecondary hover:text-textPrimary bg-bgTertiary border border-borderColor rounded-md transition-colors cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>

        <div className="p-5 text-xs md:text-sm">
          <p className="text-textSecondary leading-relaxed mb-6">{message}</p>
          <div className="flex justify-end gap-3">
            <button 
              onClick={onClose}
              className="py-1.5 px-4 border border-borderColor bg-bgTertiary text-textSecondary hover:text-textPrimary rounded-lg text-xs font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button 
              onClick={() => { onConfirm(); onClose(); }}
              className="py-1.5 px-4 bg-dangerColor text-white hover:bg-red-600 rounded-lg text-xs font-bold cursor-pointer"
            >
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
