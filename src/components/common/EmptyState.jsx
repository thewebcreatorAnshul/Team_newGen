import React from 'react';
import { Database } from 'lucide-react';

export default function EmptyState({ title = 'No Data Available', message = 'There are no active records in the current namespace.', icon: Icon = Database }) {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center border border-dashed border-borderColor rounded-xl bg-bgSecondary/30">
      <div className="w-10 h-10 rounded-lg bg-bgTertiary flex items-center justify-center text-textSecondary/60 mb-3 border border-borderColor">
        <Icon size={18} />
      </div>
      <h4 className="font-bold text-sm text-textPrimary mb-1">{title}</h4>
      <p className="text-xs text-textSecondary max-w-xs leading-relaxed">{message}</p>
    </div>
  );
}
