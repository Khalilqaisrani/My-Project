import React, { useState, useEffect } from "react";
import { ChevronRight, ExternalLink, Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { listenToBrands, stopBrandsListener } from "../redux/products/homeAction";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const Brands = () => {
  const dispatch = useDispatch();
  const { brands } = useSelector((state) => state.home); 
  const [searchTerm, setSearchTerm] = useState("");
  const [activeLetter, setActiveLetter] = useState("");

  
  useEffect(() => {
    dispatch(listenToBrands());
    return () => (stopBrandsListener());
  }, [dispatch]);

  
  const filteredBrands = brands.filter((brand) => {
    const matchesSearch = brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLetter = activeLetter ? brand[0].toUpperCase() === activeLetter : true;
    return matchesSearch && matchesLetter;
  });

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
          <h1 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tighter">
            Our Brands
          </h1>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-10 py-12">
        {/* Search + Alphabet */}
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
            {ALPHABET.map((letter) => (
              <button
                key={letter}
                onClick={() => setActiveLetter(activeLetter === letter ? "" : letter)}
                className={`w-8 h-8 flex items-center justify-center text-sm font-medium rounded-md transition-colors ${
                  activeLetter === letter ? "bg-black text-white" : "hover:bg-black hover:text-white"
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>

        {/* Brands Grid */}
        {brands.length === 0 ? (
          <p className="text-center text-gray-500 py-10">Loading brands...</p>
        ) : filteredBrands.length === 0 ? (
          <p className="text-center text-gray-500 py-10">No brands found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBrands.map((brand) => (
              <div
                key={brand}
                className="group border border-gray-100 rounded-[30px] p-8 hover:border-black transition-all duration-500 cursor-pointer relative overflow-hidden"
              >
                <div className="flex flex-col gap-6 relative z-10 items-center">
                  <div className="h-24 w-24 flex items-center justify-center bg-gray-100 rounded-full">
                    <span className="text-xl font-bold">{brand[0]}</span>
                  </div>
                  <h3 className="text-2xl font-bold">{brand}</h3>
                  <p className="text-gray-500">Brand</p>
                  <button className="flex items-center gap-2 font-bold text-sm uppercase tracking-widest mt-4">
                    Explore Shop <ExternalLink size={16} />
                  </button>
                </div>

                <span className="absolute -bottom-10 -right-4 text-[120px] font-display font-bold text-gray-50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  {brand[0]}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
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
