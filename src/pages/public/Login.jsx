import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Key, Mail, ArrowRight } from 'lucide-react';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // In a real app we'd authenticate, here we simulate authentication and redirect to overview
    navigate('/dashboard/overview');
  };

  return (
    <div className="min-h-screen bg-bgPrimary flex flex-col justify-center items-center p-6">
      {/* Brand logo back link */}
      <Link to="/" className="flex items-center gap-2 mb-8">
        <Shield size={24} className="text-accentColor" />
        <span className="font-extrabold text-xl tracking-tight text-textPrimary">CipherScope</span>
      </Link>

      <div className="w-full max-w-sm bg-bgSecondary border border-borderColor rounded-xl p-6 shadow-2xl">
        <h2 className="font-extrabold text-lg text-textPrimary mb-1">Access CipherScope</h2>
        <p className="text-xs text-textSecondary mb-6">Enter secure operator credentials to sign in.</p>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider flex items-center gap-1">
              <Mail size={10} />
              <span>Operator Email</span>
            </label>
            <input 
              type="email" 
              className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors"
              placeholder="operator@cipherscope.lan"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-textSecondary uppercase tracking-wider flex items-center gap-1">
              <Key size={10} />
              <span>Authentication Key</span>
            </label>
            <input 
              type="password" 
              className="w-full py-2.5 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors"
              placeholder="••••••••••••"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
          </div>

          <button 
            type="submit" 
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none shadow-[0_0_12px_rgba(99,102,241,0.2)] mt-2"
          >
            <span>Decrypt Credentials</span>
            <ArrowRight size={13} />
          </button>
        </form>

        <div className="border-t border-borderColor pt-4 mt-6 text-center text-xs text-textSecondary">
          <span>Need system access? </span>
          <Link to="/register" className="text-accentColor hover:underline">Register console</Link>
        </div>
      </div>
      
      <span className="text-[10px] text-textSecondary/40 mt-8 font-mono">CipherScope Operator Console | team new gen</span>
    </div>
  );
}
