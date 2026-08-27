import React, { useState, useEffect, useRef } from 'react'
import { Send, Building2 } from 'lucide-react';

function WhyUsSection() {
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const sectionRef = useRef(null);

  const chartData = [
    { month: 'Jan', value: '$380K', x: 0, y: 70 },
    { month: 'Feb', value: '$520K', x: 60, y: 58 },
    { month: 'Mar', value: '$680K', x: 120, y: 46 },
    { month: 'Apr', value: '$920K', x: 180, y: 34 },
    { month: 'May', value: '$1,250K', x: 240, y: 20 },
    { month: 'Jun', value: '$1,876K', x: 300, y: 10 },
  ];

  const linePath = `M ${chartData.map(p => `${p.x} ${p.y}`).join(' L ')}`;
  const areaPath = `${linePath} L 300 80 L 0 80 Z`;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) {
      setCount(0);
      return;
    }
    let start = 0;
    const end = 3;
    const stepTime = 30;
    const increment = end / (1200 / stepTime);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView]);

  return (
    <section ref={sectionRef} className="px-8 py-12 max-w-7xl mx-auto text-center">
      <p className="text-xs font-semibold text-[#2A8E9E] uppercase tracking-wider mb-2">Why Us</p>
      <h2 className="text-3xl font-bold text-[#180D39] mb-10">Why they prefer Finpay</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
        <div className="why-card bg-[#E9F3F4] rounded-3xl p-8 flex flex-col justify-between">
          <h3 className="text-5xl font-bold text-[#2A8E9E] mb-6">
            {count.toFixed(1).replace('.0', '')}k+
          </h3>
          <p className="text-lg font-semibold text-[#180D39] max-w-xs">
            Businesses already running on Finpay
          </p>
        </div>

        <div className="why-card bg-[#E9F3F4] rounded-3xl p-8 flex flex-col justify-between">
          <h3 className="text-xl font-bold text-[#180D39] mb-8">
            Instant Withdraw your funds at any time
          </h3>
          <div className="relative flex items-center justify-center space-x-6 py-6 bg-white/50 rounded-2xl overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-[#2A8E9E] text-white flex items-center justify-center z-10">
              <Send size={20} />
            </div>
            <div className="absolute left-20 w-3 h-3 rounded-full bg-[#2A8E9E] travel-dot"></div>
            <div className="flex space-x-1 text-gray-400">
              <span>&rarr;</span>
              <span>&rarr;</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#180D39] text-white flex items-center justify-center z-10">
              <Building2 size={20} />
            </div>
          </div>
        </div>

        <div className="why-card md:col-span-2 bg-[#E9F3F4] rounded-3xl p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div>
            <h3 className="text-xl font-bold text-[#180D39] mb-2">No asset volatility</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Generate returns on your cash reserve without making any investments.
            </p>
          </div>
          <div className="md:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div>
                <span className="text-xs text-gray-400 block">Summary</span>
                <span className="text-xl font-bold text-[#180D39]">$1,876,580</span>
              </div>
              <span className="text-xs text-gray-400 border px-2 py-1 rounded-md">6 Months &darr;</span>
            </div>

            <div className="relative h-28 w-full">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 300 80" preserveAspectRatio="none">
                <path
                  className={`draw-line ${inView ? 'in-view' : ''}`}
                  d={linePath}
                  fill="none"
                  stroke="#2A8E9E"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d={areaPath} fill="url(#gradient)" opacity="0.15" />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2A8E9E" />
                    <stop offset="100%" stopColor="#ffffff" />
                  </linearGradient>
                </defs>

                {chartData.map((point, idx) => (
                  <circle
                    key={idx}
                    cx={point.x}
                    cy={point.y}
                    r={hoveredPoint === idx ? 6 : 10}
                    fill={hoveredPoint === idx ? '#2A8E9E' : 'transparent'}
                    stroke="#2A8E9E"
                    strokeWidth={hoveredPoint === idx ? 2 : 0}
                    className="chart-point cursor-pointer"
                    style={{ opacity: hoveredPoint === idx ? 1 : 0.001 }}
                    onMouseEnter={() => setHoveredPoint(idx)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                ))}
              </svg>

              {chartData.map((point, idx) => (
                <div
                  key={idx}
                  className={`chart-tooltip ${hoveredPoint === idx ? 'visible' : ''}`}
                  style={{
                    left: `${(point.x / 300) * 100}%`,
                    top: `${(point.y / 80) * 100}%`,
                  }}
                >
                  {point.month}: {point.value}
                </div>
              ))}
            </div>

            <div className="flex justify-between text-[10px] text-gray-400 pt-2 border-t border-gray-100">
              {chartData.map((p) => (
                <span key={p.month}>{p.month}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyUsSection