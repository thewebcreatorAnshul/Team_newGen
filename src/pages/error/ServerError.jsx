import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export default function ServerError() {
  return (
    <div className="min-h-screen bg-bgPrimary flex flex-col justify-center items-center p-6 text-center">
      <ShieldAlert size={48} className="text-dangerColor mb-4" />
      <h1 className="text-3xl font-extrabold text-textPrimary mb-2">500 - Gateway Error</h1>
      <p className="text-xs text-textSecondary max-w-xs leading-relaxed mb-6">
        An unhandled routing logic fault has disrupted the active secure environment namespace.
      </p>
      <Link to="/" className="flex items-center gap-2 py-1.5 px-4 rounded-lg bg-accentColor text-white text-xs font-bold hover:bg-violet-600 transition-all border-none">
        <ArrowLeft size={13} />
        <span>Return to Home</span>
      </Link>
    </div>
  );
}
