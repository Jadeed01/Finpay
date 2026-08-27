import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';

function NotFound() {
  return (
    <main className="max-w-7xl mx-auto px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side Message */}
        <div className="space-y-6">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">A LITTLE LOST?</p>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-[#180D39] leading-tight">
            Looks like, <span className="text-[#2A8E9E]">this page</span> went <span className="text-[#2A8E9E]">exploring</span>
          </h1>
          <p className="text-xs text-gray-500 max-w-sm leading-relaxed">
            We couldn't find the page you were looking for, but you can head back home and keep exploring Finpay.
          </p>
          <div className="flex items-center gap-2">
            <ArrowLeft size={18} className="home-arrow text-[#2A8E9E]" />
            <Link
              to="/"
              className="inline-block px-8 py-3 bg-[#2A8E9E] text-white text-xs font-semibold rounded-full hover:bg-opacity-90 transition shadow-md"
            >
              Back to home
            </Link>
          </div>
        </div>

        {/* Right Side Illustration Area */}
        <div className="flex justify-center">
          <div className="bg-[#E9F3F4] rounded-full p-16 relative flex flex-col items-center justify-center text-center w-80 h-80 shadow-inner">
            <Compass size={80} className="compass-roll text-[#2A8E9E] mb-4" />
            <span className="text-6xl font-extrabold text-[#180D39]">404</span>
            <span className="text-xs font-medium text-[#2A8E9E] mt-1">Page Not Found</span>
          </div>
        </div>
      </div>
    </main>
  );
}
export default NotFound