import { Building2, RefreshCw, ShieldCheck } from 'lucide-react'
import React from 'react'

function FeaturesSection() {
  const featureData = [
    {
      icon: RefreshCw,
      title: 'Free transfers',
      description: 'Create a finicial experience and automate repeat purchases by scheduling recurring payments.'
    },
    {
      icon: Building2,
      title: 'Multiple account',
      description: 'Run your operations with cash from your account and generate yield on funds stored in your account.'
    },
    {
      icon: ShieldCheck,
      title: 'Unmatced security ',
      description: 'Securely manage your finances with organization-wide MFA, card LucideRockingChair, and account-level controls.',
    }
  ]
  return (
    <section className='px-8 py-16 max-w-7xl mx-auto'>
      <div className='bg-white rounded-3xl p-10 border-gray-100 shadow-sm'>
        <p className='text-xs font-semibold text-[#2A8E9E] tracking-wider uppercase mb-2'> Future Payment </p>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mb-12'>
          <h2 className='text-3xl font-bold text-[#180D39]'>
            Experience that grows <br/> with your scale.
          </h2>
          <p className='text-gray-500 text-xs leading-relaxed self center'>
            Design a finicial operating system that works for <br/> your business and streamlined cash flow <br/> management.
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {featureData.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className='space-y-3'>
                <div className='w-10 h-10 rounded-xl bg-[#E9F3F4] flex items-center justify-center text-[#2A8E9E]'>
                  <Icon size={20}/>
                </div>
                <h3 className='font-bold text-sm text-[#180D39]'>{item.title}</h3>
                <p className='text-xs text-gray-500 leading-relaxed'>{item.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection