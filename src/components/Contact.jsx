import React, { useState } from 'react';
import { Mail, Phone, Clock, Loader2, CheckCircle2 } from 'lucide-react';

function Contact() {
  const [status, setStatus] = useState('idle'); // idle | loading | success

  const handleSubmit = (e) => {
    e.preventDefault();
    if (status !== 'idle') return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <main className="max-w-7xl mx-auto px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Side Info */}
        <div className="space-y-6">
          <span className="px-4 py-1.5 text-xs font-semibold text-[#2A8E9E] bg-[#E9F3F4] rounded-full inline-block">
            Contact us
          </span>
          <h1 className="text-4xl lg:text-5xl font-bold text-[#180D39]">
            We're here to help
          </h1>
          <p className="text-xs text-gray-500 max-w-sm leading-relaxed">
            Need support or have a question? We're here to help. Email, call, or complete the form to learn how Finpay can solve your problem.
          </p>

          <div className="space-y-3 pt-4">
            <div className="info-card flex items-center space-x-3 text-xs text-[#180D39] bg-white p-3.5 rounded-xl border border-gray-100 max-w-sm">
              <Mail size={16} className="text-[#2A8E9E]" />
              <span>support@finpay.com</span>
            </div>
            <div className="info-card flex items-center space-x-3 text-xs text-[#180D39] bg-white p-3.5 rounded-xl border border-gray-100 max-w-sm">
              <Phone size={16} className="text-[#2A8E9E]" />
              <span>(+1) 7382 5392 9301</span>
            </div>
            <div className="info-card flex items-center space-x-3 text-xs text-[#180D39] bg-white p-3.5 rounded-xl border border-gray-100 max-w-sm">
              <Clock size={16} className="text-[#2A8E9E]" />
              <span>Monday to Friday, 9 AM - 5 PM (GMT)</span>
            </div>
          </div>
        </div>

        {/* Right Side Form */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
          <h2 className="text-2xl font-bold text-[#180D39] mb-6">Let's talk</h2>
          
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">First name</label>
                <input 
                  type="text" 
                  placeholder="First name" 
                  className="contact-input w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#2A8E9E]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Last name</label>
                <input 
                  type="text" 
                  placeholder="Last name" 
                  className="contact-input w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#2A8E9E]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
              <input 
                type="email" 
                placeholder="Your email" 
                className="contact-input w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#2A8E9E]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Phone number</label>
              <div className="flex gap-2">
                <span className="px-3 py-2.5 text-xs border border-gray-200 rounded-xl text-gray-400 bg-gray-50 flex items-center">
                  +1
                </span>
                <input 
                  type="tel" 
                  placeholder="Phone number" 
                  className="contact-input flex-1 px-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#2A8E9E]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Message</label>
              <textarea 
                rows={4} 
                placeholder="Enter your message" 
                className="contact-input w-full px-3.5 py-2.5 text-xs border border-gray-200 rounded-xl focus:outline-none focus:border-[#2A8E9E] resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={status !== 'idle'}
              className={`w-full py-3 text-xs font-semibold rounded-xl transition flex items-center justify-center gap-2 ${
                status === 'success'
                  ? 'bg-green-500 text-white'
                  : 'bg-[#2A8E9E] text-white hover:bg-opacity-90'
              }`}
            >
              {status === 'idle' && <span>Send message</span>}
              {status === 'loading' && (
                <>
                  <Loader2 size={14} className="btn-spinner" />
                  <span>Sending...</span>
                </>
              )}
              {status === 'success' && (
                <>
                  <CheckCircle2 size={14} className="check-pop" />
                  <span>Message sent!</span>
                </>
              )}
            </button>

            <p className="text-[10px] text-gray-400 text-center pt-2">
              By submitting this form you agree to our friendly <a href="#" className="underline">privacy policy</a>.
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}

export default Contact