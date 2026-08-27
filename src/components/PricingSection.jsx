import React, { useState, useEffect, useRef } from 'react';
import { Check, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';


function PricingSection() {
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

  const plans = [
    {
      name: 'Starter',
      price: '$119',
      popular: false,
      features: [
        'Basic project tracking',
        'Task management overview',
        'Limited dashboard access',
        'Up to 5 team members',
        'Basic performance insights',
        'Weekly activity reports',
        'Email support',
      ],
    },
    {
      name: 'Scale',
      price: '$179',
      popular: true,
      features: [
        'Unlimited project tracking',
        'Full dashboard customization',
        'Advanced reporting and insights',
        'Team utilization analytics',
        'Unlimited team members',
        'Workflow optimization tools',
        'Dedicated support',
        'API and integrations access',
      ],
    },
    {
      name: 'Growth',
      price: '$129',
      popular: false,
      features: [
        'Advanced project tracking',
        'Real-time activity overview',
        'Project health monitoring',
        'Team performance insights',
        'Up to 20 team members',
        'Revenue and progress analytics',
        'Priority support',
      ],
    },
  ];

  return (
    <section ref={sectionRef} className="max-w-7xl mx-auto px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className={`pricing-card relative rounded-3xl p-8 ${plan.popular ? 'popular' : 'regular'} ${
              plan.popular
                ? 'bg-[#2A8E9E] text-white shadow-xl lg:-translate-y-4'
                : 'bg-white text-[#180D39] border border-gray-100 shadow-sm'
            }`}
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? undefined : 'translateY(24px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
              transitionDelay: inView ? `${idx * 0.15}s` : '0s',
            }}
          >
            {plan.popular && (
              <div className="popular-badge absolute -top-4 left-1/2 -translate-x-1/2 bg-[#180D39] text-white text-[10px] font-bold px-4 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                <Sparkles size={12} />
                Most Popular
              </div>
            )}

            <div className="mb-6">
              <span className="text-xs font-semibold">{plan.name}</span>
              <div className="flex items-baseline space-x-1 mt-2">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className={`pricing-subtext text-xs ${plan.popular ? 'opacity-80' : 'text-gray-400'}`}>/Month</span>
              </div>
            </div>

            <Link to="/signup" >
            <button
              className={`w-full py-2.5 rounded-xl text-xs font-semibold mb-8 transition ${
                plan.popular
                  ? 'bg-white text-[#2A8E9E] hover:bg-gray-100'
                  : 'bg-[#2A8E9E] text-white hover:bg-opacity-90'
              }`}
            >
              Get Started
            </button>
            </Link>

            <div className="border-t border-current opacity-20 mb-6"></div>

            <p className="text-xs font-bold mb-4">What's included:</p>
            <ul className="space-y-3">
              {plan.features.map((feature, fIdx) => (
                <li
                  key={fIdx}
                  className="pricing-feature flex items-center space-x-2 text-xs"
                  style={{
                    animationDelay: inView ? `${idx * 0.15 + 0.3 + fIdx * 0.05}s` : '0s',
                    animationPlayState: inView ? 'running' : 'paused',
                  }}
                >
                  <div className={`pricing-check-bg w-4 h-4 rounded-full flex items-center justify-center ${plan.popular ? 'bg-white/20 text-white' : 'bg-[#E9F3F4] text-[#2A8E9E]'}`}>
                    <Check size={10} />
                  </div>
                  <span className={plan.popular ? 'opacity-90' : 'text-White-600'}>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
export default PricingSection