import React from 'react';
import { FaTwitter, FaLinkedin, FaFacebook } from 'react-icons/fa';

function Footer() {
  const footerLinks = {
    solutions: ['Small Business', 'Freelancers', 'Customers', 'Taxes'],
    company: ['About Us', 'Career', 'Contact'],
    learn: ['Blog', 'Ebooks', 'Guides', 'Templates']
  };

  return (
    <footer className="px-8 py-12 max-w-7xl mx-auto mt-12 text-xs text-gray-500">
      <div className="footer-top-line mb-10"></div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-8">
        <div className="col-span-2">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-5 h-5 bg-[#2A8E9E] rounded-tr-lg rounded-bl-lg"></div>
            <span className="text-lg font-bold text-[#180D39]">Finpay</span>
          </div>
        </div>
        {Object.entries(footerLinks).map(([category, items]) => (
          <div key={category}>
            <h4 className="font-semibold text-[#180D39] mb-3 capitalize">{category}</h4>
            <ul className="flex flex-col space-y-2">
              {items.map((link, idx) => (
                <li key={idx} className="footer-link hover:text-[#2A8E9E] cursor-pointer block">{link}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-100 text-[10px]">
        <p>© Finpay 2024. All Rights Reserved.</p>
        <div className="flex space-x-4 mt-4 md:mt-0 text-gray-400">
          <FaTwitter size={14} className="footer-social-icon hover:text-[#2A8E9E] cursor-pointer" />
          <FaLinkedin size={14} className="footer-social-icon hover:text-[#2A8E9E] cursor-pointer" />
          <FaFacebook size={14} className="footer-social-icon hover:text-[#2A8E9E] cursor-pointer" />
        </div>
      </div>
    </footer>
  );
}

export default Footer