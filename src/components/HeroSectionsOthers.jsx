import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, CreditCard, Building2, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

function HeroSectionsOthers() {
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
    <section ref={sectionRef} className="px-8 pt-12 pb-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-6">
        <h1 className={`text-5xl lg:text-6xl font-bold tracking-tight text-[#180D39] leading-tight ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          Get paid early<br />
          save automatically<br />
          all your pay.
        </h1>
        <p className={`text-gray-500 max-w-md text-sm leading-relaxed ${inView ? 'animate-fade-in-up delay-100' : 'opacity-0'}`}>
          Supports small businesses with simple invoicing, powerful integrations, and cash flow management tools.
        </p>
        <div className={`flex items-center max-w-md bg-white rounded-full p-1.5 shadow-sm border border-gray-100 ${inView ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
          <input 
            type="email" 
            placeholder="Your business email" 
            className="flex-1 px-4 py-2 text-sm bg-transparent focus:outline-none"
          />
          <Link to="/signup" className="px-5 py-2.5 bg-[#2A8E9E] text-white text-sm font-medium rounded-full flex items-center space-x-1 hover:bg-opacity-90 transition">
          <span>Get Started</span>
          <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className={`pt-8 flex items-center space-x-8 opacity-60 font-bold text-lg text-gray-700 ${inView ? 'animate-fade-in-up delay-300' : 'opacity-0'}`}>
          <span>Klarna.</span>
          <span>coinbase</span>
          <span>instacart</span>
        </div>
      </div>

      <div className="relative hidden lg:flex items-center justify-center">
        <div className="absolute w-72 h-72 bg-[#2A8E9E]/20 rounded-full blur-3xl"></div>
        
        <div className={`relative bg-gradient-to-br from-[#180D39] to-[#2A8E9E] rounded-3xl p-8 w-80 shadow-2xl animate-float ${inView ? 'animate-pop-in delay-200' : 'opacity-0'}`}>
          <div className="flex justify-between items-start mb-8">
            <CreditCard size={28} className="text-white/80" />
            <span className="text-white/60 text-xs font-medium">FINPAY</span>
          </div>
          <p className="text-white/60 text-xs mb-1">Balance</p>
          <p className="text-white text-3xl font-bold mb-6">$24,500.00</p>
          <div className="flex justify-between items-center text-white/80 text-xs">
            <span>**** **** **** 4291</span>
            <span>08/28</span>
          </div>
        </div>

        <div className={`absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl flex items-center space-x-3 animate-float delay-200 ${inView ? 'animate-pop-in delay-400' : 'opacity-0'}`}>
          <div className="w-10 h-10 rounded-xl bg-[#E9F3F4] flex items-center justify-center text-[#2A8E9E]">
            <TrendingUp size={18} />
          </div>
          <div>
            <p className="text-[10px] text-gray-400">This month</p>
            <p className="text-sm font-bold text-[#180D39]">+18.4%</p>
          </div>
        </div>

        <div className={`absolute -top-4 -right-4 bg-white rounded-2xl p-3 shadow-xl flex items-center space-x-2 animate-float delay-100 ${inView ? 'animate-pop-in delay-300' : 'opacity-0'}`}>
          <div className="w-8 h-8 rounded-lg bg-[#E9F3F4] flex items-center justify-center text-[#2A8E9E]">
            <Building2 size={14} />
          </div>
          <p className="text-xs font-semibold text-[#180D39]">3 Accounts</p>
        </div>
      </div>
    </section>
  );
}

export default HeroSectionsOthers