import React from "react";
import { Star } from "lucide-react";

const Hero = () => {
  return (
    <section className="bg-[#F2F0F1]">
      <div className="container mx-auto px-4 md:px-10 flex flex-col md:flex-row items-center pt-8 md:pt-16">
        {/* Text Content */}
        <div className="flex-1 space-y-6 md:space-y-8 mb-10 md:mb-0">
          <h1 className="font-display text-4xl md:text-[64px] leading-none font-bold uppercase">
            Find Clothes <br /> that matches <br /> your style
          </h1>
          <p className="text-gray-500 text-sm md:text-base max-w-sm">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>
          <button className="bg-black text-white w-full md:w-auto px-16 py-4 rounded-full text-base font-medium hover:bg-gray-900 transition-colors">
            Shop Now
          </button>

          <div className="flex flex-wrap justify-center md:justify-start gap-6 md:gap-12 pt-6">
            <div>
              <h3 className="font-bold text-2xl md:text-4xl">200+</h3>
              <p className="text-gray-500 text-xs md:text-sm">
                International Brands
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl md:text-4xl">2,000+</h3>
              <p className="text-gray-500 text-xs md:text-sm">
                High-Quality Products
              </p>
            </div>
            <div>
              <h3 className="font-bold text-2xl md:text-4xl">30,000+</h3>
              <p className="text-gray-500 text-xs md:text-sm">
                Happy Customers
              </p>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex-1 relative overflow-hidden">
          <Star className="absolute top-10 right-4 text-black w-16 h-16 md:w-24 md:h-24 fill-black animate-pulse" />
          <Star className="absolute top-1/2 left-0 text-black w-8 h-8 md:w-12 md:h-12 fill-black" />
          <img
            src="https://images.unsplash.com/photo-1503342394128-c104d54dba01?q=80&w=1000&auto=format&fit=crop"
            alt="Fashion Models"
            className="w-full h-auto object-cover md:scale-125 md:translate-y-12 mix-blend-darken"
          />
        </div>
      </div>

      {/* Brand Strip */}
      <div className="bg-black py-8">
        <div className="container mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-8 md:gap-0 opacity-80">
          <span className="text-white text-2xl md:text-3xl font-serif font-bold">
            VERSACE
          </span>
          <span className="text-white text-2xl md:text-3xl font-serif font-bold">
            ZARA
          </span>
          <span className="text-white text-2xl md:text-3xl font-serif font-bold">
            GUCCI
          </span>
          <span className="text-white text-2xl md:text-3xl font-serif font-bold">
            PRADA
          </span>
          <span className="text-white text-2xl md:text-3xl font-serif font-bold">
            Calvin Klein
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
