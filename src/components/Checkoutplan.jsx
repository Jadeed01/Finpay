import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export function PricingSection() {
  return (
    <section className="px-8 py-16 max-w-3xl mx-auto">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-6 text-center">
        Choose Plan
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#E9F3F4] text-[#180D39] p-8 rounded-3xl flex justify-between items-end">
          <div>
            <h3 className="text-xl font-bold mb-8">Plus</h3>
            <p className="text-lg font-bold">
              £2.99<span className="text-xs font-normal text-gray-500">/month</span>
            </p>
          </div>
          <ArrowUpRight size={20} />
        </div>

        <div className="bg-[#2A8E9E] text-white p-8 rounded-3xl flex justify-between items-end">
          <div>
            <h3 className="text-xl font-bold mb-8">Premium</h3>
            <p className="text-lg font-bold">
              £6.99<span className="text-xs font-normal opacity-80">/month</span>
            </p>
          </div>
          <ArrowUpRight size={20}/>
        </div>
      </div>
    </section>
  );
}

export default PricingSection