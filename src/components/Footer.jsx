import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-[1920px] mx-auto py-16 px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
             <a href="#" className="text-3xl font-display font-bold tracking-tighter uppercase">
                Bubble
             </a>
             <p className="mt-4 text-sm text-gray-500 leading-relaxed">
               Redefining streetwear culture. Limited drops, premium quality, global shipping.
             </p>
          </div>

          {/* Links 1 */}
          <div>
            <h3 className="text-xs font-bold text-black tracking-widest uppercase mb-6">Shop</h3>
            <ul className="space-y-4">
              {['New Arrivals', 'Best Sellers', 'Hoodies', 'Accessories'].map((item) => (
                <li key={item}><a href="#" className="text-sm text-gray-500 hover:text-black hover:underline transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h3 className="text-xs font-bold text-black tracking-widest uppercase mb-6">Help</h3>
            <ul className="space-y-4">
              {['Customer Service', 'Track Order', 'Returns & Exchanges', 'FAQs'].map((item) => (
                <li key={item}><a href="#" className="text-sm text-gray-500 hover:text-black hover:underline transition-colors">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xs font-bold text-black tracking-widest uppercase mb-6">Stay in the loop</h3>
            <p className="mb-4 text-sm text-gray-500">Be the first to know about new collections and exclusive offers.</p>
            <form className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-gray-50 border-b border-gray-300 px-0 py-2 text-sm focus:outline-none focus:border-black transition-colors w-full placeholder-gray-400"
              />
              <button className="text-left text-xs font-bold uppercase tracking-widest hover:text-gray-600 transition-colors">
                Sign Up →
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">
            &copy; 2025 Bubble Studios. All rights reserved.
          </p>
          <div className="flex space-x-8">
            <Instagram size={20} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
            <Facebook size={20} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
            <Twitter size={20} className="text-gray-400 hover:text-black cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;