import React, { useState } from 'react';
import { ChevronRight, ExternalLink, Search } from 'lucide-react';

const BRANDS_LIST = [
  { id: 1, name: "Versace", category: "Luxury", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/38/Versace_logo.svg/1200px-Versace_logo.svg.png" },
  { id: 2, name: "Zara", category: "Fast Fashion", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fd/Zara_Logo.svg/1200px-Zara_Logo.svg.png" },
  { id: 3, name: "Gucci", category: "Luxury", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/1920s_Gucci_Logo.svg/1200px-1920s_Gucci_Logo.svg.png" },
  { id: 4, name: "Prada", category: "Luxury", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Prada-Logo.svg/1200px-Prada-Logo.svg.png" },
  { id: 5, name: "Calvin Klein", category: "Premium", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Calvin_Klein_logo.svg/1200px-Calvin_Klein_logo.svg.png" },
  { id: 6, name: "Nike", category: "Sportswear", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/1200px-Logo_NIKE.svg.png" },
];

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const Brands = () => {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="border-b border-gray-100 py-10">
        <div className="container mx-auto px-4 md:px-10">
          <nav className="flex items-center gap-2 text-gray-500 text-sm mb-4">
            <span className="hover:text-black cursor-pointer">Home</span>
            <ChevronRight size={14} />
            <span className="text-black font-medium">Brands</span>
          </nav>
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter">Our Brands</h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-10 py-12">
        {/* Search and Alphabet Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search for a brand..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-full outline-none focus:ring-2 ring-black/5 transition-all"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap justify-center gap-2">
            {ALPHABET.map(letter => (
              <button 
                key={letter} 
                className="w-8 h-8 flex items-center justify-center text-sm font-medium hover:bg-black hover:text-white rounded-md transition-colors"
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Brands Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BRANDS_LIST.filter(b => b.name.toLowerCase().includes(searchTerm.toLowerCase())).map((brand) => (
            <div 
              key={brand.id} 
              className="group border border-gray-100 rounded-[30px] p-8 hover:border-black transition-all duration-500 cursor-pointer relative overflow-hidden"
            >
              <div className="flex flex-col gap-6 relative z-10">
                <div className="h-12 w-auto">
                   <img 
                    src={brand.logo} 
                    alt={brand.name} 
                    className="h-full object-contain grayscale group-hover:grayscale-0 transition-all" 
                   />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{brand.name}</h3>
                  <p className="text-gray-500">{brand.category}</p>
                </div>
                <button className="flex items-center gap-2 font-bold text-sm uppercase tracking-widest mt-4">
                  Explore Shop <ExternalLink size={16} />
                </button>
              </div>
              
              {/* Decorative subtle background letter */}
              <span className="absolute -bottom-10 -right-4 text-[120px] font-display font-bold text-gray-50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {brand.name[0]}
              </span>
            </div>
          ))}
        </div>

        {/* Brand Partnership CTA */}
        <div className="mt-24 bg-[#F2F0F1] rounded-[40px] p-10 md:p-20 flex flex-col items-center text-center">
            <h2 className="font-display text-3xl md:text-5xl font-bold uppercase max-w-2xl mb-6">
                Are you a designer or brand owner?
            </h2>
            <p className="text-gray-500 max-w-lg mb-10">
                Join the SHOP.CO ecosystem and put your products in front of millions of fashion enthusiasts worldwide.
            </p>
            <button className="bg-black text-white px-12 py-4 rounded-full font-bold hover:scale-105 transition-transform">
                Apply to Sell
            </button>
        </div>
      </div>
    </div>
  );
};

export default Brands;