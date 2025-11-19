import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Search, User } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Hiệu ứng đổi màu Header khi cuộn trang
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white text-black py-3 shadow-sm' : 'bg-transparent text-white py-6'
      }`}
    >
      <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Left: Menu Icon (Mobile) + Desktop Nav */}
          <div className="flex items-center flex-1">
            <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-2 -ml-2">
              <Menu size={24} />
            </button>
            <nav className="hidden lg:flex space-x-8">
              {['New Arrivals', 'Apparel', 'Accessories', 'Sale'].map((item) => (
                <a key={item} href="#" className="text-sm font-bold uppercase tracking-widest hover:opacity-70 transition-opacity relative group">
                  {item}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-black' : 'bg-white'}`}></span>
                </a>
              ))}
            </nav>
          </div>

          {/* Center: Logo */}
          <div className="flex-1 flex justify-center">
            <a href="#" className="text-4xl font-display font-bold tracking-tighter uppercase select-none">
              Bubble<span className="text-xs align-top ml-1">®</span>
            </a>
          </div>

          {/* Right: Icons */}
          <div className="flex-1 flex items-center justify-end space-x-6">
            <Search size={20} className="cursor-pointer hover:opacity-70" />
            <User size={20} className="cursor-pointer hover:opacity-70 hidden sm:block" />
            <div className="relative cursor-pointer hover:opacity-70">
              <ShoppingBag size={20} />
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                2
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-black z-50 transition-transform duration-500 ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 text-white">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6">
            <X size={32} />
          </button>
          <nav className="mt-20 flex flex-col space-y-8">
            {['New Arrivals', 'Apparel', 'Accessories', 'Sale', 'Account'].map((item) => (
              <a key={item} href="#" className="text-4xl font-display font-bold uppercase tracking-wider hover:text-gray-400 transition-colors">
                {item}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;