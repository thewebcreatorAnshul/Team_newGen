import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft } from 'lucide-react';

export default function Forbidden() {
  return (
    <div className="min-h-screen bg-bgPrimary flex flex-col justify-center items-center p-6 text-center">
      <ShieldAlert size={48} className="text-warningColor mb-4" />
      <h1 className="text-3xl font-extrabold text-textPrimary mb-2">403 - Access Forbidden</h1>
      <p className="text-xs text-textSecondary max-w-xs leading-relaxed mb-6">
        You do not possess the required cryptographic certificate payloads to decrypt this resource namespace.
      </p>
      <Link to="/" className="flex items-center gap-2 py-1.5 px-4 rounded-lg bg-accentColor text-white text-xs font-bold hover:bg-violet-600 transition-all border-none">
        <ArrowLeft size={13} />
        <span>Return to Home</span>
      </Link>
    </div>
  );
}
