import React, { useState } from 'react';
import { X, User, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import logo from "../../assets/5bb936a66bc42067f91fc1840bd6756920bbe0d8.png";
import { useNavigate } from 'react-router';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('demo@bluechip.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock credential validation
    if (email === 'demo@bluechip.com' && password === 'password123') {
      onClose();
      navigate('/dashboard');
    } else {
      setError('Invalid Email / Client ID or Password. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-[440px] bg-white rounded-[24px] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <button 
          onClick={onClose}
          className="absolute right-6 top-6 p-1 rounded-full hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600"
        >
          <X size={20} />
        </button>

        <div className="px-10 pt-12 pb-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <img src={logo} alt="Bluechip Logo" className="h-10 w-auto" />
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-[28px] font-extrabold text-slate-900 mb-2 leading-tight">
              Welcome Back!
            </h2>
            <p className="text-slate-500 text-[15px] font-medium">
              Access your institutional insurance portfolio.
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-100 rounded-lg flex items-start gap-2 text-red-600">
              <AlertCircle size={16} className="mt-0.5 shrink-0" />
              <span className="text-[13px] font-medium leading-tight">{error}</span>
            </div>
          )}

          {/* Form */}
          <form className="space-y-6" onSubmit={handleLogin} onClick={(e) => e.stopPropagation()}>
            {/* Email / Client ID */}
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider ml-1">
                EMAIL ADDRESS / CLIENT ID
              </label>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600">
                  <User size={18} />
                </div>
                <input 
                  type="text" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. client_88291"
                  className="w-full h-14 pl-12 pr-4 bg-white border border-slate-200 rounded-xl text-[15px] font-medium outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 placeholder:text-slate-300"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex justify-between items-end mb-1 px-1">
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  PASSWORD
                </label>
                <a href="#" className="text-[12px] font-bold text-blue-600 hover:text-blue-700 no-underline transition-colors">
                  Forgot Password?
                </a>
              </div>
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-600">
                  <Lock size={18} />
                </div>
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full h-14 pl-12 pr-12 bg-white border border-slate-200 rounded-xl text-[15px] font-medium outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/5 placeholder:text-slate-300"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember */}
            <div className="flex items-center gap-2 px-1 py-1">
              <input 
                type="checkbox" 
                id="remember" 
                className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <label htmlFor="remember" className="text-[14px] font-semibold text-slate-600 cursor-pointer select-none">
                Remember Account
              </label>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full h-14 bg-gradient-to-r from-[#2543b3] to-[#f97316] text-white rounded-xl font-bold text-[16px] flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/30 transition-all active:scale-[0.98] group mt-4"
            >
              Login to your Account
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 py-6 px-10 text-center border-t border-slate-100">
          <p className="text-[14px] text-slate-500 font-medium">
            Need help? <a href="#" className="text-blue-600 font-bold hover:underline">Contact our advisory team.</a>
          </p>
        </div>
      </div>
    </div>
  );
}
