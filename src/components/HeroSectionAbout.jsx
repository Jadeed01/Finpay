import React, { useState, useEffect, useRef } from 'react';
import { Sparkles } from 'lucide-react';

function HeroSectionAbout() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { value: '50K+', label: 'Businesses served' },
    { value: '$2B+', label: 'Payments processed' },
    { value: '120+', label: 'Countries reached' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative px-8 pt-16 pb-20 max-w-7xl mx-auto overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2A8E9E]/20 rounded-full blur-3xl animate-mesh-drift"></div>
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#180D39]/15 rounded-full blur-3xl animate-mesh-drift delay-300"></div>

      <div className={`relative text-center max-w-3xl mx-auto ${inView ? 'animate-fade-in-up' : 'opacity-0'}`}>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#E9F3F4] text-[#2A8E9E] rounded-full text-xs font-semibold mb-6">
          <Sparkles size={14} className="animate-rotate-slow" />
          Our Story
        </div>
        <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-[#180D39] leading-tight">
          Built by founders,<br />for founders like you.
        </h1>
        <p className="text-gray-500 max-w-lg mx-auto text-sm leading-relaxed mt-5">
          We started Finpay after watching too many small businesses lose momentum
          waiting on payments. Today, we're on a mission to make cash flow the
          least of your worries.
        </p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 max-w-3xl mx-auto">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className={`text-center bg-white rounded-2xl p-6 shadow-sm border border-gray-100 ${inView ? 'animate-count-up' : 'opacity-0'}`}
            style={{ animationDelay: inView ? `${idx * 0.15 + 0.3}s` : '0s' }}
          >
            <p className="text-3xl font-bold text-[#180D39]">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HeroSectionAbout