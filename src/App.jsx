import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import { products } from './data/products';
import { ArrowRight } from 'lucide-react';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      
      <main className="flex-grow">
        {/* 1. HERO SECTION (Banner Chính) */}
        <div className="relative h-screen w-full overflow-hidden bg-black">
           {/* Ảnh nền Banner */}
           <img 
             src="https://images.unsplash.com/photo-1617385352838-4b6e2647610b?q=80&w=2574&auto=format&fit=crop"
             alt="Bubble Hero"
             className="absolute inset-0 w-full h-full object-cover opacity-60"
           />
           
           <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4 z-10">
              <p className="text-xs md:text-sm font-bold tracking-[0.4em] uppercase mb-6 animate-pulse text-gray-300">
                The Future of Streetwear
              </p>
              <h1 className="text-7xl md:text-[12rem] font-display font-bold uppercase tracking-tighter mb-8 leading-none text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-lg">
                Bubble
              </h1>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-black px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-black hover:text-white transition-colors duration-300 border border-white">
                  Shop Collection
                </button>
              </div>
           </div>
           
           <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white animate-bounce">
             <span className="text-[10px] uppercase tracking-widest">Scroll Down</span>
           </div>
        </div>

        {/* 2. MARQUEE SECTION (Chữ chạy) */}
        <div className="bg-black text-white py-4 overflow-hidden whitespace-nowrap border-y border-white/10">
          <div className="animate-marquee inline-block">
            {[...Array(4)].map((_, i) => (
              <React.Fragment key={i}>
                <span className="text-sm md:text-lg font-display font-bold uppercase tracking-widest mx-8 text-transparent stroke-text hover:text-white transition-colors cursor-default">
                  Free Worldwide Shipping
                </span>
                <span className="text-sm mx-4 text-gray-500">•</span>
                <span className="text-sm md:text-lg font-display font-bold uppercase tracking-widest mx-8 text-white">
                  New Drop Available Now
                </span>
                <span className="text-sm mx-4 text-gray-500">•</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* 3. LATEST DROPS (Danh sách sản phẩm) */}
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12 py-24">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 border-b border-gray-200 pb-6">
            <div>
              <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter mb-2">Latest Drops</h2>
              <p className="text-gray-500 uppercase tracking-widest text-xs">Season 01 / Volume 02</p>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:text-gray-500 transition-colors group">
              View All Products
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-16 gap-x-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-16 text-center md:hidden">
            <button className="w-full border border-black py-4 uppercase font-bold tracking-widest text-xs hover:bg-black hover:text-white transition-colors">
              View All Products
            </button>
          </div>
        </div>

        {/* 4. CATEGORY BANNER (Lookbook Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 h-[600px] md:h-[800px]">
           {/* Men's Category - ẢNH NAM CHUẨN */}
           <div className="relative group overflow-hidden cursor-pointer">
             <img 
               src="https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=2574&auto=format&fit=crop" 
               alt="Men Fashion" 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale group-hover:grayscale-0"
             />
             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
             <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
               <h3 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter mb-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                 Men
               </h3>
               <button className="opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0 transition-all duration-500 delay-100 bg-white text-black px-8 py-3 uppercase font-bold tracking-widest text-xs">
                  Shop Now
               </button>
             </div>
           </div>

           {/* Women's Category - ẢNH NỮ CHUẨN */}
           <div className="relative group overflow-hidden cursor-pointer">
             <img 
               src="https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?q=80&w=2574&auto=format&fit=crop" 
               alt="Women Fashion" 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 grayscale group-hover:grayscale-0"
             />
             <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
             <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
               <h3 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter mb-4 translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                 Women
               </h3>
               <button className="opacity-0 group-hover:opacity-100 translate-y-8 group-hover:translate-y-0 transition-all duration-500 delay-100 bg-white text-black px-8 py-3 uppercase font-bold tracking-widest text-xs">
                  Shop Now
               </button>
             </div>
           </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;