import React, { useState, useEffect, useRef } from 'react';

function StatsSection() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  const stats = [
    { value: '24%', label: 'Revenue business', percent: 24 },
    { value: '180K', label: 'In annual revenue', percent: 72 },
    { value: '10+', label: 'Months of runway', percent: 55 }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const circumference = 251; // 2 * π * 40 (radius 40)

  return (
    <section ref={sectionRef} className="px-8 pt-16 max-w-7xl mx-auto text-center">
      <p className="text-xs font-semibold text-[#2A8E9E] uppercase tracking-wider mb-2">Our Mission</p>
      <h2 className="text-3xl font-bold text-[#180D39] mb-2">
        We've helped<br />innovative companies
      </h2>
      <p className="text-xs text-gray-400 max-w-xs mx-auto mb-12">
        Hundreds of all sizes and across all industries have made a big improvements with us.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, idx) => {
          const offset = circumference - (stat.percent / 100) * circumference;
          return (
            <div
              key={idx}
              className="stat-block flex flex-col items-center"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="relative w-24 h-24 mb-3">
                <svg className={`stat-ring w-24 h-24 ${inView ? 'in-view' : ''}`} viewBox="0 0 90 90">
                  <circle cx="45" cy="45" r="40" fill="none" stroke="#E9F3F4" strokeWidth="6" />
                  <circle
                    className="progress"
                    cx="45" cy="45" r="40"
                    fill="none"
                    stroke="#2A8E9E"
                    strokeWidth="6"
                    strokeLinecap="round"
                    style={{
                      '--ring-offset': circumference,
                      '--ring-final': inView ? offset : circumference,
                      animationDelay: `${idx * 0.15}s`,
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-xl font-bold text-[#180D39]">{stat.value}</p>
                </div>
              </div>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default StatsSection