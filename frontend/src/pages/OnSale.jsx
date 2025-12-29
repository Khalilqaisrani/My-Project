import React from "react";
import { ChevronRight, Percent, Clock, Filter } from "lucide-react";
import ProductCard from "../components/ProductCard";

const SALE_ITEMS = [
  {
    id: 201,
    name: "Skinny Fit Jeans",
    price: 240,
    originalPrice: 260,
    discount: "-20%",
    rating: 4.5,
    img: "https://images.unsplash.com/photo-1542272617-08f083d032f5?w=500",
  },
  {
    id: 202,
    name: "Sleeve Striped T-shirt",
    price: 130,
    originalPrice: 160,
    discount: "-30%",
    rating: 4.5,
    img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500",
  },
  {
    id: 203,
    name: "Vertical Striped Shirt",
    price: 170,
    originalPrice: 212,
    discount: "-20%",
    rating: 5.0,
    img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500",
  },
  {
    id: 204,
    name: "Loose Fit Bermuda Shorts",
    price: 60,
    originalPrice: 80,
    discount: "-25%",
    rating: 3.0,
    img: "https://images.unsplash.com/photo-1563351984-75d33a693245?w=500",
  },
];

const OnSale = () => {
  return (
    <div className="bg-white min-h-screen w-full overflow-x-hidden">
      {/* Top Marquee */}
      <div className="bg-red-600 text-white py-2 sm:py-3 overflow-hidden">
        <div
          className="flex gap-6 whitespace-nowrap animate-marquee 
                        text-[9px] sm:text-xs md:text-sm 
                        font-bold uppercase tracking-widest"
        >
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              <span>🔥 Season End Clearance - 50% Off 🔥</span>
              <span>🔥 Limited Time Only 🔥</span>
              <span>🔥 Use Code: SHOP50 🔥</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Container */}
      <div
        className="max-w-[1400px] mx-auto 
                      px-3 sm:px-4 md:px-10 
                      py-6 md:py-10"
      >
        {/* Breadcrumb */}
        <nav
          className="flex flex-wrap items-center gap-2 
                        text-xs sm:text-sm 
                        text-gray-500 mb-6"
        >
          <span className="hover:text-black cursor-pointer">Home</span>
          <ChevronRight size={14} />
          <span className="text-red-600 font-semibold">On Sale</span>
        </nav>

        {/* Header */}
        <div
          className="flex flex-col lg:flex-row 
                        justify-between items-start lg:items-end 
                        gap-6 mb-10"
        >
          <div>
            <h1
              className="font-display 
                           text-2xl sm:text-3xl md:text-5xl 
                           font-bold uppercase 
                           flex items-center gap-2"
            >
              Flash Sale
              <Percent className="text-red-600 w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8" />
            </h1>

            <p
              className="text-gray-500 
                          text-xs sm:text-sm md:text-base 
                          max-w-md mt-2"
            >
              The items you love at prices you'll love even more.
            </p>
          </div>

          {/* Countdown */}
          <div className="w-full sm:w-auto flex justify-center sm:justify-end">
            <div
              className="flex items-center gap-3 
                            bg-red-50 px-4 sm:px-6 py-3 
                            rounded-xl border border-red-100"
            >
              <Clock className="text-red-600 animate-pulse" size={18} />
              <span
                className="text-[10px] sm:text-xs md:text-sm 
                               font-bold text-red-600 uppercase"
              >
                Ends in:
                <span className="ml-2 text-sm sm:text-lg font-mono">
                  12 : 45 : 09
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Mobile Filter */}
        <div
          className="flex md:hidden items-center justify-between 
                        mb-6 border-b pb-4"
        >
          <button
            className="flex items-center gap-2 
                             bg-gray-100 px-4 py-2 
                             rounded-full text-xs font-bold"
          >
            <Filter size={14} /> Filter
          </button>
          <span className="text-xs text-gray-400">48 Items</span>
        </div>

        {/* Product Grid */}
        <div
          className="grid 
                        grid-cols-2 
                        sm:grid-cols-3 
                        lg:grid-cols-4 
                        gap-3 sm:gap-6 md:gap-10"
        >
          {SALE_ITEMS.map((product) => (
            <ProductCard key={product.id} data={product} />
          ))}
        </div>

        {/* CTA */}
        <div
          className="mt-16 sm:mt-20 
                        bg-black rounded-3xl md:rounded-[40px] 
                        p-6 sm:p-8 md:p-16 
                        text-center text-white"
        >
          <h2
            className="font-display 
                         text-xl sm:text-2xl md:text-4xl 
                         font-bold uppercase mb-4"
          >
            Don't Miss Out
          </h2>

          <p
            className="text-gray-400 
                        text-xs sm:text-sm md:text-base 
                        mb-6"
          >
            Get notified before the deal ends.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <input
              type="email"
              placeholder="Your Email"
              className="w-full sm:w-72 
                         px-5 py-3 
                         rounded-full text-black 
                         text-xs sm:text-sm outline-none"
            />
            <button
              className="bg-red-600 
                               px-6 sm:px-8 py-3 
                               rounded-full font-bold 
                               text-xs sm:text-sm 
                               hover:bg-red-700 transition"
            >
              Get Alerts
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnSale;
