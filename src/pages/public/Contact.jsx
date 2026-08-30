import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setForm({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-bgPrimary flex flex-col">
      {/* Top Navbar */}
      <nav className="h-16 border-b border-borderColor bg-bgSecondary/60 backdrop-blur px-6 md:px-12 flex justify-between items-center fixed top-0 left-0 right-0 z-50">
        <Link to="/" className="flex items-center gap-2">
          <Shield size={20} className="text-accentColor" />
          <span className="font-extrabold text-base tracking-tight text-textPrimary">CipherScope</span>
        </Link>
        <div className="flex gap-3">
          <Link to="/" className="py-1.5 px-4 rounded-lg text-xs font-semibold hover:bg-bgTertiary text-textPrimary transition-all">Home</Link>
          <Link to="/dashboard/overview" className="py-1.5 px-4 rounded-lg text-xs font-semibold bg-accentColor text-white hover:bg-violet-600 transition-all">Dashboard</Link>
        </div>
      </nav>

      <main className="flex-1 max-w-4xl mx-auto px-6 pt-32 pb-16 w-full">
        <h1 className="text-3xl font-extrabold text-textPrimary mb-2 text-center">Contact Our Lab</h1>
        <p className="text-sm text-textSecondary mb-8 text-center">Reach out to team <strong className="text-accentColor">new gen</strong> for custom VPN security validations.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Info Details */}
          <div className="flex flex-col gap-6">
            <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex gap-4 items-start">
              <Mail className="text-accentColor shrink-0 mt-1" size={18} />
              <div>
                <h3 className="font-bold text-xs text-textPrimary mb-1">Email Support</h3>
                <p className="text-xs text-textSecondary">support@cipherscope.lan</p>
                <p className="text-[10px] text-textSecondary/50 mt-1">Response window: &lt; 12 hours</p>
              </div>
            </div>

            <div className="bg-bgSecondary border border-borderColor rounded-xl p-5 flex gap-4 items-start">
              <MapPin className="text-successColor shrink-0 mt-1" size={18} />
              <div>
                <h3 className="font-bold text-xs text-textPrimary mb-1">Research Laboratory</h3>
                <p className="text-xs text-textSecondary">Team new gen Cyber Lab, Sector-V</p>
                <p className="text-[10px] text-textSecondary/50 mt-1">Kolkata, India</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-bgSecondary border border-borderColor rounded-xl p-6">
            <h3 className="font-bold text-sm text-textPrimary mb-4">Send Message</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-[10px] font-bold text-textSecondary uppercase tracking-wider mb-2">Operator Name</label>
                <input 
                  type="text" 
                  className="w-full py-2 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-textSecondary uppercase tracking-wider mb-2">Secure Email Address</label>
                <input 
                  type="email" 
                  className="w-full py-2 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-textSecondary uppercase tracking-wider mb-2">Message Payload</label>
                <textarea 
                  className="w-full py-2 px-3 rounded-lg bg-bgTertiary border border-borderColor text-textPrimary text-xs outline-none focus:border-accentColor transition-colors min-h-[80px]"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              <button 
                type="submit" 
                className="w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-accentColor text-white hover:bg-violet-600 transition-all cursor-pointer border-none"
              >
                <Send size={12} />
                <span>{submitted ? 'Transmission Sent...' : 'Transmit Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </main>

      <footer className="border-t border-borderColor bg-bgSecondary py-6 text-center text-xs text-textSecondary mt-auto">
        CipherScope &copy; 2026 | Built by <strong className="text-accentColor">new gen</strong>
      </footer>
    </div>
  );
}
