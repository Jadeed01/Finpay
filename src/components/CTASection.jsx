import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';

function CTASection() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="px-8 py-12 max-w-7xl mx-auto">
      <div className={`cta-box ${inView ? 'unwrap' : ''} bg-[#180D39] text-white rounded-3xl p-10 flex flex-col md:flex-row justify-between items-center gap-6`}>
        
        {/* Ribbon overlay */}
        <div className="cta-ribbon-v"></div>
        <div className="cta-ribbon-h"></div>
        <div className="cta-bow flex items-center justify-center bg-white rounded-full shadow-lg">
          <Gift size={20} className="text-[#2A8E9E]" />
        </div>

        {/* Actual content, bursts in after ribbons fly off */}
        <div className="cta-content space-y-3">
          <p className="text-xs text-[#2A8E9E] uppercase tracking-wider">Try It Now</p>
          <h2 className="text-2xl font-bold">Ready to level up your<br />payment process?</h2>
          <p className="text-xs text-gray-400 max-w-sm">
            Supports small businesses with simple invoicing, powerful integrations, and cash flow management tools.
          </p>
        </div>
        <div className="cta-content flex flex-wrap gap-3">
        <Link to="/signup" className="px-5 py-2.5 bg-[#2A8E9E] text-white text-xs font-medium rounded-full hover:bg-opacity-90">
          Get Started Now
        </Link>
          <button className="px-5 py-2.5 border border-white/20 text-white text-xs font-medium rounded-full flex items-center space-x-1 hover:bg-white/10">
            <span>Learn More</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default CTASection