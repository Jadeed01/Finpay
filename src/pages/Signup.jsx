import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Check } from 'lucide-react';

function Signup() {
  const perks = ['Free 14-day trial', 'No credit card required', 'Cancel anytime'];

  return (
    <main className="max-w-7xl mx-auto px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-in-up bg-white p-8 lg:p-10 rounded-3xl border border-gray-100 shadow-sm max-w-md mx-auto w-full order-2 lg:order-1">
          <h1 className="text-2xl font-bold text-[#180D39] mb-1">Create your account</h1>
          <p className="text-xs text-gray-500 mb-6">Start growing with Finpay today.</p>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Full name</label>
              <div className="relative">
                <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Your full name"
                  className="contact-input w-full pl-10 pr-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#2A8E9E]"
                />
              </div>
            </div>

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
                  type="password"
                  placeholder="Create a password"
                  className="contact-input w-full pl-10 pr-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#2A8E9E]"
                />
              </div>
            </div>

            <button className="w-full py-3 bg-[#2A8E9E] text-white text-xs font-semibold rounded-xl hover:bg-opacity-90 transition flex items-center justify-center gap-1">
              Create account
              <ArrowRight size={14} />
            </button>

            <p className="text-[10px] text-gray-400 text-center pt-1">
              By signing up you agree to our <a href="#" className="underline">terms</a> and <a href="#" className="underline">privacy policy</a>.
            </p>
          </form>

          <p className="text-xs text-gray-500 text-center mt-6">
            Already have an account? <Link to="/login" className="text-[#2A8E9E] font-semibold hover:underline">Log in</Link>
          </p>
        </div>

        <div className="hidden lg:flex flex-col justify-center bg-[#180D39] rounded-3xl p-12 h-full min-h-[520px] relative overflow-hidden order-1 lg:order-2">
          <div className="absolute bottom-10 left-10 w-56 h-56 bg-[#2A8E9E]/30 rounded-full blur-3xl animate-blob"></div>
          <p className="text-xs text-[#2A8E9E] uppercase tracking-wider mb-3 relative">Get started</p>
          <h2 className="text-3xl font-bold text-white leading-tight relative">
            Join thousands of<br />growing businesses.
          </h2>
          <div className="space-y-3 mt-6 relative">
            {perks.map((perk, idx) => (
              <div key={idx} className="flex items-center gap-2 text-gray-300 text-sm">
                <div className="w-5 h-5 rounded-full bg-[#2A8E9E]/20 flex items-center justify-center">
                  <Check size={12} className="text-[#2A8E9E]" />
                </div>
                {perk}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

export default Signup