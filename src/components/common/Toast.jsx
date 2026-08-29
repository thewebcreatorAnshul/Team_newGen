import React, { useEffect } from 'react';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const getStyle = () => {
    switch(type) {
      case 'error': return 'bg-red-500/10 border-red-500/30 text-red-400';
      case 'warning': return 'bg-amber-500/10 border-amber-500/30 text-amber-400';
      default: return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400';
    }
  };

  const getIcon = () => {
    switch(type) {
      case 'error': return <AlertTriangle size={14} className="text-red-400 shrink-0" />;
      case 'warning': return <AlertTriangle size={14} className="text-amber-400 shrink-0" />;
      default: return <CheckCircle size={14} className="text-emerald-400 shrink-0" />;
    }
  };

  return (
    <div className={`fixed bottom-5 right-5 z-50 border rounded-lg p-3.5 shadow-2xl flex items-center gap-3 animate-fade-in ${getStyle()}`}>
      {getIcon()}
      <span className="text-xs font-semibold">{message}</span>
      <button 
        onClick={onClose}
        className="p-0.5 hover:bg-white/10 rounded transition-colors cursor-pointer ml-2"
      >
        <X size={12} />
      </button>
    </div>
  );
}
