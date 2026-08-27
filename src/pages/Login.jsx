import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, ArrowLeft } from 'lucide-react';

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="max-w-7xl mx-auto px-8 py-20">

        <Link to="/" className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-[#2A8E9E] transition mb-8">
  <ArrowLeft size={14} />
  Back to home
</Link>


      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="hidden lg:flex flex-col justify-center bg-[#180D39] rounded-3xl p-12 h-full min-h-[480px] relative overflow-hidden">
          <div className="absolute top-10 right-10 w-56 h-56 bg-[#2A8E9E]/30 rounded-full blur-3xl animate-blob"></div>
          <p className="text-xs text-[#2A8E9E] uppercase tracking-wider mb-3 relative">Welcome back</p>
          <h2 className="text-3xl font-bold text-white leading-tight relative">
            Pick up right where<br />you left off.
          </h2>
          <p className="text-gray-400 text-sm mt-4 max-w-xs relative">
            Log in to manage invoices, track cash flow, and keep your business moving.
          </p>
        </div>

        <div className="animate-fade-in-up bg-white p-8 lg:p-10 rounded-3xl border border-gray-100 shadow-sm max-w-md mx-auto w-full">
          <h1 className="text-2xl font-bold text-[#180D39] mb-1">Log in</h1>
          <p className="text-xs text-gray-500 mb-6">Welcome back to Finpay.</p>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
              <div className="relative">
                <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="contact-input w-full pl-10 pr-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#2A8E9E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Password</label>
              <div className="relative">
                <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="contact-input w-full pl-10 pr-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#2A8E9E]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-gray-500">
                <input type="checkbox" className="accent-[#2A8E9E]" />
                Remember me
              </label>
              <a href="#" className="text-[#2A8E9E] hover:underline">Forgot password?</a>
            </div>

            <button className="w-full py-3 bg-[#2A8E9E] text-white text-xs font-semibold rounded-xl hover:bg-opacity-90 transition flex items-center justify-center gap-1">
              Log in
              <ArrowRight size={14} />
            </button>
          </form>

          <p className="text-xs text-gray-500 text-center mt-6">
            Don't have an account? <Link to="/signup" className="text-[#2A8E9E] font-semibold hover:underline">Sign up</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login