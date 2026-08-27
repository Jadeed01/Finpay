import React, { useState, useEffect, useRef } from 'react';

function StepsSection() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  const steps = [
    {
      number: 1,
      title: 'Open your account',
      description: 'Sign up to Finpay and set up your account from the dashboard.'
    },
    {
      number: 2,
      title: 'Transfer your money',
      description: 'Move money from another account into and start to earning up.'
    },
    {
      number: 3,
      title: 'Watch your balance grow',
      description: 'Accessed instantly and remain insulated from market volatility.'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#180D39] text-white py-16 px-8 my-12">
      <div className="max-w-7xl mx-auto">
        <p className="text-xs text-[#2A8E9E] font-semibold uppercase tracking-wider mb-2">Step</p>
        <h2 className="text-2xl font-bold max-w-md mb-10 leading-snug">
          Maximize your returns with a Reserve account that generates.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="step-card bg-white/5 border border-white/10 rounded-2xl p-6 relative"
              style={{ animationDelay: inView ? `${idx * 0.25}s` : '0s', opacity: inView ? undefined : 0 }}
            >
              <div
                className="step-number-badge step-ring w-12 h-12 rounded-full bg-[#2A8E9E]/20 border border-[#2A8E9E]/40 flex items-center justify-center mb-4"
                style={{ animationDelay: inView ? `${idx * 0.25}s` : '0s' }}
              >
                <span className="text-lg font-bold text-[#2A8E9E]">{step.number}</span>
              </div>
              <h3 className="font-semibold text-sm mb-2">{step.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default StepsSection