import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, CreditCard, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';

function HeroSection() {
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
    <section
      ref={sectionRef}
      className="relative px-8 pt-12 pb-20 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-hidden"
    >
      {/* Animated background blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#2A8E9E]/30 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#180D39]/20 rounded-full blur-3xl animate-blob delay-300"></div>

      <div className="relative space-y-6">
        <h1 className={`text-5xl lg:text-6xl font-bold tracking-tight text-[#180D39] leading-tight ${inView ? 'animate-fade-in-left' : 'opacity-0'}`}>
          Get paid early<br />
          save automatically<br />
          all your pay.
        </h1>
        <p className={`text-gray-500 max-w-md text-sm leading-relaxed ${inView ? 'animate-fade-in-left delay-100' : 'opacity-0'}`}>
          Supports small businesses with simple invoicing, powerful integrations, and cash flow management tools.
        </p>
        <div className={`flex items-center max-w-md bg-white rounded-full p-1.5 shadow-sm border border-gray-100 ${inView ? 'animate-fade-in-left delay-200' : 'opacity-0'}`}>
          <input 
            type="email" 
            placeholder="Your business email" 
            className="flex-1 px-4 py-2 text-sm bg-transparent focus:outline-none"
          />
          <Link to="/signup" className="shimmer-btn px-5 py-2.5 bg-[#2A8E9E] text-white text-sm font-medium rounded-full flex items-center space-x-1 hover:bg-opacity-90 transition">
          <span>Get Started</span>
          <ArrowUpRight size={16} />
          </Link>

        </div>
        <div className={`pt-8 flex items-center space-x-8 opacity-60 font-bold text-lg text-gray-700 ${inView ? 'animate-fade-in-left delay-300' : 'opacity-0'}`}>
          <span>Klarna.</span>
          <span>coinbase</span>
          <span>instacart</span>
        </div>
      </div>

      <div className="relative flex justify-center">
        <div className={`tilt-card bg-[#E9F3F4] rounded-3xl p-6 w-full max-w-md shadow-sm border border-cyan-100 animate-float ${inView ? 'animate-pop-in delay-200' : 'opacity-0'}`}>
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex justify-between items-center text-xs text-gray-400">
              <span>Dipo Inhouse</span>
              <span>dipoinhouse@gmail.com</span>
            </div>
            <div>
              <p className="text-xs text-gray-400">Invoice</p>
              <p className="text-3xl font-bold text-[#180D39]">$1,876,580</p>
              <p className="text-xs text-gray-400">April 21, 2024</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl text-xs">
                <span className="flex items-center gap-2"><CreditCard size={16} /> Credit Card</span>
                <span className="w-2 h-2 rounded-full bg-[#2A8E9E] animate-pulse"></span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl text-xs text-gray-500">
                <span className="flex items-center gap-2"><Building2 size={16} /> Bank Account</span>
              </div>
            </div>
            <button className="w-full py-3 bg-[#180D39] text-white text-xs font-semibold rounded-xl hover:scale-[1.02] transition-transform">
              Pay
            </button>
          </div>
        </div>

        <div className={`tilt-card absolute -top-6 -right-2 md:right-8 bg-[#2A8E9E] text-white rounded-2xl p-5 w-64 shadow-xl animate-float-reverse ${inView ? 'animate-pop-in delay-400' : 'opacity-0'}`}>
          <div className="flex justify-between items-start mb-6">
            <span className="text-xs opacity-80">Credit Card</span>
            <span className="text-xs tracking-widest font-mono">234 ** **</span>
          </div>
          <div className="flex justify-between items-end mt-8">
            <span className="font-bold tracking-wider text-sm">VISA</span>
            <div className="w-6 h-4 bg-yellow-400 opacity-80 rounded-sm"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection