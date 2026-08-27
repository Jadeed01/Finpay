import React, { useState, useEffect, useRef } from 'react';
import { Check, Zap } from 'lucide-react';

function HeroSectionPricing() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative px-8 pt-16 pb-24 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#2A8E9E]/25 rounded-full blur-3xl animate-spotlight-pulse"></div>

      <div className={`relative text-center max-w-2xl mx-auto ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#180D39] text-white rounded-full text-xs font-semibold mb-6">
          <Zap size={14} />
          Simple, transparent pricing
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-[#180D39] leading-tight">
          Pick a plan that<br />grows with you.
        </h1>
        <p className="text-gray-500 max-w-md mx-auto text-sm leading-relaxed mt-5">
          No hidden fees. Cancel anytime. Every plan includes our core
          payment tools from day one.
        </p>
      </div>

      <div className="relative flex justify-center items-center mt-16 max-w-2xl mx-auto">
        <div className={`bg-white rounded-3xl p-6 w-64 shadow-xl border border-gray-100 -mr-6 z-0 opacity-90 animate-card-tilt-3d ${inView ? 'animate-pop-in delay-200' : '!opacity-0'}`}>
          <p className="text-xs text-gray-400 font-semibold uppercase mb-2">Starter</p>
          <p className="text-3xl font-bold text-[#180D39] mb-4">$0<span className="text-sm text-gray-400 font-normal">/mo</span></p>
          <div className="space-y-2 text-xs text-gray-500">
            <p className="flex items-center gap-2"><Check size={14} className="text-[#2A8E9E]" /> Up to 10 invoices</p>
            <p className="flex items-center gap-2"><Check size={14} className="text-[#2A8E9E]" /> Basic support</p>
          </div>
        </div>

        <div className={`bg-[#180D39] rounded-3xl p-7 w-72 shadow-2xl z-10 scale-105 ${inView ? 'animate-pop-in delay-300' : 'opacity-0'}`}>
          <p className="text-xs text-[#2A8E9E] font-semibold uppercase mb-2">Growth</p>
          <p className="text-4xl font-bold text-white mb-4">$29<span className="text-sm text-white/50 font-normal">/mo</span></p>
          <div className="space-y-2 text-xs text-white/70">
            <p className="flex items-center gap-2"><Check size={14} className="text-[#2A8E9E]" /> Unlimited invoices</p>
            <p className="flex items-center gap-2"><Check size={14} className="text-[#2A8E9E]" /> Priority support</p>
            <p className="flex items-center gap-2"><Check size={14} className="text-[#2A8E9E]" /> Custom integrations</p>
          </div>
        </div>

        <div className={`bg-white rounded-3xl p-6 w-64 shadow-xl border border-gray-100 -ml-6 z-0 opacity-90 animate-card-tilt-3d-reverse ${inView ? 'animate-pop-in delay-400' : '!opacity-0'}`}>
          <p className="text-xs text-gray-400 font-semibold uppercase mb-2">Scale</p>
          <p className="text-3xl font-bold text-[#180D39] mb-4">$79<span className="text-sm text-gray-400 font-normal">/mo</span></p>
          <div className="space-y-2 text-xs text-gray-500">
            <p className="flex items-center gap-2"><Check size={14} className="text-[#2A8E9E]" /> Everything in Growth</p>
            <p className="flex items-center gap-2"><Check size={14} className="text-[#2A8E9E]" /> Dedicated manager</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSectionPricing